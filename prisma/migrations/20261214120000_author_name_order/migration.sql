-- Nom du fondateur dans le bon ordre : Benewende Yannick Rapadamnaba.
ALTER TABLE "articles" ALTER COLUMN "authorName" SET DEFAULT 'Benewende Yannick Rapadamnaba';
UPDATE "articles" SET "authorName" = 'Benewende Yannick Rapadamnaba' WHERE "authorName" = 'Yannick Benewende Rapadamnaba';
