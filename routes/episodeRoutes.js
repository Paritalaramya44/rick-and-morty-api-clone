const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {

createEpisode,
getEpisodes,
getEpisode,
updateEpisode,
deleteEpisode

}=require("../controllers/episodeController");

router.get("/",getEpisodes);

router.get("/:id",getEpisode);

router.post("/",auth,createEpisode);

router.put("/:id",auth,updateEpisode);

router.delete("/:id",auth,deleteEpisode);

module.exports=router;