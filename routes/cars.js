const express = require('express');
const router  = express.Router();
const db      = require('../database');

const ok   = (res, data, meta = {}) => res.json({ success: true, ...meta, data });
const fail = (res, msg, status = 400) => res.status(status).json({ success: false, error: msg });

router.get('/', (req, res) => {
  const cars = db.getCars(req.query);
  ok(res, cars, { total: cars.length });
});
router.get('/:id', (req, res) => {
  const car = db.getCarById(req.params.id);
  if (!car) return fail(res, 'Véhicule non trouvé', 404);
  ok(res, car);
});
router.post('/', (req, res) => {
  const { make, model, price } = req.body;
  if (!make || !model || !price) return fail(res, 'make, model et price requis');
  res.status(201).json({ success: true, data: db.createCar(req.body) });
});
router.put('/:id', (req, res) => {
  const car = db.updateCar(req.params.id, req.body);
  if (!car) return fail(res, 'Véhicule non trouvé', 404);
  ok(res, car);
});
router.delete('/:id', (req, res) => {
  if (!db.deleteCar(req.params.id)) return fail(res, 'Véhicule non trouvé', 404);
  ok(res, { message: 'Supprimé', id: req.params.id });
});

module.exports = router;
