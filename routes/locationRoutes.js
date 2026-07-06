const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {

createLocation,
getLocations,
getLocation,
updateLocation,
deleteLocation

}=require("../controllers/locationController");

router.get("/",getLocations);

router.get("/:id",getLocation);

router.post("/",auth,createLocation);

router.put("/:id",auth,updateLocation);

router.delete("/:id",auth,deleteLocation);

module.exports=router;