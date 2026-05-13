const mongoose=require('mongoose');


const fileSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    tags:{
        type:String,
    },
    email:{
        type:String,
    },
    url:{
        type:String,
        required:true,
    }
});

module.exports=mongoose.model("file",fileSchema);
