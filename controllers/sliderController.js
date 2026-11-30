const Slider = require('../models/Slider');
const path = require('path');
const fs = require('fs');

// @desc    Get sliders (active only for public, all for admin if query ?all=true)
// @route   GET /api/sliders
// @access  Public
const getSliders = async (req, res) => {
  try {
    const filter = req.query.all === 'true' ? {} : { isActive: true };
    const sliders = await Slider.find(filter).sort({ order: 1, createdAt: -1 });
    res.status(200).json(sliders);
  } catch (error) {
    console.error('Error fetching sliders:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get single slider by ID
// @route   GET /api/sliders/:id
// @access  Public
const getSliderById = async (req, res) => {
  try {
    const slider = await Slider.findById(req.params.id);
    if (!slider) {
      return res.status(404).json({ message: 'Slider not found' });
    }
    res.status(200).json(slider);
  } catch (error) {
    console.error('Error fetching slider:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Create a new slider
// @route   POST /api/sliders
// @access  Private/Admin
const createSlider = async (req, res) => {
  try {
    const {
      badge,
      title,
      subtitle,
      description,
      imageUrl,
      buttonText,
      buttonLink,
      secondaryButtonText,
      secondaryButtonLink,
      order,
      isActive,
    } = req.body;

    if (!title || !imageUrl) {
      return res.status(400).json({ message: 'Title and Image URL are required' });
    }

    const slider = await Slider.create({
      badge: badge || 'We are WNCoders',
      title,
      subtitle: subtitle || '',
      description: description || '',
      imageUrl,
      buttonText: buttonText || 'Explore Services',
      buttonLink: buttonLink || '/services',
      secondaryButtonText: secondaryButtonText || 'Contact Now',
      secondaryButtonLink: secondaryButtonLink || 'tel:+97431175515',
      order: order !== undefined ? Number(order) : 0,
      isActive: isActive !== undefined ? Boolean(isActive) : true,
    });

    res.status(201).json(slider);
  } catch (error) {
    console.error('Error creating slider:', error);
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

// @desc    Update an existing slider
// @route   PUT /api/sliders/:id
// @access  Private/Admin
const updateSlider = async (req, res) => {
  try {
    const slider = await Slider.findById(req.params.id);
    if (!slider) {
      return res.status(404).json({ message: 'Slider not found' });
    }

    const updatedSlider = await Slider.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    res.status(200).json(updatedSlider);
  } catch (error) {
    console.error('Error updating slider:', error);
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

// @desc    Toggle slider active/inactive status
// @route   PATCH /api/sliders/:id/toggle
// @access  Private/Admin
const toggleSliderActive = async (req, res) => {
  try {
    const slider = await Slider.findById(req.params.id);
    if (!slider) {
      return res.status(404).json({ message: 'Slider not found' });
    }

    slider.isActive = !slider.isActive;
    await slider.save();

    res.status(200).json(slider);
  } catch (error) {
    console.error('Error toggling slider status:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Delete a slider
// @route   DELETE /api/sliders/:id
// @access  Private/Admin
const deleteSlider = async (req, res) => {
  try {
    const slider = await Slider.findById(req.params.id);
    if (!slider) {
      return res.status(404).json({ message: 'Slider not found' });
    }

    // If local uploaded image, clean up file
    if (slider.imageUrl && slider.imageUrl.startsWith('/uploads')) {
      const filePath = path.join(__dirname, '..', slider.imageUrl);
      if (fs.existsSync(filePath)) {
        try {
          fs.unlinkSync(filePath);
        } catch (e) {
          console.warn('Could not delete image file:', e.message);
        }
      }
    }

    await Slider.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Slider removed successfully' });
  } catch (error) {
    console.error('Error deleting slider:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  getSliders,
  getSliderById,
  createSlider,
  updateSlider,
  toggleSliderActive,
  deleteSlider,
};
