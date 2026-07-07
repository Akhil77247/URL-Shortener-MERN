import Url from "../models/Url.js";
import {nanoid} from "nanoid";
export const createShortUrl = async(req,res)=>{
    try {
        const {originalURL,shortCode} = req.body;
        //Generate shortcode if it isn't provided
        const code = shortCode || nanoid(6);

        const newUrl = await Url.create({
            originalURL,
            shortCode:code
        });
        
        res.status(201).json({
            message: "URL shortened successfully",
            shortUrl: `http://localhost:3000/${newUrl.shortCode}`,
        })
    } 
    catch (error) {
        res.status(500).json({
            message:error.message
        });
    }
}

export const redirectUrl = async(req,res)=>{
    try {
        const {shortCode} = req.params;

        const url = await Url.findOne({
            shortCode
        })

        if(!url){
            return res.status(404).json({
                message: "Short URL not found"
            });
        }

        res.redirect(url.originalURL);

    } 
    catch (error) {
        res.status(500).json({
            message:error.message
        });
    }
}

export const getAllUrls = async(req,res)=>{
    try {
        const urls = await Url.find();
        return res.status(200).json(urls);
    } 
    catch (error) {
        res.status(500).json({
            message:error.message
        });
    }
}