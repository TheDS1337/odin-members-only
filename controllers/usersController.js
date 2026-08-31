import { body, matchedData, validationResult } from "express-validator";
import bcrypt from "bcryptjs";
import Passport from "../passport.js";
import Users from "../db/users.js";

const validateCapitalizedName = name => {
    const firstLetter = name.charAt(0);

    if( firstLetter !== firstLetter.toUpperCase() )
        throw new Error("Names should generally start with a capital letter.");

    return true;
}

const validateUsername = async username => {
    // This username already existed in our database
    if( await Users.getUserByUsername(username) )
        throw new Error("This user already exists.");

    return true;
};

const validatePassword = password => {
    // Must contain at least one uppercase letter
    if( !/[A-Z]/.test(password) )
        throw new Error('Password must contain at least one uppercase letter.');

    // Must contain at least one lowercase letter
    if( !/[a-z]/.test(password) )
        throw new Error('Password must contain at least one lowercase letter.');

    // Must contain at least one number
    if( !/\d/.test(password) )
        throw new Error('Password must contain at least one number.');

    // Must contain at least one special character
    if( !/[!@#$%^&*(),.?":{}|<>]/.test(password) )
        throw new Error('Password must contain at least one special character.');

    return true;
}

const validatePasswordConfirmation = (password, { req }) => {
    if( password !== req.body.password )
        throw new Error('Password mismatch.');

    return true;
}

function homeGet(req, res, next) {
    if( req.user )
        return next();
    
    res.render("log-in");
}

function signupGet(req, res) {
    res.render("sign-up");
}

const signupPost = [
    body("firstName").trim()
        .notEmpty().withMessage("First name is required.")
        .isAlpha().withMessage("First name must contain only letters.")
        .isLength({ min: 1, max: 32 }).withMessage("First name should be between 1 and 32 characters long.")
        .custom(validateCapitalizedName),

    body("lastName").trim()
        .notEmpty().withMessage("Last name is required.")
        .isAlpha().withMessage("Last name must contain only letters.")
        .isLength({ min: 1, max: 32 }).withMessage("Last name should be between 1 and 32 characters long.")
        .custom(validateCapitalizedName),

    body("username")
        .notEmpty().withMessage("Username is required.")
        .isLength({ min: 1, max: 32 }).withMessage("Username should be between 1 and 32 characters long.")
        .custom(validateUsername),

    body("password")
        .notEmpty().withMessage("Password is required.")
        .isLength({ min: 4, max: 32 }).withMessage("Password should be between 4 and 32 characters long.")
        .custom(validatePassword),

    body("confirmPassword")
        .custom(validatePasswordConfirmation),

    body("isAdmin")
        .customSanitizer(value => value === "yes"),

    async (req, res, next) => {
        // Check if the previous middleware threw any validation errors
        const errors = validationResult(req);

        if( !errors.isEmpty() ) 
            return res.status(400).json({ errors: errors.array() });  // maybe change it later to show errors in html form

        const { firstName, lastName, username, password, isAdmin } = matchedData(req);

        // We now push the created user into the database
        try {
            await Users.addUser(username, await bcrypt.hash(password, 10), firstName, lastName, isAdmin);

            // Redirect the client to the main page
            res.redirect("/");
        } catch (error) {
            console.error(error);
            next(error);
        }
    }
]

function joinClubGet(req, res) {
    res.render("join-club");
}

async function joinClubPost(req, res) {
    if( req.body.passcode !== process.env.CLUB_PASSCODE )
        res.status(400).send("You are not one.");
    else {
        await Users.setClubMemberStatus(req.user.username, true);
        res.redirect("/");
    }
}

const loginPost = Passport.passport.authenticate("local", {
    successRedirect: "/",
    failureRedirect: "/",
    failureMessage: true
});

async function logoutPost(req, res) {
    req.logout((err) => {
        if( err )
            return next(err);

        res.redirect("/");
    });
}

export default {
    homeGet,
    signupGet,
    signupPost,
    joinClubGet,
    joinClubPost,
    loginPost,
    logoutPost
}