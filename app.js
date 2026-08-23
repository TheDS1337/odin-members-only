import path from "node:path";
import express from "express";
import { body, matchedData, validationResult } from "express-validator";
import Users from "./db/users.js";

const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0';

// Basic express app creation and configuration
const app = express();

app.set("views", path.join(import.meta.dirname, "views"));
app.set("view engine", "ejs");

// Sent the form data to req.body in POST requests
app.use(express.urlencoded({ extended: true }));

// Incoming sign-up requests
app.get("/sign-up", (req, res) => {
  res.render("sign-up");
});

const validateCapitalizedName = name => {
  const firstLetter = name.charAt(0);

  if( firstLetter !== firstLetter.toUpperCase() )
    throw new Error("Names should generally start with a capital letter.");

  return true;
}

const validateUsername = async username => {
  // This username already existed in our database
  if( await Users.getUserByUsername(username).length > 0 )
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
  return password === req.body.password;
}

app.post("/sign-up", [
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
    .custom(validatePasswordConfirmation)
], 
  (req, res) => {
    // Check if the previous middleware through any validation errors
    const errors = validationResult(req);

    if( !errors.isEmpty() ) 
      return res.status(400).json({ errors: errors.array() });

    const formData = matchedData(req);

    res.status(201).json(formData);
});

// Start listening to incoming requests from clients
app.listen(PORT, HOST, (error) => {
  if( error )
    throw error;
  
  console.log(`My first Express app - listening on port ${PORT}!`);
});