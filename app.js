if (process.env.NODE_ENV != "production") {
  require("dotenv").config();
}
// Accessing the MongoDB Atlas connection URL from environment variables
const DBUrl = process.env.AtlasDB_Url;
const mongoose = require("mongoose");
main()
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect(DBUrl);
}
// ## MUST INCLUDE  ##//

//Import express framework to create server and handle routes
const express = require("express");

// Initialize the express app
const app = express();

// Define the port on which the server will run
const port = 8000;

// Import path module to handle file and directory paths
const path = require("path");

// Importing Passport Related Modules
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");

// Parse incoming form data (URL-encoded) and make it available in req.body
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // if handling form-data

// Middleware to parse incoming JSON data
// Set EJS as the templating/view engine
app.set("view engine", "ejs");

// Define the directory where all view (ejs) files are located
app.set("views", path.join(__dirname, "views"));

// Serve static files like CSS, images, and JS from the 'public' directory
app.use(express.static(path.join(__dirname, "public")));

// Override HTTP methods using query parameters like ?_method=PUT or DELETE
const methodOverride = require("method-override");
app.use(methodOverride("_method"));

// Root route for testing server — returns a simple message
app.get("/", (req, res) => {
  res.send("Server Working Noice !");
});

const ExpressError = require("./utils/ExpressError.js");
const ejsMate = require("ejs-mate");
app.engine("ejs", ejsMate);

const session = require("express-session");
const MongoStore = require("connect-mongo"); // to store session in MongoDB


const flash = require("connect-flash");

// const expressLayouts = require('express-ejs-layouts');
// app.use(expressLayouts);
// app.set('layout', 'layout/boilerPlate'); // default layout path
// ## MUST INCLUDE  ##//

// Create a MongoDB store for session management
// whats the purpose of touchAfter? : 
// It is used to limit the frequency of session updates to the database.
const store = MongoStore.create({
  mongoUrl: DBUrl,
  touchAfter: 12 * 60 * 60, // time period in seconds 12 hours
  crypto: {                 // to encrypt session data
    secret: process.env.SESSION_SECRET,
  },
});
// Handle errors from the session store
store.on("error", (e) => {
  console.log("Mongo SESSION STORE ERROR", e);
});
const sessionOptions = {
  store,
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: true,
  cookie : {
    expires : Date.now() + 1000*60*60*24*1, // 1 day from now
    maxAge : 1000*60*60*24*1, // 1 day  
    httpOnly : true, // used to prevent cross-site scripting attacks
  }
}
app.use(session(sessionOptions));
app.use(flash()); // flash middleware

// ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  //

// Initialize Passport and use it to manage sessions
app.use(passport.initialize());
app.use(passport.session());
passport.use(User.createStrategy()); // Usbe the local strategy for authentication

// Serialize user data to store in session
// serializeUser determines which data of the user object should be stored in the session.
// The result of the serializeUser method is attached to the session as req.session.passport.user = {}
passport.serializeUser(User.serializeUser());
// Deserialize user data from session
// deserializeUser is the counterpart of serializeUser, and is used to retrieve user data from the session.
passport.deserializeUser(User.deserializeUser());

// ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  //


// // Adding a demo user
// app.get("/addUser", async (req, res) => {
//   let demoUser = new User({ email: "demo@example.com", username: "demoUser"});
//   const newUser = await User.register(demoUser, "demopassword"); // register method comes from passport-local-mongoose
//   res.send(newUser);
// });
app.use((req, res, next) => {
  res.locals.currentUser = req.user || null;
  next();
});

app.use((req,res,next)=>{ // custom middleware to make flash messages available in all templates
  res.locals.success = req.flash("success");
  res.locals.error = req.flash ("error");
  next();
});
app.get("/terms", (req, res) => {
  res.render("terms");
});
// ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  //

// Require listing routes
const listingRouter = require("./routes/listing.js");
// Require review routes
const reviewRouter = require("./routes/review.js");
// Require user routes
const userRouter = require("./routes/user.js");

// use listing routes for /listing path
app.use("/listings", listingRouter);

// use review routes for  /listings/:id/review path
app.use("/listings/:id/review", reviewRouter); 

app.use("/", userRouter); // use user routes for /user path

// ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  //

// Catch-all route for undefined routes
app.use("", (req, res, next) => {
  next(new ExpressError(404, "Page Not Found"));
});

// General Error Handling Middleware
app.use((err, req, res, next) => {
const status = err.status || err.statusCode || 500;
const message = err.message || "Something went wrong!";
res.render("error", {status,message,});// Render error.ejs with status and message
});

console.log("✅ App file loaded");
app.on('error', (err) => console.error("❌ Express Error:", err));

 
app.listen(port, () => {
  console.log("App is Listening on port", port);
});
