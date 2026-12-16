const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const CustomError = require("../utils/CustomError.js");
const { listingSchema } = require("../schema.js");
const { reviewSchema } = require("../schema.js");
let Listing = require("../models/listing.js");
const mongoose = require("mongoose");
const flash = require("connect-flash");
const { isLoggedIn, isOwner, listingValidate } = require("../middleware.js");
const listingController = require("../controller/listing.js");
const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });




//Jo bi fn async hei usko hm wrapAsync mei convert krenge.
// router.route ek method hai jo multiple routes ko ek hi path ke liye handle krta hai.
// mtlb ki agar hm chahte hai ki /listing ke liye get request aur post request dono handle ho to hm router.route("/listing") ka use krenge.

router.route("/")
.get( // index route
    listingValidate,
    wrapAsync(listingController.index))
.post(  // route for accepting the post request before adding new list.
    listingValidate,
    isLoggedIn,
    upload.single("image"),    //upload.single ek middleware function hai jo multer ka use krke single file upload krta hai. yaha pe "image" name ka field upload ho rha hai. aur is filed ke andar jo file upload ho rhi hai usko req.file mei store krta hai. aur agar multiple files upload ho rhi hoti to upload.array ka use krte. aur agar multiple fields ke liye upload krna hota to upload.fields ka use krte.
    wrapAsync(listingController.addnewList))

    
//route for showing new list form
router.get("/new",
    isLoggedIn,
    listingController.rendernewForm
);



 
router.route("/:id")
// route for showin  g specfic list at /listing/:id
.get(
    listingValidate,
    isLoggedIn,
    wrapAsync(listingController.showList))
//route for actaully edit form through an put request.
.put(
    isLoggedIn,
    isOwner,
    listingValidate,
    upload.single("image"),  
    wrapAsync(listingController.editList))
// Delete route using a delete request
.delete(
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.deleteList));





    
//route for showing only the edit form through an get request.
router.get("/:id/edit", 
    isLoggedIn,
    isOwner, 
    listingValidate,
    wrapAsync(listingController.renderEditForm))

  module.exports = router;