const router = require('express').Router();
const { logAudit } = require('../services/audit');
router.post('/', (req, res) => {
  logAudit('Ticket created');
  res.json({msg:'Ticket created'});
});
module.exports = router;
