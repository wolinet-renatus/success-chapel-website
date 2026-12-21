import {
  commitTransaction,
  createLocalReq,
  initTransaction,
  killTransaction,
  type Migration,
  type Payload,
} from 'payload'
import { migrations } from '@/migrations'

const ADVISORY_LOCK_KEY = 77332292

let hasSyncedInProcess = false

export interface DrizzleEnumDef {
  name: string
  schema?: string
  values: string[]
}

export interface DrizzleColumnDef {
  name: string
  type: string
  primaryKey?: boolean
  notNull?: boolean
  default?: unknown
}

export interface DrizzleForeignKeyDef {
  name: string
  tableFrom: string
  tableTo: string
  columnsFrom?: string[]
  columnsTo?: string[]
  onDelete?: string
  onUpdate?: string
}

export interface DrizzleUniqueDef {
  name: string
  columns?: string[]
}

export interface DrizzleIndexColumnDef {
  expression: string
}

export interface DrizzleIndexDef {
  name: string
  columns?: Array<string | DrizzleIndexColumnDef>
  isUnique?: boolean
}

export interface DrizzleTableDef {
  name: string
  schema?: string
  columns?: Record<string, DrizzleColumnDef>
  indexes?: Record<string, DrizzleIndexDef>
  foreignKeys?: Record<string, DrizzleForeignKeyDef>
  compositePrimaryKeys?: Record<string, unknown>
  uniqueConstraints?: Record<string, DrizzleUniqueDef>
  checkConstraints?: Record<string, unknown>
  policies?: Record<string, unknown>
}

export interface DrizzleSnapshot {
  schemas?: Record<string, string>
  sequences?: Record<string, { name: string; schema?: string }>
  enums?: Record<string, DrizzleEnumDef>
  tables?: Record<string, DrizzleTableDef>
  [key: string]: unknown
}

export interface LivePgCatalog {
  schemaExists: boolean
  enums: Map<string, string[]>
  tables: Map<string, Set<string>>
  nonEmptyTables: Set<string>
  constraintNames: Set<string>
  tablesWithPrimaryKey: Set<string>
  fkSignatures: Set<string>
  uniqueSignatures: Set<string>
  indexNames: Set<string>
  indexSignatures: Set<string>
  sequenceNames: Set<string>
}

export interface PlannedAdditiveDiff {
  statements: string[]
  relaxedNotNullColumns: string[]
  blockedStatements: string[]
}

interface PgClientLike {
  query: (text: string, values?: unknown[]) => Promise<{ rows: Record<string, unknown>[] }>
  release: () => void
}

interface PgPoolLike {
  connect: () => Promise<PgClientLike>
}

interface PostgresAdapterLike {
  name?: string
  pool?: PgPoolLike
  drizzle?: unknown
  sessions?: Record<string, { db?: unknown }>
  schema?: Record<string, unknown>
  schemaName?: string
  requireDrizzleKit?: () => {
    generateDrizzleJson: (imports: Record<string, unknown>) => DrizzleSnapshot
    generateMigration: (prev: DrizzleSnapshot, cur: DrizzleSnapshot) => Promise<string[]>
  }
}

/**
 * PostgreSQL truncates unquoted/quoted identifiers at 63 UTF-8 bytes (NAMEDATALEN - 1).
 */
export function pgIdent(name: string): string {
  const buf = Buffer.from(name, 'utf8')
  if (buf.length <= 63) return name
  return buf.subarray(0, 63).toString('utf8')
}

function quoteIdent(ident: string): string {
  return `"${ident.replace(/"/g, '""')}"`
}

function isDestructiveStatement(stmt: string): boolean {
  const trimmed = stmt.trim()
  if (/^(DROP\s+|TRUNCATE\s+|DELETE\s+FROM\s+)/i.test(trimmed)) return true
  if (/\bDROP\s+(COLUMN|TABLE|SCHEMA|TYPE|CONSTRAINT|INDEX)\b/i.test(trimmed)) return true
  return false
}

function makeStatementIdempotent(stmt: string): string {
  return stmt
    .replace(/^(\s*CREATE\s+TABLE)\s+(?!IF\s+NOT\s+EXISTS\b)/i, '$1 IF NOT EXISTS ')
    .replace(/^(\s*CREATE\s+UNIQUE\s+INDEX)\s+(?!IF\s+NOT\s+EXISTS\b)/i, '$1 IF NOT EXISTS ')
    .replace(/^(\s*CREATE\s+INDEX)\s+(?!IF\s+NOT\s+EXISTS\b)/i, '$1 IF NOT EXISTS ')
}

/**
 * Pure additive schema diff planner.
 * Constructs a `syntheticPrev` strict subset of `curSnapshot` based on live Postgres catalog
 * metadata so Drizzle's `generateMigration(syntheticPrev, effectiveCur)` NEVER prompts on TTY
 * and NEVER emits DROP or TRUNCATE statements.
 */
export async function planAdditiveSchemaDiff(
  curSnapshot: DrizzleSnapshot,
  catalog: LivePgCatalog,
  generateMigrationFn: (prev: DrizzleSnapshot, cur: DrizzleSnapshot) => Promise<string[]>,
  schemaName = 'public',
): Promise<PlannedAdditiveDiff> {
  const syntheticPrev: DrizzleSnapshot = structuredClone(curSnapshot)
  const effectiveCur: DrizzleSnapshot = structuredClone(curSnapshot)
  const preStatements: string[] = []
  const relaxedNotNullColumns: string[] = []

  // 1. Schemas
  if (!catalog.schemaExists && schemaName !== 'public' && syntheticPrev.schemas) {
    delete syntheticPrev.schemas[schemaName]
  }

  // 2. Sequences
  if (syntheticPrev.sequences) {
    for (const [seqKey, seqDef] of Object.entries(syntheticPrev.sequences)) {
      if (!catalog.sequenceNames.has(seqDef.name) && !catalog.sequenceNames.has(pgIdent(seqDef.name))) {
        delete syntheticPrev.sequences[seqKey]
      }
    }
  }

  // 3. Enums
  if (syntheticPrev.enums) {
    for (const [eKey, enumDef] of Object.entries(syntheticPrev.enums)) {
      const hasExact = catalog.enums.has(enumDef.name)
      const truncName = pgIdent(enumDef.name)
      const existingVals = catalog.enums.get(enumDef.name) ?? catalog.enums.get(truncName)

      if (!existingVals) {
        delete syntheticPrev.enums[eKey]
      } else {
        // Keep values identical in syntheticPrev so Drizzle never attempts to recreate/reorder.
        syntheticPrev.enums[eKey].values = [...enumDef.values]
        const actualEnumName = hasExact ? enumDef.name : truncName
        const enumSchema = enumDef.schema || schemaName
        const valSet = new Set(existingVals)

        for (const val of enumDef.values) {
          if (!valSet.has(val)) {
            const escapedVal = String(val).replace(/'/g, "''")
            preStatements.push(
              `ALTER TYPE ${quoteIdent(enumSchema)}.${quoteIdent(actualEnumName)} ADD VALUE IF NOT EXISTS '${escapedVal}';`,
            )
          }
        }
      }
    }
  }

  // 4. Tables, Columns, Primary Keys, Foreign Keys, Unique Constraints, Indexes
  if (syntheticPrev.tables && effectiveCur.tables) {
    for (const [tKey, tableDef] of Object.entries(syntheticPrev.tables)) {
      const truncTable = pgIdent(tableDef.name)
      const existingCols = catalog.tables.get(tableDef.name) ?? catalog.tables.get(truncTable)

      if (!existingCols) {
        delete syntheticPrev.tables[tKey]
        continue
      }

      const tableIsNonEmpty =
        catalog.nonEmptyTables.has(tableDef.name) || catalog.nonEmptyTables.has(truncTable)

      // 4a. Columns
      if (tableDef.columns) {
        for (const [colKey, colDef] of Object.entries(tableDef.columns)) {
          if (!existingCols.has(colDef.name) && !existingCols.has(pgIdent(colDef.name))) {
            delete tableDef.columns[colKey]
            if (colDef.notNull && colDef.default === undefined && tableIsNonEmpty) {
              const targetCol = effectiveCur.tables[tKey]?.columns?.[colKey]
              if (targetCol) {
                targetCol.notNull = false
                relaxedNotNullColumns.push(`${tableDef.name}.${colDef.name}`)
              }
            }
          }
        }
      }

      // 4b. Composite Primary Keys — keep unchanged if table already has a primary key
      if (
        !catalog.tablesWithPrimaryKey.has(tableDef.name) &&
        !catalog.tablesWithPrimaryKey.has(truncTable) &&
        tableDef.compositePrimaryKeys
      ) {
        for (const pkKey of Object.keys(tableDef.compositePrimaryKeys)) {
          if (!catalog.constraintNames.has(pkKey) && !catalog.constraintNames.has(pgIdent(pkKey))) {
            delete tableDef.compositePrimaryKeys[pkKey]
          }
        }
      }

      // 4c. Foreign Keys
      if (tableDef.foreignKeys) {
        for (const [fkKey, fkDef] of Object.entries(tableDef.foreignKeys)) {
          const colsFrom = (fkDef.columnsFrom ?? []).map(pgIdent).join(',')
          const colsTo = (fkDef.columnsTo ?? []).map(pgIdent).join(',')
          const sig = `${pgIdent(fkDef.tableFrom)}(${colsFrom})->${pgIdent(fkDef.tableTo)}(${colsTo})`

          if (
            !catalog.constraintNames.has(fkDef.name) &&
            !catalog.constraintNames.has(pgIdent(fkDef.name)) &&
            !catalog.fkSignatures.has(sig)
          ) {
            delete tableDef.foreignKeys[fkKey]
          }
        }
      }

      // 4d. Unique Constraints
      if (tableDef.uniqueConstraints) {
        for (const [uqKey, uqDef] of Object.entries(tableDef.uniqueConstraints)) {
          const cols = (uqDef.columns ?? []).map(pgIdent).join(',')
          const sig = `${truncTable}(${cols})`

          if (
            !catalog.constraintNames.has(uqDef.name) &&
            !catalog.constraintNames.has(pgIdent(uqDef.name)) &&
            !catalog.uniqueSignatures.has(sig)
          ) {
            delete tableDef.uniqueConstraints[uqKey]
          }
        }
      }

      // 4e. Indexes
      if (tableDef.indexes) {
        for (const [idxKey, idxDef] of Object.entries(tableDef.indexes)) {
          const cols = (idxDef.columns ?? [])
            .map((c) => (typeof c === 'string' ? c : c.expression))
            .map(pgIdent)
            .join(',')
          const sig = `${truncTable}(${cols})`

          if (
            !catalog.indexNames.has(idxDef.name) &&
            !catalog.indexNames.has(pgIdent(idxDef.name)) &&
            !catalog.indexSignatures.has(sig)
          ) {
            delete tableDef.indexes[idxKey]
          }
        }
      }
    }
  }

  const drizzleStatements = await generateMigrationFn(syntheticPrev, effectiveCur)
  const combined = [...preStatements, ...drizzleStatements]
  const statements: string[] = []
  const blockedStatements: string[] = []

  for (const stmt of combined) {
    if (!stmt || !stmt.trim()) continue
    if (isDestructiveStatement(stmt)) {
      blockedStatements.push(stmt)
      continue
    }
    statements.push(makeStatementIdempotent(stmt))
  }

  return { statements, relaxedNotNullColumns, blockedStatements }
}

function parsePgTextArray(val: unknown): string[] {
  if (Array.isArray(val)) return val.map(String)
  if (typeof val === 'string' && val.startsWith('{') && val.endsWith('}')) {
    const inner = val.slice(1, -1)
    if (!inner) return []
    return inner.split(',').map((s) => s.replace(/^"|"$/g, ''))
  }
  return []
}

async function introspectLivePgCatalog(
  client: PgClientLike,
  schemaName: string,
  curSnapshot: DrizzleSnapshot,
): Promise<LivePgCatalog> {
  const schemaRes = await client.query(
    `SELECT 1 FROM information_schema.schemata WHERE schema_name = $1 LIMIT 1;`,
    [schemaName],
  )

  const enumRes = await client.query(
    `SELECT t.typname AS enum_name, e.enumlabel AS enum_value
     FROM pg_type t
     JOIN pg_namespace n ON n.oid = t.typnamespace
     LEFT JOIN pg_enum e ON e.enumtypid = t.oid
     WHERE n.nspname = $1 AND t.typtype = 'e'
     ORDER BY t.typname, e.enumsortorder;`,
    [schemaName],
  )
  const enums = new Map<string, string[]>()
  for (const row of enumRes.rows) {
    const name = String(row.enum_name)
    if (!enums.has(name)) enums.set(name, [])
    if (row.enum_value !== null && row.enum_value !== undefined) {
      enums.get(name)!.push(String(row.enum_value))
    }
  }

  const tableRes = await client.query(
    `SELECT t.table_name, c.column_name
     FROM information_schema.tables t
     LEFT JOIN information_schema.columns c
       ON c.table_schema = t.table_schema AND c.table_name = t.table_name
     WHERE t.table_schema = $1 AND t.table_type = 'BASE TABLE';`,
    [schemaName],
  )
  const tables = new Map<string, Set<string>>()
  for (const row of tableRes.rows) {
    const tableName = String(row.table_name)
    if (!tables.has(tableName)) tables.set(tableName, new Set())
    if (row.column_name !== null && row.column_name !== undefined) {
      tables.get(tableName)!.add(String(row.column_name))
    }
  }

  const constraintRes = await client.query(
    `SELECT
       con.conname AS constraint_name,
       con.contype AS constraint_type,
       rel.relname AS table_name,
       confrel.relname AS ref_table_name,
       (
         SELECT array_agg(a.attname ORDER BY u.ord)
         FROM unnest(con.conkey) WITH ORDINALITY AS u(attnum, ord)
         JOIN pg_attribute a ON a.attrelid = con.conrelid AND a.attnum = u.attnum
       ) AS cols_from,
       (
         SELECT array_agg(af.attname ORDER BY uf.ord)
         FROM unnest(con.confkey) WITH ORDINALITY AS uf(attnum, ord)
         JOIN pg_attribute af ON af.attrelid = con.confrelid AND af.attnum = uf.attnum
       ) AS cols_to
     FROM pg_constraint con
     JOIN pg_namespace n ON n.oid = con.connamespace
     JOIN pg_class rel ON rel.oid = con.conrelid
     LEFT JOIN pg_class confrel ON confrel.oid = con.confrelid
     WHERE n.nspname = $1;`,
    [schemaName],
  )
  const constraintNames = new Set<string>()
  const tablesWithPrimaryKey = new Set<string>()
  const fkSignatures = new Set<string>()
  const uniqueSignatures = new Set<string>()

  for (const row of constraintRes.rows) {
    const conName = String(row.constraint_name)
    const conType = String(row.constraint_type)
    const tableName = String(row.table_name)
    constraintNames.add(conName)

    if (conType === 'p') {
      tablesWithPrimaryKey.add(tableName)
    } else if (conType === 'f' && row.ref_table_name) {
      const colsFrom = parsePgTextArray(row.cols_from).map(pgIdent).join(',')
      const colsTo = parsePgTextArray(row.cols_to).map(pgIdent).join(',')
      fkSignatures.add(`${pgIdent(tableName)}(${colsFrom})->${pgIdent(String(row.ref_table_name))}(${colsTo})`)
    } else if (conType === 'u') {
      const cols = parsePgTextArray(row.cols_from).map(pgIdent).join(',')
      uniqueSignatures.add(`${pgIdent(tableName)}(${cols})`)
    }
  }

  const indexRes = await client.query(
    `SELECT
       idx_cls.relname AS index_name,
       tbl_cls.relname AS table_name,
       ix.indisunique AS is_unique,
       array_agg(att.attname ORDER BY ord.n) FILTER (WHERE att.attname IS NOT NULL) AS columns
     FROM pg_index ix
     JOIN pg_class idx_cls ON idx_cls.oid = ix.indexrelid
     JOIN pg_class tbl_cls ON tbl_cls.oid = ix.indrelid
     JOIN pg_namespace n ON n.oid = tbl_cls.relnamespace
     LEFT JOIN LATERAL unnest(ix.indkey::int2[]) WITH ORDINALITY AS ord(attnum, n) ON TRUE
     LEFT JOIN pg_attribute att ON att.attrelid = tbl_cls.oid AND att.attnum = ord.attnum AND att.attnum > 0
     WHERE n.nspname = $1
     GROUP BY idx_cls.relname, tbl_cls.relname, ix.indisunique;`,
    [schemaName],
  )
  const indexNames = new Set<string>()
  const indexSignatures = new Set<string>()

  for (const row of indexRes.rows) {
    const idxName = String(row.index_name)
    const tableName = String(row.table_name)
    const cols = parsePgTextArray(row.columns).map(pgIdent).join(',')
    indexNames.add(idxName)
    if (cols) {
      const sig = `${pgIdent(tableName)}(${cols})`
      indexSignatures.add(sig)
      if (row.is_unique === true) {
        uniqueSignatures.add(sig)
      }
    }
  }

  const seqRes = await client.query(
    `SELECT c.relname AS sequence_name
     FROM pg_class c
     JOIN pg_namespace n ON n.oid = c.relnamespace
     WHERE n.nspname = $1 AND c.relkind = 'S';`,
    [schemaName],
  )
  const sequenceNames = new Set<string>(seqRes.rows.map((r) => String(r.sequence_name)))

  // Only probe row existence for existing tables that have a new NOT NULL column without a default
  const nonEmptyTables = new Set<string>()
  for (const tableDef of Object.values(curSnapshot.tables ?? {})) {
    const truncTable = pgIdent(tableDef.name)
    const actualTableName = tables.has(tableDef.name)
      ? tableDef.name
      : tables.has(truncTable)
        ? truncTable
        : null
    if (!actualTableName) continue

    const existingCols = tables.get(actualTableName)!
    const needsRowCheck = Object.values(tableDef.columns ?? {}).some(
      (col) =>
        !existingCols.has(col.name) &&
        !existingCols.has(pgIdent(col.name)) &&
        col.notNull &&
        col.default === undefined,
    )
    if (!needsRowCheck) continue

    const countRes = await client.query(
      `SELECT EXISTS (SELECT 1 FROM ${quoteIdent(schemaName)}.${quoteIdent(actualTableName)} LIMIT 1) AS has_rows;`,
    )
    if (countRes.rows[0]?.has_rows === true) {
      nonEmptyTables.add(actualTableName)
      nonEmptyTables.add(tableDef.name)
    }
  }

  return {
    schemaExists: schemaRes.rows.length > 0,
    enums,
    tables,
    nonEmptyTables,
    constraintNames,
    tablesWithPrimaryKey,
    fkSignatures,
    uniqueSignatures,
    indexNames,
    indexSignatures,
    sequenceNames,
  }
}

async function runExplicitMigrations(
  payload: Payload,
  client: PgClientLike,
  schemaName: string,
  registeredMigrations: Migration[],
): Promise<void> {
  if (!registeredMigrations.length) return

  const qualifiedTable = `${quoteIdent(schemaName)}."payload_migrations"`
  const existsRes = await client.query(`SELECT to_regclass($1) AS reg;`, [
    `${schemaName}.payload_migrations`,
  ])
  if (!existsRes.rows[0]?.reg) {
    console.log('[db-sync] payload_migrations table not present yet; deferring explicit migrations.')
    return
  }

  const existingRes = await client.query(`SELECT name, batch FROM ${qualifiedTable};`)
  const appliedNames = new Set<string>()
  let maxPositiveBatch = 0

  for (const row of existingRes.rows) {
    const batch = Number(row.batch ?? 0)
    const name = String(row.name ?? '')
    // Ignore Payload's dev-mode batch = -1 marker without prompting or exiting
    if (batch > 0) {
      appliedNames.add(name)
      if (batch > maxPositiveBatch) maxPositiveBatch = batch
    }
  }

  const pending = registeredMigrations.filter((m) => !appliedNames.has(m.name))
  if (!pending.length) {
    console.log(`[db-sync] Explicit migrations up to date (${registeredMigrations.length} registered).`)
    return
  }

  const nextBatch = maxPositiveBatch + 1
  const adapter = payload.db as unknown as PostgresAdapterLike

  for (const migration of pending) {
    const start = Date.now()
    const req = await createLocalReq({}, payload)
    console.log(`[db-sync] Running explicit migration: ${migration.name}`)
    try {
      await initTransaction(req)
      const txId = req.transactionID ? String(req.transactionID) : undefined
      const db = (txId && adapter.sessions?.[txId]?.db) || adapter.drizzle

      await migration.up({
        db: db as never,
        payload,
        req,
      })

      await payload.create({
        collection: 'payload-migrations',
        data: {
          name: migration.name,
          batch: nextBatch,
        },
        req,
      })

      await commitTransaction(req)
      console.log(`[db-sync] Migrated: ${migration.name} (${Date.now() - start}ms)`)
    } catch (err) {
      await killTransaction(req)
      console.error(`[db-sync] Explicit migration failed (${migration.name}):`, err)
      throw err
    }
  }
}

export function shouldRunProductionDbSync(): boolean {
  if (process.env.NODE_ENV !== 'production') return false
  if (process.env.NEXT_PHASE === 'phase-production-build') return false
  if (process.env.PAYLOAD_MIGRATING === 'true') return false
  if (process.env.PAYLOAD_AUTO_SCHEMA_SYNC === 'false') return false
  return true
}

/**
 * Runs on Payload `onInit` in production runtime:
 * 1. Executes any unapplied explicit migrations from `web/src/migrations/index.ts` non-interactively.
 * 2. Performs Spring-Boot-style non-destructive additive Postgres schema sync for any new
 *    collections, globals, fields, enum values, foreign keys, or indexes.
 */
export async function syncDatabaseOnInit(payload: Payload): Promise<void> {
  if (!shouldRunProductionDbSync() || hasSyncedInProcess) return

  const adapter = payload.db as unknown as PostgresAdapterLike
  if (adapter?.name !== 'postgres' || !adapter.pool || !adapter.schema) {
    return
  }

  const schemaName = adapter.schemaName || 'public'
  const client = await adapter.pool.connect()

  try {
    await client.query('SELECT pg_advisory_lock($1);', [ADVISORY_LOCK_KEY])

    // Phase 1: Non-interactive explicit migrations (must throw on failure to avoid inconsistent state)
    await runExplicitMigrations(payload, client, schemaName, migrations)

    // Phase 2: Automatic non-destructive additive schema sync
    if (typeof adapter.requireDrizzleKit !== 'function') {
      console.warn('[db-sync] Adapter does not expose requireDrizzleKit(); skipping additive schema sync.')
      hasSyncedInProcess = true
      return
    }

    const { generateDrizzleJson, generateMigration } = adapter.requireDrizzleKit()
    const curSnapshot = generateDrizzleJson(adapter.schema)
    const liveCatalog = await introspectLivePgCatalog(client, schemaName, curSnapshot)
    const { statements, relaxedNotNullColumns, blockedStatements } = await planAdditiveSchemaDiff(
      curSnapshot,
      liveCatalog,
      generateMigration,
      schemaName,
    )

    if (blockedStatements.length > 0) {
      console.warn(
        `[db-sync] Blocked ${blockedStatements.length} destructive DDL statement(s). Use \`pnpm migrate:create\` for intentional drops/renames.`,
      )
    }

    if (relaxedNotNullColumns.length > 0) {
      console.log(
        `[db-sync] Relaxed NOT NULL on defaultless column(s) for non-empty table(s): ${relaxedNotNullColumns.join(', ')}`,
      )
    }

    if (statements.length === 0) {
      console.log('[db-sync] Postgres schema is up to date (0 pending changes).')
      hasSyncedInProcess = true
      return
    }

    console.log(`[db-sync] Applying ${statements.length} additive Postgres schema change(s)...`)
    let applied = 0

    for (const stmt of statements) {
      try {
        await client.query(stmt)
        applied += 1
      } catch (err) {
        const pgErr = err as { code?: string; message?: string }
        const code = pgErr?.code
        // Benign idempotency codes: duplicate_column, duplicate_table, duplicate_object
        if (code === '42701' || code === '42P07' || code === '42710') {
          continue
        }
        // Existing row data conflict on optional unique/FK/not-null constraint — warn without crashing boot
        if (code === '23505' || code === '23503' || code === '23502') {
          console.warn(
            `[db-sync] WARNING: Skipped constraint/index due to existing row data (${code}): ${stmt.slice(0, 140)} — ${pgErr?.message}`,
          )
          continue
        }
        console.error(`[db-sync] ERROR applying DDL (${code || 'unknown'}): ${stmt.slice(0, 180)}`, err)
      }
    }

    console.log(`[db-sync] Applied ${applied} additive Postgres schema change(s) cleanly.`)
    hasSyncedInProcess = true
  } catch (err) {
    // Re-throw explicit migration failures; log unexpected additive sync errors clearly
    if (migrations.length > 0) {
      throw err
    }
    console.error('[db-sync] ERROR during automatic schema sync:', err)
  } finally {
    await client.query('SELECT pg_advisory_unlock($1);', [ADVISORY_LOCK_KEY]).catch(() => {})
    client.release()
  }
}
