const express=require('express');
const router=express.Router();
const {imageC,videoC,localC,rimgC}=require('../controllers/uploadC');

router.post("/image",imageC);
router.post("/video",videoC);
router.post("/reduceimage",rimgC);
router.post("/local",localC);

module.exports={router};