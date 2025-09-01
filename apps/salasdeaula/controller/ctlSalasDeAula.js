const mdl = require('../model/mdlSalasDeAula');

function isPositiveInt(n) {
  return Number.isInteger(n) && n > 0;
}

async function getAllSalasDeAula(req, res) {
  try {
    const data = await mdl.getAllSalasDeAula();
    return res.json({ status: 'ok', total: data.length, data });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ status: 'error', message: 'Erro ao buscar salas.' });
  }
}

async function getSalasDeAulaByID(req, res) {
  try {
    const id = parseInt(req.params.id, 10);
    if (!isPositiveInt(id)) {
      return res.status(400).json({ status: 'error', message: 'ID inválido.' });
    }
    const data = await mdl.getSalasDeAulaByID(id);
    if (data.length === 0) {
      return res.status(404).json({ status: 'not_found', message: 'Sala não encontrada (ou removida).' });
    }
    return res.json({ status: 'ok', data: data[0] });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ status: 'error', message: 'Erro ao buscar sala por ID.' });
  }
}

async function insertSalasDeAula(req, res) {
  try {
    const { descricao, localizacao, capacidade } = req.body || {};
    if (!descricao || !localizacao || !Number.isInteger(capacidade) || capacidade < 0) {
      return res.status(400).json({
        status: 'error',
        message: 'Campos obrigatórios: descricao (string), localizacao (string), capacidade (inteiro >= 0).'
      });
    }
    const row = await mdl.insertSalasDeAula({ descricao, localizacao, capacidade });
    return res.status(201).json({ status: 'created', data: row });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ status: 'error', message: 'Erro ao inserir sala.' });
  }
}

async function updateSalasDeAula(req, res) {
  try {
    const id = parseInt(req.params.id, 10);
    if (!isPositiveInt(id)) {
      return res.status(400).json({ status: 'error', message: 'ID inválido.' });
    }
    const { descricao, localizacao, capacidade } = req.body || {};

    if (capacidade !== undefined && (!Number.isInteger(capacidade) || capacidade < 0)) {
      return res.status(400).json({ status: 'error', message: 'capacidade deve ser inteiro >= 0.' });
    }

    const row = await mdl.updateSalasDeAula(id, { descricao, localizacao, capacidade });
    if (!row) {
      return res.status(404).json({ status: 'not_found', message: 'Sala não encontrada (ou removida).' });
    }
    return res.json({ status: 'ok', data: row });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ status: 'error', message: 'Erro ao atualizar sala.' });
  }
}

async function deleteSalasDeAula(req, res) {
  try {
    const id = parseInt(req.params.id, 10);
    if (!isPositiveInt(id)) {
      return res.status(400).json({ status: 'error', message: 'ID inválido.' });
    }
    const row = await mdl.softDeleteSalasDeAula(id);
    if (!row) {
      return res.status(404).json({ status: 'not_found', message: 'Sala não encontrada ou já removida.' });
    }
    return res.json({ status: 'ok', message: 'Sala removida (soft delete) com sucesso.', data: row });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ status: 'error', message: 'Erro ao remover (soft delete) sala.' });
  }
}

module.exports = {
  getAllSalasDeAula,
  getSalasDeAulaByID,
  insertSalasDeAula,
  updateSalasDeAula,
  deleteSalasDeAula
};
