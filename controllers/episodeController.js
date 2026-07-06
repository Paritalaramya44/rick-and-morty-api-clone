const Episode = require("../models/Episode");

// CREATE
const createEpisode = async(req,res)=>{
    try{

        const episode = await Episode.create(req.body);

        res.status(201).json(episode);

    }
    catch(err){

        res.status(500).json({
            message:err.message
        });

    }
};

// GET ALL
const getEpisodes = async(req,res)=>{

    try{

        const episodes = await Episode.find();

        res.json(episodes);

    }
    catch(err){

        res.status(500).json({
            message:err.message
        });

    }

};

// GET ONE
const getEpisode = async(req,res)=>{

    try{

        const episode = await Episode.findById(req.params.id);

        if(!episode)
            return res.status(404).json({
                message:"Episode not found"
            });

        res.json(episode);

    }
    catch(err){

        res.status(500).json({
            message:err.message
        });

    }

};

// UPDATE
const updateEpisode = async(req,res)=>{

    try{

        const episode = await Episode.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new:true
            }
        );

        if(!episode)
            return res.status(404).json({
                message:"Episode not found"
            });

        res.json(episode);

    }
    catch(err){

        res.status(500).json({
            message:err.message
        });

    }

};

// DELETE
const deleteEpisode = async(req,res)=>{

    try{

        const episode = await Episode.findByIdAndDelete(req.params.id);

        if(!episode)
            return res.status(404).json({
                message:"Episode not found"
            });

        res.json({
            message:"Episode deleted successfully"
        });

    }
    catch(err){

        res.status(500).json({
            message:err.message
        });

    }

};

module.exports={
    createEpisode,
    getEpisodes,
    getEpisode,
    updateEpisode,
    deleteEpisode
};