-- Round reports while a round is still running (worker/live.ts, owner 2026-11-25): a round whose game was closed in the
-- middle sent nothing before. at stays the time of the first report, updated is the last one.
-- state: open (still running at the last report), over, left, restart; 'closed' = a build that only reported the end.
ALTER TABLE live_rounds ADD COLUMN state TEXT NOT NULL DEFAULT 'closed';
ALTER TABLE live_rounds ADD COLUMN updated INTEGER NOT NULL DEFAULT 0;
UPDATE live_rounds SET updated = at WHERE updated = 0;
CREATE INDEX IF NOT EXISTS live_rounds_updated ON live_rounds (updated);
