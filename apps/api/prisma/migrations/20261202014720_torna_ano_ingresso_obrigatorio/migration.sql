/*
  Warnings:

  - Made the column `anoIngresso` on table `Aluno` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Aluno" ALTER COLUMN "anoIngresso" SET NOT NULL;
