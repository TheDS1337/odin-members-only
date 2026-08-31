import path from "node:path";
import express from "express";
import Passport from "./passport.js"
import UsersController from "./controllers/usersController.js";
import MessagesController from "./controllers/messagesController.js";

const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0';

// Basic express app creation and configuration
const app = express();

app.set("views", path.join(import.meta.dirname, "views"));
app.set("view engine", "ejs");

// Set folder for any static html and/or css files
app.use(express.static(path.join(import.meta.dirname, "public")));

// Sent the form data to req.body in POST requests
app.use(express.urlencoded({ extended: true }));

// Passport authentication on every request
app.use(...Passport.authenticate);

// Home page requests
app.get("/", UsersController.homeGet, MessagesController.homeGet);

// Incoming sign-up requests
app.get("/sign-up", UsersController.signupGet);
app.post("/sign-up", ...UsersController.signupPost);

// Incoming join the club requests
app.get("/join-club", UsersController.joinClubGet);
app.post("/join-club", UsersController.joinClubPost);

// Incoming log-in requests
app.post("/log-in", UsersController.loginPost);

// Incoming log-out requests
app.post("/log-out", UsersController.logoutPost);

// Incoming new-message requests
app.get("/new-message", MessagesController.newMessageGet);
app.post("/new-message", MessagesController.newMessagePost);

app.post("/remove-message", MessagesController.removeMessagePost);

// Start listening to incoming requests from clients
app.listen(PORT, HOST, (error) => {
    if( error )
        throw error;

    console.log(`My first Express app - listening on port ${PORT}!`);
});