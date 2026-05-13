const bcrypt=require('bcrypt');
const file=require('../models/fileUpload');
const cloud=require("cloudinary").v2;

function match(file,check){
    return file.includes(check);
}

async function upload(file,folder,quality){
    const opt={folder};
    if(quality){
        opt.quality=quality;
    }
    return await cloud.uploader.upload(file.tempFilePath,opt);
}

const localC= async (req,res)=>{
    try {
        const upload=req.files.file;
        const path=__dirname+"/files/"+Date.now()+ `.${upload.name.split('.')[1]}`;
        upload.mv(path);
        res.json({
            data:"Uploaded"
        })
    } catch (error) {
        console.log("cant get uploaded file");
    }
};

const imageC= async (req,res)=>{
    try {
        const {name,tags,email}=req.body;
        const ufile=req.files.img;
        const supp=["jpg","jpeg","png"];
        if(!match(supp,ufile.name.split('.')[1])){
            return res.status(400).json({
                success:false,
                message:"File not supported",
            })
        }
        const data=await upload(ufile,"fileUpload");

        const db=new file({
            name,tags,email,url:data.secure_url
        })
        const save= await db.save();

        res.json({
            success:true,
            data:save,
            message:"File Uploaded"
        })

        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success:false,
            data:error,
            message:"couldn't upload"
        })
    }
};

const videoC= async (req,res)=>{
    try {
        const {name,tags,email}=req.body;
        const ufile=req.files.vid;
        const supp=["mp4","mov"];
        if(!match(supp,ufile.name.split('.')[1])){
            return res.status(400).json({
                success:false,
                message:"File not supported",
            })
        }
        const data=await upload(ufile,"fileUpload");

        const db=new file({
            name,tags,email,url:data.secure_url
        })
        const save= await db.save();

        res.json({
            success:true,
            data:save,
            message:"File Uploaded"
        })

        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success:false,
            data:error,
            message:"couldn't upload"
        })
    }
};

const rimgC= async (req,res)=>{
    try {
        const {name,tags,email}=req.body;
        const ufile=req.files.img;
        const supp=["jpg","jpeg","png"];
        if(!match(supp,ufile.name.split('.')[1])){
            return res.status(400).json({
                success:false,
                message:"File not supported",
            })
        }
        const data=await upload(ufile,"fileUpload",40);

        const db=new file({
            name,tags,email,url:data.secure_url
        })
        const save= await db.save();

        res.json({
            success:true,
            data:save,
            message:"File Uploaded"
        })

        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success:false,
            data:error,
            message:"couldn't upload"
        })
    }
};

module.exports={imageC,localC,videoC,rimgC};