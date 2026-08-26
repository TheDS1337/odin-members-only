import session from "express-session";
import passport from "passport";
import LocalStrategy from "passport-local";
import bcrypt from "bcryptjs";
import Users from "./db/users.js";

async function strategyFunc(username, password, done) {
    try {
        const user = await Users.getUserByUsername(username);

        if( !user )
            return done(null, false, { message: "Incorrect username" });
        
        if( !await bcrypt.compare(password, user.password) )
            return done(null, false, { message: "Incorrect password" });

        return done(null, user);
    } catch(err) {
        return done(err);
    }
}

passport.use(new LocalStrategy({    
        /*
        * This is the default setting, but it's just here to help me
        *   better understand how the strategy pickup from req.body
        */ 
        usernameField: 'username',
        passwordField: 'password'
    }, strategyFunc));

const authenticate = [
    session({
        secret: "cats",
        resave: false,
        saveUninitialized: false
    }),
    
    passport.session()
];

passport.serializeUser((user, done) => {
    done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
    try {
        done(null, await Users.getUserById(id));
    } catch(err) {
        done(err);
    }
});

export default { authenticate, passport };