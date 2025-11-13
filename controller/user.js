const User  = require("../models/user");


// Render Sign Up Form
module.exports.renderSignUp = (req, res) => {
  res.render("user/signup.ejs");
};

// Sign Up Logic
module.exports.signUp =  async (req, res) => {

  try {
    const { email, username, password } = req.body;
    let newUser = new User({ email, username });

    // Register the user
    const registeredUser = await User.register(newUser, password);
    console.log("User registered successfully:", registeredUser);

    req.login(registeredUser, function (err) {
      if (err) { return next(err); }
      req.flash("success", "Welcome to Airbnb, " + registeredUser.username + "!");
      return res.redirect("/listings");
    });

  } catch (error) {
    req.flash("error", error.message);
    res.redirect("/signUp");
  }

};

////
// Render Login Form
module.exports.renderLogin = (req, res) => {
  res.render("user/login.ejs");
};


// Login Logic
module.exports.login = async (req, res) => {
    req.flash("success", "Welcome back, " + req.user.username + "!");
    //req.session.user = req.user.username; // Store user information in session

    // Save current user name in locals for navbar.ejs
    res.locals.currentUser = req.user.username; // Passport automatically adds user to req


    const redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
  };


  // Logout Logic
module.exports.logout = (req, res, next) => {
  req.logout((err) => {
    if (err) { return next(err); }
    req.flash("success", "Logged out successfully!");
    res.redirect("/listings");
  });
};
