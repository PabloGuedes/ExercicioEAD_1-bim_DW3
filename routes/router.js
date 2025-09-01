const express = require('express');
const routerApp = express.Router();

const salasCtl = require('../apps/salasdeaula/controller/ctlSalasDeAula');

routerApp.get('/', (req, res) => {
  res.json({ status: 'ok', app: process.env.APP_NAME || 'dwiii-salas-backend' });
});

routerApp.get('/salas', salasCtl.getAllSalasDeAula);
routerApp.get('/salas/:id', salasCtl.getSalasDeAulaByID);
routerApp.post('/salas', salasCtl.insertSalasDeAula);
routerApp.put('/salas/:id', salasCtl.updateSalasDeAula);
routerApp.delete('/salas/:id', salasCtl.deleteSalasDeAula);

module.exports = routerApp;
