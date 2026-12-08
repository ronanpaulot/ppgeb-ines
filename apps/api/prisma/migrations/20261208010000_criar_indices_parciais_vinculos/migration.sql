CREATE UNIQUE INDEX "VinculoInstitucional_aberto_pessoa_instituicao_key"
ON "VinculoInstitucional" ("pessoaId", "instituicaoId")
WHERE "dataTermino" IS NULL;

CREATE UNIQUE INDEX "HistoricoTipoVinculo_aberto_vinculo_tipo_key"
ON "HistoricoTipoVinculo" ("vinculoId", "tipoVinculoId")
WHERE "dataTermino" IS NULL;