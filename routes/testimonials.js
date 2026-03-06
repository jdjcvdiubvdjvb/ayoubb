const express = require('express');
const router  = express.Router();
const db      = require('../database');

router.get('/', (req, res) => {
  res.json({ success: true, data: db.getTestimonials() });
});

module.exports = router;
