const express = require('express');
const router = express.Router();
const {
  getUsuarios,
  filtrarPorCiudad,
  resumenUsuarios
} = require('../controllers/usuariosController');

router.get('/', getUsuarios);            
router.get('/filtrar', filtrarPorCiudad); 
router.get('/resumen', resumenUsuarios);  

module.exports = router;