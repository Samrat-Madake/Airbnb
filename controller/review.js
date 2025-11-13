const Review = require("../models/review");
const Listing = require("../models/listing");


module.exports.createReview =  async (req, res) => {
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.validatedReview);

    newReview.author = req.user._id;

    console.log("New Review :", newReview);
    await newReview.save();

    listing.review.push(newReview._id);
    await listing.save();
    req.flash("success", "Successfully added a new review!");

    res.redirect(`/listings/${listing._id}`);
}


module.exports.deleteReview = async (req, res) => {
    const { id, reviewId } = req.params;
    console.log("Deleting review:", reviewId);

    await Listing.findByIdAndUpdate(id, { $pull: { review: reviewId } });
    await Review.findByIdAndDelete(reviewId);
    res.redirect(`/listings/${id}`);

}