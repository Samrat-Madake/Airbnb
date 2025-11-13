const express = require('express'); // Express Router
const router = express.Router({ mergeParams: true }); // to access :id from parent route
const wrapAsync = require("../utils/wrapAsync.js"); // to handle async errors// Custom Error class // Joi schema validation

const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");  // Import middleware
// Note : This middleware checks if a user is logged in before allowing access to certain routes

// ##  common part is listing routes : /listings   

const listingController = require("../controller/listing.js");

// Multer and Cloudinary configuration for file uploads
const multer = require('multer')
const { storage } = require('../cloudConfig.js');
const upload = multer({ storage: storage });


////   ROUTER.ROUTE PATH   ////
router.route("/")
    .get(wrapAsync(listingController.index))
    .post(upload.single('listing[image]'), validateListing, wrapAsync(listingController.createListing));


router.get("/new", isLoggedIn, listingController.renderNewForm);

router.route("/:id")
    .get(isLoggedIn, wrapAsync(listingController.show))
    .put(upload.single('listing[image]'),validateListing, wrapAsync(listingController.updateListing));

router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingController.renderEditForm));
router.get("/:id/delete", isLoggedIn, isOwner, wrapAsync(listingController.deleteListing));




// ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  //
/// Index Page : All data Show
// router.get("/", wrapAsync(listingController.index));



// Add : Create new Post
// 1. get request when click on add btn : render form
// 2. Post request from (Form.ejs)

// router.get("/new", isLoggedIn, listingController.renderNewForm);

// router.post("/", validateListing, wrapAsync(listingController.createListing));

//////////////NIGGGA NIGGGA NIGGGA NIGGGA NIGGGA///////////////////
// ALWAYS ADD /:id at the end after other routes


// Show : View Indivual Post
// router.get("/:id", isLoggedIn, wrapAsync(listingController.show));



// Edit : Post
// 1. get request when click on Edit btn : render form
// 2. Post PATCH from (edit.ejs)

// router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingController.renderEditForm));

// router.put("/:id", validateListing, wrapAsync(listingController.updateListing));



// DELETE
// router.get("/:id/delete", isLoggedIn, isOwner, wrapAsync(listingController.deleteListing));
// ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  //

module.exports = router;