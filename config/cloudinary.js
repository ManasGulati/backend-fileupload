const cloud=require('cloudinary');

const ClCon=()=>{
    try {
        cloud.config({
            cloud_name: process.env.name,
            api_key: process.env.ckey,      
            api_secret: process.env.csecret
        })
    } catch (error) {
        console.log("error while conecting to cloud server");
        console.log(error.message);
    }
}

module.exports={ClCon};