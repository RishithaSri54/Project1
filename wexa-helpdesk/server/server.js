const express = require('express');
const app = express();
const ticketRoutes = require('./routes/tickets');
app.use(express.json());
app.use('/api/tickets', ticketRoutes);
app.listen(4000, () => console.log('Server running'));
