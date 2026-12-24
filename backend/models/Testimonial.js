const mongoose = require("mongoose");

const testimonialSchema = new mongoose.Schema(
  {
    sellerName: { type: String, required: true, trim: true },
    businessName: { type: String, trim: true, default: "" },
    quote: { type: String, required: true, trim: true },
    imageUrl: { type: String, trim: true, default: "" },
    isActive: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Testimonial", testimonialSchema);
