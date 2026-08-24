import path from "node:path";
import express from "express";
import UsersController from "./controllers/usersController.js";

const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0';

// Basic express app creation and configuration
const app = express();

app.set("views", path.join(import.meta.dirname, "views"));
app.set("view engine", "ejs");

// Sent the form data to req.body in POST requests
app.use(express.urlencoded({ extended: true }));

// Incoming sign-up requests
app.get("/sign-up", UsersController.signupGet);
app.post("/sign-up", UsersController.signupPost);

app.get("/join-club", UsersController.joinClubGet);
app.post("/join-club", UsersController.joinClubPost);

// Start listening to incoming requests from clients
app.listen(PORT, HOST, (error) => {
  if( error )
    throw error;
  
  console.log(`My first Express app - listening on port ${PORT}!`);
});