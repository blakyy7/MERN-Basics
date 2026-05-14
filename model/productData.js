const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    productId: String,
    productName: String,
    rating: Number
});

const ProductData = mongoose.model('Product', productSchema);

module.exports = ProductData;