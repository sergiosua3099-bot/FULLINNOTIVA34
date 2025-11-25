require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));

const apiRoutes = require('./src/routes/api');
app.use('/experiencia', apiRoutes);

const PORT = process.env.PORT || 10000;
app.listen(PORT, ()=> console.log(`Servidor INNOTIVA OK puerto ${PORT}`));
