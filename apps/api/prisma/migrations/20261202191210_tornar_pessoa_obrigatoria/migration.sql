/*
  Warnings:

  - Made the column `pessoaId` on table `Aluno` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Aluno" ALTER COLUMN "pessoaId" SET NOT NULL;
