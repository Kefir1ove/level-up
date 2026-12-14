-- LevelUp database schema (PostgreSQL)
-- Run: psql -U postgres -d levelup -f schema.sql
-- The file can be run many times: it drops the old tables first.
-- WARNING: running it again deletes all rows. Run seed.sql afterwards.

DROP TABLE IF EXISTS registrations;
DROP TABLE IF EXISTS news;

-- News cards shown on news.html
CREATE TABLE news (
  id           SERIAL PRIMARY KEY,
  title        VARCHAR NOT NULL,
  category     VARCHAR NOT NULL,
  published_at DATE NOT NULL,
  text         TEXT NOT NULL,
  image        VARCHAR,
  alt          VARCHAR
);

-- Visitors who signed up with the form
CREATE TABLE registrations (
  id         SERIAL PRIMARY KEY,
  username   VARCHAR(50) NOT NULL CHECK (char_length(username) >= 3),
  email      VARCHAR(100) NOT NULL,
  age        INTEGER NOT NULL CHECK (age >= 16),
  about      TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
