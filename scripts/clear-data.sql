-- Empties every table in the public schema but keeps the tables themselves.
-- It skips Prisma's migration history, so never have to re-run migrations afterwards.
-- With no tables it does nothing, and it needs no edits when tables are added later.
DO $$
DECLARE
    t RECORD;
BEGIN
    FOR t IN
        SELECT tablename FROM pg_tables
        WHERE schemaname = 'public' AND tablename <> '_prisma_migrations'
    LOOP
        EXECUTE format('TRUNCATE TABLE %I CASCADE', t.tablename);
        RAISE NOTICE 'Emptied %', t.tablename;
    END LOOP;
END $$;