-- Cria uma Pessoa para cada Aluno que ainda não possui associação.
INSERT INTO "Pessoa" ("nome")
SELECT DISTINCT "nome"
FROM "Aluno"
WHERE "pessoaId" IS NULL;

-- Associa cada Aluno à Pessoa correspondente.
UPDATE "Aluno" AS a
SET "pessoaId" = p."id"
FROM "Pessoa" AS p
WHERE a."pessoaId" IS NULL
  AND a."nome" = p."nome";