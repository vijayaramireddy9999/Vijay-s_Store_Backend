const mongoose = require("mongoose")


const cartItemSchema = new mongoose.Schema({
    title:{
        type: String,
    },
    id:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"product",
        required:true
    },
    count :{
        type: Number,
        default:1
    },
    timestamp: {
        type: Date,
        default : Date.now
    }
})

const userSchema = new mongoose.Schema({
    username:String,
    password:String,
    cartItems:{
        type:[cartItemSchema],
        default:[]
    },
});

var UserModel = mongoose.model("user",userSchema);

module.exports = UserModel;