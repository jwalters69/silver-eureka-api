CREATE TABLE puzzles_raw (
  puzzle_id text,
  fen text,
  moves text,
  rating int,
  rating_deviation int,
  popularity int,
  nb_plays int,
  themes text,
  game_url text,
  opening_tags text,
  daily_date text
);

COPY puzzles_raw FROM '/data/lichess_db_puzzle.csv' CSV HEADER;

CREATE TABLE puzzles AS
SELECT
  puzzle_id,
  fen,
  string_to_array(moves, ' ') AS moves,
  rating,
  rating_deviation,
  popularity,
  nb_plays,
  COALESCE(string_to_array(themes, ' '), '{}') AS themes,
  game_url,
  COALESCE(string_to_array(opening_tags, ' '), '{}') AS opening_tags,
  NULLIF(daily_date, '') AS daily_date,
  random() AS rnd
FROM puzzles_raw;

ALTER TABLE puzzles ADD PRIMARY KEY (puzzle_id);
CREATE INDEX ON puzzles (rating);
CREATE INDEX ON puzzles USING gin (themes);
CREATE INDEX ON puzzles (rnd);

DROP TABLE puzzles_raw;
ANALYZE puzzles;