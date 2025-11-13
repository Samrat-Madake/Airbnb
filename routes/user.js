const express = require('express');
const router = express.Router({ mergeParams: true });


const wrapAsync = require("../utils/wrapAsync.js");
const passport = require('passport');
const { saveRedirectUrl } = require("../middleware.js");

const userController = require("../controller/user.js");

 
/*
// Adding a demo user
app.get("/addUser", async (req, res) => {
  let demoUser = new User({ email: "demo@example.com", username: "demoUser"});
  const newUser = await User.register(demoUser, "demopassword"); // register method comes from passport-local-mongoose
  res.send(newUser);
  });
  */
// ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  //


// router.route("/signUp")
// .get(userController.renderSignUp)
// .post(wrapAsync(userController.signUp));


// router.route("/login")
// .get("/login", userController.renderLogin)
// .post("/login",saveRedirectUrl,
//   passport.authenticate("local", {
//     failureRedirect: "/login",
//     failureFlash: true
//   }),
//   userController.login 
// );

// router.get("/logout", userController.logout);


// ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  //
router.get("/signUp", userController.renderSignUp);

router.post("/signUp", wrapAsync(userController.signUp));


router.get("/login", userController.renderLogin);

router.post("/login",saveRedirectUrl,
  passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true
    }),
    userController.login 
  );
  
  router.get("/logout", userController.logout);
  
  // ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  //

module.exports = router;  