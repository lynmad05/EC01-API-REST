const express = require('express');
const path = require('path');

const itemsRouter = require('./routes/items');
const usuariosRouter = require('./routes/usuarios');

const app = express();
const PORT = 3000;

app.use(express.json());

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use('/items', itemsRouter);
app.use('/usuarios', usuariosRouter);

app.use((req, res, next) => {
  res.locals.titulo = 'Gestión de Items';
  res.locals.resultado = 'Aquí aparecerá la respuesta...';
  next();
});
app.get('/', (req, res) => {
  res.render('index');
});

app.use(express.static('public'));

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});