//  Middleware to check user is logged in 
const Listing = require("./models/listing");
const Review = require("./models/review");
const ExpressError = require("./utils/ExpressError");
const { listingSchema } = require("./schema"); // Joi schema validation
const { reviewSchema } = require("./schema");

function isLoggedIn(req, res, next) {
    if(req.isAuthenticated()){
        return next();
    }
    req.session.redirectUrl = req.originalUrl; // save the url they are requesting
    req.flash("error", "You must be signed in first!");
    res.redirect("/login");
}
function saveRedirectUrl(req, res, next) {
    if (req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
        // Why we storing in res.locals?
        // Passport js resets session info 
    }
    next(); 
}

async function isOwner(req, res, next) {
    let {id} = req.params;
    let listing = await Listing.findById(id);
    if(!listing.owner.equals(req.user._id)){
        req.flash("error", "You don't have permission to do that!");
        return res.redirect(`/listings/${id}`);
    }
    next();
}
// isAuthor : verify review author
async function isReviewAuthor(req, res, next) {
    let {id,reviewId} = req.params;
    let  review = await Review.findById(reviewId);

    if(!review.author.equals(req.user._id)){
        req.flash("error", "You don't have permission to do that!");
        return res.redirect(`/listings/${id}`);
    }
    next();
}


// Joi middleware for listing validation
function validateListing(req, res, next) {
  // Validate the incoming data against the schema
  let { error, value } = listingSchema.validate(req.body, {
    abortEarly: false,     // show all errors, not just first
    stripUnknown: true,    // remove fields not in schema
    convert: true          // auto-convert types
  });

  console.log("Sanitized Listing Data:", value); // 👈 check output

  if (error) {
    throw new ExpressError(400, error.details.map(e => e.message).join(", "));
  }
  req.validatedListing = value;
  next();
}


function validateReview (req, res, next){
    let { error, value } = reviewSchema.validate(req.body.review, {
        abortEarly: false,
        stripUnknown: true,
        convert: true
    });
    console.log("Sanitized Review Data:", value);
    if (error) {
        throw new ExpressError(400, error.details.map(e => e.message).join(", "));
    }
    req.validatedReview = value;
    next();
};

module.exports = { isLoggedIn, saveRedirectUrl, isOwner, validateListing, validateReview, isReviewAuthor };