import { createRequire } from 'node:module'
import { describe, expect, it } from 'vitest'
import {
  pgIdent,
  planAdditiveSchemaDiff,
  type DrizzleSnapshot,
  type LivePgCatalog,
} from '@/utilities/syncDatabaseOnInit'

const require = createRequire(import.meta.url)
const dbPgReq = createRequire(require.resolve('@payloadcms/db-postgres'))
const { pgTable, serial, varchar, integer, pgEnum, index, uniqueIndex } =
  dbPgReq('drizzle-orm/pg-core')
const drizzleReq = createRequire(dbPgReq.resolve('@payloadcms/drizzle'))
const { generateDrizzleJson, generateMigration } = drizzleReq('drizzle-kit/api') as {
  generateDrizzleJson: (imports: Record<string, unknown>) => DrizzleSnapshot
  generateMigration: (prev: DrizzleSnapshot, cur: DrizzleSnapshot) => Promise<string[]>
}

describe('syncDatabaseOnInit — planAdditiveSchemaDiff', () => {
  it('returns zero statements when live Postgres already matches schema (including 63-byte truncated index names)', async () => {
    const statusEnum = pgEnum('enum_church_branches_status', ['active', 'planned'])
    const longTable = pgTable(
      'bible_institute_programmes_curriculum_groups_courses_locales',
      {
        id: serial('id').primaryKey(),
        locale: varchar('_locale').notNull(),
        parentId: integer('_parent_id').notNull(),
      },
      (t: Record<string, unknown>) => [
        uniqueIndex(
          'bible_institute_programmes_curriculum_groups_courses_locales_locale_parent_id_unique',
        ).on(t.locale, t.parentId),
      ],
    )
    const branches = pgTable('church_branches', {
      id: serial('id').primaryKey(),
      name: varchar('name').notNull(),
      status: statusEnum('status').default('active'),
    })

    const cur = generateDrizzleJson({ statusEnum, longTable, branches })

    const catalog: LivePgCatalog = {
      schemaExists: true,
      enums: new Map([['enum_church_branches_status', ['active', 'planned']]]),
      tables: new Map([
        ['church_branches', new Set(['id', 'name', 'status'])],
        [
          'bible_institute_programmes_curriculum_groups_courses_locales',
          new Set(['id', '_locale', '_parent_id']),
        ],
      ]),
      nonEmptyTables: new Set(['church_branches']),
      constraintNames: new Set([
        'church_branches_pkey',
        'bible_institute_programmes_curriculum_groups_courses_local_pkey',
      ]),
      tablesWithPrimaryKey: new Set([
        'church_branches',
        'bible_institute_programmes_curriculum_groups_courses_locales',
      ]),
      fkSignatures: new Set(),
      uniqueSignatures: new Set([
        `${pgIdent('bible_institute_programmes_curriculum_groups_courses_locales')}(_locale,_parent_id)`,
      ]),
      // Postgres truncated & suffixed the >63-char unique index name with `_1`
      indexNames: new Set(['bible_institute_programmes_curriculum_groups_courses_local_1']),
      indexSignatures: new Set([
        `${pgIdent('bible_institute_programmes_curriculum_groups_courses_locales')}(_locale,_parent_id)`,
      ]),
      sequenceNames: new Set(),
    }

    const result = await planAdditiveSchemaDiff(cur, catalog, generateMigration, 'public')
    expect(result.statements).toEqual([])
    expect(result.blockedStatements).toEqual([])
    expect(result.relaxedNotNullColumns).toEqual([])
  })

  it('generates safe additive DDL for new enums, enum values, tables, columns, FKs, and indexes while relaxing NOT NULL on non-empty tables', async () => {
    const roleEnum = pgEnum('enum_users_role', ['admin', 'moderator', 'editor', 'author'])
    const tierEnum = pgEnum('enum_branches_tier', ['hq', 'regional'])

    const branches = pgTable(
      'church_branches',
      {
        id: serial('id').primaryKey(),
        name: varchar('name').notNull(),
        pastorPhone: varchar('pastor_phone').notNull(), // new required column WITHOUT default on non-empty table
        capacity: integer('capacity').default(500).notNull(), // new required column WITH default
        tier: tierEnum('tier').default('regional'), // new enum column
      },
      (t: Record<string, unknown>) => [index('church_branches_tier_idx').on(t.tier)],
    )

    const branchNotes = pgTable(
      'church_branches_notes',
      {
        id: serial('id').primaryKey(),
        parentId: integer('_parent_id').references(() => branches.id),
        note: varchar('note'),
      },
      (t: Record<string, unknown>) => [index('church_branches_notes_parent_idx').on(t.parentId)],
    )

    const cur = generateDrizzleJson({ roleEnum, tierEnum, branches, branchNotes })

    // Live DB has old roleEnum (missing 'moderator'), church_branches with only (id, name) and existing rows, and NO branchNotes table
    const catalog: LivePgCatalog = {
      schemaExists: true,
      enums: new Map([['enum_users_role', ['admin', 'editor', 'author']]]),
      tables: new Map([['church_branches', new Set(['id', 'name'])]]),
      nonEmptyTables: new Set(['church_branches']),
      constraintNames: new Set(['church_branches_pkey']),
      tablesWithPrimaryKey: new Set(['church_branches']),
      fkSignatures: new Set(),
      uniqueSignatures: new Set(),
      indexNames: new Set(),
      indexSignatures: new Set(),
      sequenceNames: new Set(),
    }

    const result = await planAdditiveSchemaDiff(cur, catalog, generateMigration, 'public')

    expect(result.blockedStatements).toEqual([])
    expect(result.relaxedNotNullColumns).toEqual(['church_branches.pastor_phone'])

    const joined = result.statements.join('\n')
    expect(joined).toContain(
      `ALTER TYPE "public"."enum_users_role" ADD VALUE IF NOT EXISTS 'moderator';`,
    )
    expect(joined).toContain(`CREATE TYPE "public"."enum_branches_tier" AS ENUM('hq', 'regional');`)
    expect(joined).toContain(`CREATE TABLE IF NOT EXISTS "church_branches_notes"`)
    // Relaxed NOT NULL on non-empty table's defaultless column:
    expect(joined).toContain(`ALTER TABLE "church_branches" ADD COLUMN "pastor_phone" varchar;`)
    expect(joined).not.toContain(`"pastor_phone" varchar NOT NULL`)
    // Preserved NOT NULL when default exists:
    expect(joined).toContain(
      `ALTER TABLE "church_branches" ADD COLUMN "capacity" integer DEFAULT 500 NOT NULL;`,
    )
    expect(joined).toContain(
      `ALTER TABLE "church_branches" ADD COLUMN "tier" "enum_branches_tier" DEFAULT 'regional';`,
    )
    expect(joined).toContain(`FOREIGN KEY ("_parent_id") REFERENCES "public"."church_branches"("id")`)
    expect(joined).toContain(`CREATE INDEX IF NOT EXISTS "church_branches_tier_idx"`)
    expect(joined).toContain(`CREATE INDEX IF NOT EXISTS "church_branches_notes_parent_idx"`)

    // Zero destructive statements
    expect(joined).not.toMatch(/\b(DROP\s+TABLE|DROP\s+COLUMN|TRUNCATE\s+TABLE)\b/i)
  })
})
