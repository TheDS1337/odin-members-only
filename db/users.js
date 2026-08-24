import pool from "./pool.js";

async function getUserByUsername(username) {
    const result = await pool.query(`SELECT * FROM users WHERE username = $1;`, [username]);

    return result ? result.rows[0] : [];
}

async function addUser(username, password, firstName, lastName) {
    await pool.query(
        "INSERT INTO users (username, password, first_name, last_name) VALUES ($1, $2, $3, $4)",
        [username, password, firstName, lastName]
    );
}

export default {
    getUserByUsername,
    addUser
};