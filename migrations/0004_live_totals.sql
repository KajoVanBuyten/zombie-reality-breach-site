-- Running totals for the home page counters (worker/live.ts, owner 2026-12-25). Before, every read of the counters went
-- through all of live_players and live_rounds: nearly 5 million rows a day, the whole free D1 allowance of the account.
-- The triggers keep the totals in the same transaction as the row they count, whoever writes it (worker or by hand).
CREATE TABLE IF NOT EXISTS live_totals (
  key TEXT PRIMARY KEY,
  value INTEGER NOT NULL
);
INSERT OR IGNORE INTO live_totals (key, value) VALUES ('players', 0), ('rounds', 0), ('zombies', 0);

CREATE TRIGGER IF NOT EXISTS live_players_added AFTER INSERT ON live_players
BEGIN
  UPDATE live_totals SET value = value + 1 WHERE key = 'players';
END;

CREATE TRIGGER IF NOT EXISTS live_players_removed AFTER DELETE ON live_players
BEGIN
  UPDATE live_totals SET value = value - 1 WHERE key = 'players';
END;

-- A co-op round counts once (role not 'guest'), the zombies count from every player.
CREATE TRIGGER IF NOT EXISTS live_rounds_added AFTER INSERT ON live_rounds
BEGIN
  UPDATE live_totals SET value = value + (NEW.role <> 'guest') WHERE key = 'rounds';
  UPDATE live_totals SET value = value + NEW.kills WHERE key = 'zombies';
END;

CREATE TRIGGER IF NOT EXISTS live_rounds_kills AFTER UPDATE OF kills ON live_rounds WHEN NEW.kills <> OLD.kills
BEGIN
  UPDATE live_totals SET value = value + NEW.kills - OLD.kills WHERE key = 'zombies';
END;

CREATE TRIGGER IF NOT EXISTS live_rounds_role AFTER UPDATE OF role ON live_rounds WHEN NEW.role <> OLD.role
BEGIN
  UPDATE live_totals SET value = value + (NEW.role <> 'guest') - (OLD.role <> 'guest') WHERE key = 'rounds';
END;

CREATE TRIGGER IF NOT EXISTS live_rounds_removed AFTER DELETE ON live_rounds
BEGIN
  UPDATE live_totals SET value = value - (OLD.role <> 'guest') WHERE key = 'rounds';
  UPDATE live_totals SET value = value - OLD.kills WHERE key = 'zombies';
END;

-- What is there already, counted once. The triggers exist before it, so no report in between is lost.
UPDATE live_totals SET value = (SELECT COUNT(*) FROM live_players) WHERE key = 'players';
UPDATE live_totals SET value = (SELECT COALESCE(SUM(role <> 'guest'), 0) FROM live_rounds) WHERE key = 'rounds';
UPDATE live_totals SET value = (SELECT COALESCE(SUM(kills), 0) FROM live_rounds) WHERE key = 'zombies';
