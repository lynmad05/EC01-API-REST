const fs = require('fs');
const path = require('path');


const dataPath = path.join(__dirname, '../data/items.json');

const leerItems = () => {
  const data = fs.readFileSync(dataPath, 'utf-8');
  return JSON.parse(data);
};

const guardarItems = (items) => {
  fs.writeFileSync(dataPath, JSON.stringify(items, null, 2));
};

// GET /items 
const getItems = (req, res) => {
  const items = leerItems();
  res.json(items);
};

// GET /items/:id 
const getItemById = (req, res) => {
  const items = leerItems();
  const item = items.find(i => i.id === parseInt(req.params.id));

  if (!item) {
    return res.status(404).json({ error: 'Item no encontrado' });
  }

  res.json(item);
};

// Crea un nuevo item
const createItem = (req, res) => {
  const { nombre, descripcion } = req.body;

  // Validación: nombre y descripcion son obligatorios
  if (!nombre || !descripcion) {
    return res.status(400).json({ error: 'nombre y descripcion son requeridos' });
  }

  const items = leerItems();
  const nuevoItem = {
    id: items.length > 0 ? items[items.length - 1].id + 1 : 1,
    nombre,
    descripcion
  };

  items.push(nuevoItem);
  guardarItems(items);

  res.status(201).json(nuevoItem);
};

// PUT /items/:id 
const updateItem = (req, res) => {
  const { nombre, descripcion } = req.body;

  if (!nombre || !descripcion) {
    return res.status(400).json({ error: 'nombre y descripcion son requeridos' });
  }

  const items = leerItems();
  const index = items.findIndex(i => i.id === parseInt(req.params.id));

  if (index === -1) {
    return res.status(404).json({ error: 'Item no encontrado' });
  }
  items[index] = { id: items[index].id, nombre, descripcion };
  guardarItems(items);

  res.json(items[index]);
};

// DELETE
const deleteItem = (req, res) => {
  const items = leerItems();
  const index = items.findIndex(i => i.id === parseInt(req.params.id));

  if (index === -1) {
    return res.status(404).json({ error: 'Item no encontrado' });
  }

  const eliminado = items.splice(index, 1); 

  res.json({ mensaje: 'Item eliminado', item: eliminado[0] });
};

module.exports = { getItems, getItemById, createItem, updateItem, deleteItem };