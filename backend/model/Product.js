const mongose = require("mongoose");
const productSchema = mongose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,   

  },
    price: {
      type: Number,
      required: true,   
    },
    imageUrl: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    stock: {
      type: Number,
      required: true,
    },
    rating: {   
        type: Number,
        default: 0,
    },
    numReviews: {
      type: Number,
      default: 0,
    },

    createdAt: {
      type: Date,
      default: Date.now,    
    }
  }
);

const Product = mongose.model("Product", productSchema);
module.exports = Product;