const mongoose = require("mongoose");

const assetSchema = new mongoose.Schema(
  {
    assetName: {
      type: String,
      required: true,
    },

    assetCode: {
      type: String,
      required: true,
      unique: true,
    },

    category: String,

    brand: String,

    model: String,

    serialNumber: String,

    purchaseDate: Date,

    warrantyExpiry: Date,

    price: Number,

    location: String,

    status: {
      type: String,
      enum: [
        "Available",
        "Assigned",
        "Maintenance",
        "Disposed"
      ],
      default: "Available",
    },

    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Asset", assetSchema);