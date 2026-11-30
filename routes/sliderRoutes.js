const express = require('express');
const router = express.Router();
const {
  getSliders,
  getSliderById,
  createSlider,
  updateSlider,
  toggleSliderActive,
  deleteSlider,
} = require('../controllers/sliderController');

router.route('/')
  .get(getSliders)
  .post(createSlider);

router.route('/:id')
  .get(getSliderById)
  .put(updateSlider)
  .delete(deleteSlider);

router.route('/:id/toggle')
  .patch(toggleSliderActive);

module.exports = router;
