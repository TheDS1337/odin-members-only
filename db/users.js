import pool from "./pool.js";

async function getUserByUsername(username) {
    const result = await pool.query(`SELECT * FROM users WHERE username = $1;`, [username]);

    return result ? result.rows[0] : [];
}

export default {
    getUserByUsername
};