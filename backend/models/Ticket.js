const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
  asunto: { type: String, required: true },
  descripcion: { type: String, required: true },
  prioridad: { type: String, enum: ['Alta', 'Media', 'Baja'], required: true },
  tipo: { type: String, enum: ['hardware', 'software', 'red', 'otros'], required: true },
  archivo: String,
  estado: { type: String, default: 'Abierto' },
  fechaCreacion: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Ticket', ticketSchema);