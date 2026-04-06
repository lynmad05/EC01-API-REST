const axios = require('axios');

const API_URL = 'https://jsonplaceholder.typicode.com/users';

const getUsuarios = async (req, res) => {
  try {
    const response = await axios.get(API_URL);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Error al consumir la API externa' });
  }
};

const filtrarPorCiudad = async (req, res) => {
  const { ciudad } = req.query; 

  if (!ciudad) {
    return res.status(400).json({ error: 'Debes enviar el parámetro ciudad' });
  }

  try {
    const response = await axios.get(API_URL);
    const filtrados = response.data.filter(
      u => u.address.city.toLowerCase().includes(ciudad.toLowerCase())
    );
    res.json(filtrados);
  } catch (error) {
    res.status(500).json({ error: 'Error al consumir la API externa' });
  }
};

// GET /usuarios/resumen — Devuelve solo nombre y email de cada usuario
const resumenUsuarios = async (req, res) => {
  try {
    const response = await axios.get(API_URL);
    const resumen = response.data.map(u => ({
      nombre: u.name,
      email: u.email
    }));
    res.json(resumen);
  } catch (error) {
    res.status(500).json({ error: 'Error al consumir la API externa' });
  }
};

module.exports = { getUsuarios, filtrarPorCiudad, resumenUsuarios };