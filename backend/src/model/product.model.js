import mongoose from 'mongoose'

const productSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true,
        minLength:2,
        maxLength:50
    },
    description:{
        typr:String,
        required:true,
        minLength:20,
        maxLength:500
    },
    images: {
        type: [String],
        required: true,
        validate: {
            validator: function (value) {
                return value.length >= 1 && value.length <= 5;
            },
            message: "A product must have between 1 and 5 images"
        }
    },
    price: {
    amount: {
        type: Number,
        required: true
    },
    currency: {
        type: String,
        enum: ["INR", "USD"],
        default: "INR"
    }
},
sizes:[{
    size:{
        type:String,
        enum:["XS","S","M","L","XL","XXL"],
        required:true
    },
    stock:{
        type:Number,
        min:0,
        default:0
    }
}],
seller:{
    type:mongoose.Types.ObjectId,
    ref:"users",
    required:true
}
})

const productModel=mongoose.model('products',productSchema);
export default productModel;