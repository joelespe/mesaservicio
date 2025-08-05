const Ticket = require('../models/Ticket');

exports.crearTicket = async (req, res) => {
  try {
    const { asunto, descripcion, prioridad, tipo } = req.body;
    const archivo = req.file ? req.file.path : null;

    if (!asunto || !descripcion || !prioridad || !tipo) {
      return res.status(400).json({ mensaje: 'Campos obligatorios faltantes' });
    }

    const nuevoTicket = new Ticket({
      asunto,
      descripcion,
      prioridad,
      tipo,
      archivo
    });

    await nuevoTicket.save();
    res.status(201).json({ mensaje: 'Ticket registrado exitosamente', ticket: nuevoTicket });

  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear el ticket', error });
  }
};