const mongoose = require("mongoose");

const episodeSchema = new mongoose.Schema(
{
    name:{
        type:String,
        required:true
    },

    episode:{
        type:String,
        required:true
    },

    airDate:{
        type:String,
        required:true
    }
},
{
    timestamps:true
});

module.exports = mongoose.model("Episode",episodeSchema);