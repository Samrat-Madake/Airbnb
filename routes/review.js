const express = require('express');
const router = express.Router({ mergeParams: true });

const wrapAsync = require("../utils/wrapAsync.js");

const { validateReview, isLoggedIn, isReviewAuthor } = require("../middleware.js");  // Import middleware

// common part with review.js  /listings/:id/rsreview
const ReviewController = require("../controller/review.js");


/// POST REQUEST : REVIEW 
router.post("/", isLoggedIn, validateReview, wrapAsync(ReviewController.createReview));

/// DELETE REVIEW
router.delete("/:reviewId", isLoggedIn, isReviewAuthor, wrapAsync(ReviewController.deleteReview));

module.exports = router;