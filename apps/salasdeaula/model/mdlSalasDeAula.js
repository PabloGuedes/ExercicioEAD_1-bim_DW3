const db = require('../../../database/databaseconfig');

const getAllSalasDeAula = async () => {
  const q = `
    SELECT salasdeaulaid, descricao, localizacao, capacidade, removido
    FROM salasdeaula
    WHERE removido = FALSE
    ORDER BY salasdeaulaid;
  `;
  const res = await db.query(q);
  return res.rows;
};

const getSalasDeAulaByID = async (id) => {
  const q = `
    SELECT salasdeaulaid, descricao, localizacao, capacidade, removido
    FROM salasdeaula
    WHERE salasdeaulaid = $1 AND removido = FALSE;
  `;
  const res = await db.query(q, [id]);
  return res.rows;
};

const insertSalasDeAula = async ({ descricao, localizacao, capacidade }) => {
  const q = `
    INSERT INTO salasdeaula (descricao, localizacao, capacidade)
    VALUES ($1, $2, $3)
    RETURNING salasdeaulaid, descricao, localizacao, capacidade, removido;
  `;
  const res = await db.query(q, [descricao, localizacao, capacidade]);
  return res.rows[0];
};

const updateSalasDeAula = async (id, { descricao, localizacao, capacidade }) => {
  // Atualiza somente os campos enviados
  const q = `
    UPDATE salasdeaula
    SET
      descricao   = COALESCE($2, descricao),
      localizacao = COALESCE($3, localizacao),
      capacidade  = COALESCE($4, capacidade)
    WHERE salasdeaulaid = $1 AND removido = FALSE
    RETURNING salasdeaulaid, descricao, localizacao, capacidade, removido;
  `;
  const res = await db.query(q, [id, descricao ?? null, localizacao ?? null, capacidade ?? null]);
  return res.rows[0];
};

const softDeleteSalasDeAula = async (id) => {
  const q = `
    UPDATE salasdeaula
    SET removido = TRUE
    WHERE salasdeaulaid = $1 AND removido = FALSE
    RETURNING salasdeaulaid, descricao, localizacao, capacidade, removido;
  `;
  const res = await db.query(q, [id]);
  return res.rows[0];
};

module.exports = {
  getAllSalasDeAula,
  getSalasDeAulaByID,
  insertSalasDeAula,
  updateSalasDeAula,
  softDeleteSalasDeAula
};
