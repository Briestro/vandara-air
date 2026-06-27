const express = require("express");
const passport = require("passport");

const userController = require("../controllers/user.js");

const { verify, verifyAdmin } = require("../auth.js");

const router = express.Router();

router.post("/register", userController.registerUser);
router.post("/login", userController.loginUser);
router.post("/logout", verify, userController.logoutUser);
router.get("/:id", verify, userController.getUser);
router.get("/", verify, verifyAdmin, userController.getAll);
router.patch("/:id/update-profile", verify, userController.updateUser);
router.patch("/:id/update-password", verify, userController.updatePassword);
router.patch("/:id/set-as-admin", verify, verifyAdmin, userController.setAsAdmin);
router.delete("/:id/delete-user", verify, verifyAdmin, userController.deleteUser);

// Google OAuth routes
router.get("/google",
	passport.authenticate("google", {
		scope: ["email", "profile"],
		prompt: "select_account"
	}
));

router.get("/google/callback", 
	passport.authenticate("google",{
		failureRedirect: "/users/failed",
	}),
	function (req, res){
		res.redirect("/users/success")
	}
)

router.get("/failed", (req,res)=>{
	console.log("User is not authenticated");
	res.send("Failed")
})

router.get("/success", (req,res)=>{
	console.log("You are now logged in");
	console.log(req.user)
	res.send(`Welcome ${req.user.displayName}`)
});

router.get("/logout", (req, res)=> {
	req.session.destroy((err) => {
		if(err){
			console.log(err)
		}
		else{
			req.logout(()=>{
				console.log("You are logged out");
				res.redirect("/")
			})
		}
	})
})

module.exports = router;