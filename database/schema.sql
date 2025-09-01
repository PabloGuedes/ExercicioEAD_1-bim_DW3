CREATE TABLE IF NOT EXISTS salasdeaula (
  salasdeaulaid BIGSERIAL PRIMARY KEY,
  descricao     VARCHAR(100) NOT NULL,
  localizacao   VARCHAR(100) NOT NULL,
  capacidade    INTEGER NOT NULL CHECK (capacidade >= 0),
  removido      BOOLEAN NOT NULL DEFAULT FALSE
);

INSERT INTO salasdeaula (descricao, localizacao, capacidade)
VALUES
  ('Laboratório de Informática 1', 'Bloco A - 1º andar', 30),
  ('Sala Multimídia', 'Bloco B - Térreo', 45)
ON CONFLICT DO NOTHING;
