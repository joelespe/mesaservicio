const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

mongoose.connect('mongodb://localhost:27017/helpdesk', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

app.use('/api/tickets', require('./routes/tickets'));

app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});