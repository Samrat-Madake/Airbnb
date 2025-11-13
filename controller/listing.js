const Listing = require("../models/listing");


// index : Show all data
module.exports.index = async (req, res) => {
    let data = await Listing.find({});
    res.render("index", { data });
};

// New : Render Form
module.exports.renderNewForm = (req, res) => {
    console.log("Form request received");
    res.render("add"); // Renders add.ejs
};

// Create : Add new data to DB
module.exports.createListing = async (req, res, next) => {
    let url = req.file.path;
    let filename = req.file.filename;

    // console.log(req.file);

    const newListing = new Listing(req.validatedListing);
    newListing.owner = req.user._id; // Set the owner to the current user
    newListing.image = { url, filename }; // Set image data
    await newListing.save();

    req.flash("success", "Successfully added a new listing!");
    res.redirect("/listings");
};

// Show : View Indivual Post
module.exports.show = async (req, res) => {
    let { id } = req.params;
    console.log(id);
    let listing = await Listing.findById(id)
        .populate({
            "path": "review",
            "populate": { "path": "author" }
        })
        .populate("owner"); // populate listing owner

    console.log(listing);
    if (!listing) {
        req.flash("error", "Cannot find that listing!");
        return res.redirect("/listings");
    }
    // console.log("Owner:", listing.owner); // Check if owner is populated
    res.render("show", { listing, currentUser: req.user });
};


// Edit : Render Edit Form
module.exports.renderEditForm = async (req, res) => {
    let { id } = req.params;
    console.log(id);
    let listing = await Listing.findById(id);
    console.log(listing);

    let modifiedUrl = listing.image.url.replace("/upload", "/upload/w_400,e_blur:100"); // Resize for display

    listing.image.url = modifiedUrl;
    // console.log("Modified URL:", listing.image.url);
    res.render("edit", { listing });
};

// Update : Update the data
module.exports.updateListing = async (req, res) => {
    let { id } = req.params;

    let listing = await Listing.findByIdAndUpdate(id, { ...req.validatedListing }, { new: true });

    // console.log(req.file);
    if (typeof req.file !== 'undefined') {
        let url = req.file.path;
        let filename = req.file.filename;

        listing.image = { url, filename };
        await listing.save();
    }

    req.flash("success", "Successfully updated the listing!");
    res.redirect("/listings");
};

// Delete : Delete the data
module.exports.deleteListing = async (req, res) => {
    let { id } = req.params;
    console.log(id);
    let post = await Listing.findById(id);
    console.log(post);

    await Listing.findByIdAndDelete(id);
    req.flash("success", "Successfully deleted the listing!");

    res.redirect("/listings");

};