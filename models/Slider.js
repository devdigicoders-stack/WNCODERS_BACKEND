const mongoose = require('mongoose');

const sliderSchema = new mongoose.Schema(
  {
    badge: {
      type: String,
      default: 'We are WNCoders',
    },
    title: {
      type: String,
      required: [true, 'Please provide a title'],
      trim: true,
    },
    subtitle: {
      type: String,
      default: '',
      trim: true,
    },
    description: {
      type: String,
      default: '',
      trim: true,
    },
    imageUrl: {
      type: String,
      required: [true, 'Please provide an image URL'],
    },
    buttonText: {
      type: String,
      default: 'Explore Services',
    },
    buttonLink: {
      type: String,
      default: '/services',
    },
    secondaryButtonText: {
      type: String,
      default: 'Contact Now',
    },
    secondaryButtonLink: {
      type: String,
      default: 'tel:+97431175515',
    },
    order: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Slider', sliderSchema);
