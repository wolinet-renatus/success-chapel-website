import type { Payload } from 'payload'

// Development uses Payload schema push. Production starts from a restored
// snapshot with a dev migration marker, so apply this additive upgrade on boot.
export async function ensureGallerySchema(payload: Payload) {
  if (process.env.NODE_ENV !== 'production') return
  await payload.db.pool.query(`
    DO $gallery$
    BEGIN
      PERFORM pg_advisory_xact_lock(hashtext('success_chapel.events_gallery'));
      IF to_regclass('public.events_gallery') IS NULL THEN
        ALTER TABLE public.media ADD COLUMN IF NOT EXISTS show_to_gallery boolean DEFAULT false;
        CREATE TABLE public.events_gallery (
          id serial PRIMARY KEY,
          image_id integer NOT NULL REFERENCES public.media(id) ON DELETE CASCADE,
          updated_at timestamptz(3) DEFAULT now() NOT NULL,
          created_at timestamptz(3) DEFAULT now() NOT NULL
        );
        CREATE UNIQUE INDEX events_gallery_image_idx ON public.events_gallery(image_id);
        CREATE INDEX events_gallery_updated_at_idx ON public.events_gallery(updated_at);
        CREATE INDEX events_gallery_created_at_idx ON public.events_gallery(created_at);
        ALTER TABLE public.payload_locked_documents_rels
          ADD COLUMN events_gallery_id integer REFERENCES public.events_gallery(id) ON DELETE CASCADE;
        CREATE INDEX payload_locked_documents_rels_events_gallery_id_idx
          ON public.payload_locked_documents_rels(events_gallery_id);
      END IF;
    END $gallery$;
  `)
}
