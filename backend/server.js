// backend/server.js

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const promocoesRoutes = require('./routes/promocoes');
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users'); // Novas rotas de usuário

const Promocao = require('./models/promocaoModel');
const User = require('./models/userModel');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send('API da Yumi Massoterapia no ar!');
});

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes); // Usando as novas rotas
app.use('/api/promocoes', promocoesRoutes);

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
  Promocao.createTable();
  User.createTable();
});
