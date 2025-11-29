var mongoose = require("mongoose")

var productSchema = new mongoose.Schema({
    "title":String,
    "price":Number,
    "category":String,
    "brand":String,
    "stock":Number,
    "rating":Number,
    "description":String,
    "image":String,
})

var ProductModel = mongoose.model("product",productSchema)

module.exports = ProductModel;