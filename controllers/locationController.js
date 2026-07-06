const Location = require("../models/Location");

// CREATE
const createLocation = async(req,res)=>{

    try{

        const location = await Location.create(req.body);

        res.status(201).json(location);

    }
    catch(err){

        res.status(500).json({
            message:err.message
        });

    }

};

// GET ALL
const getLocations = async(req,res)=>{

    try{

        const locations = await Location.find();

        res.json(locations);

    }
    catch(err){

        res.status(500).json({
            message:err.message
        });

    }

};

// GET ONE
const getLocation = async(req,res)=>{

    try{

        const location = await Location.findById(req.params.id);

        if(!location){

            return res.status(404).json({
                message:"Location not found"
            });

        }

        res.json(location);

    }
    catch(err){

        res.status(500).json({
            message:err.message
        });

    }

};

// UPDATE
const updateLocation = async(req,res)=>{

    try{

        const location = await Location.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new:true
            }
        );

        if(!location){

            return res.status(404).json({
                message:"Location not found"
            });

        }

        res.json(location);

    }
    catch(err){

        res.status(500).json({
            message:err.message
        });

    }

};

// DELETE
const deleteLocation = async(req,res)=>{

    try{

        const location = await Location.findByIdAndDelete(req.params.id);

        if(!location){

            return res.status(404).json({
                message:"Location not found"
            });

        }

        res.json({
            message:"Location deleted successfully"
        });

    }
    catch(err){

        res.status(500).json({
            message:err.message
        });

    }

};

module.exports={
    createLocation,
    getLocations,
    getLocation,
    updateLocation,
    deleteLocation
};