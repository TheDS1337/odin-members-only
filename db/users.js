import pool from "./pool.js";

async function getUserById(id) {
    return (await pool.query(`SELECT * FROM users WHERE id = $1;`, [id])).rows[0];
}

async function getUserByUsername(username) {
    return (await pool.query(`SELECT * FROM users WHERE username = $1;`, [username])).rows[0];
}

async function addUser(username, password, firstName, lastName, isAdmin) {
    await pool.query(
        "INSERT INTO users (username, password, first_name, last_name, is_in_club, is_admin) VALUES ($1, $2, $3, $4, $5, $6);",
        [username, password, firstName, lastName, false, isAdmin]
    );
}

async function setClubMemberStatus(username, isInClub) {
    await pool.query("UPDATE users SET is_in_club = $2 WHERE username = $1;", [username, isInClub]);
}

export default {
    getUserById,
    getUserByUsername,
    addUser,
    setClubMemberStatus
};