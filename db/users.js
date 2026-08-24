import pool from "./pool.js";

async function getUserByUsername(username) {
    const result = await pool.query(`SELECT * FROM users WHERE username = $1;`, [username]);

    return result ? result.rows[0] : [];
}

async function addUser(username, password, firstName, lastName) {
    await pool.query(
        "INSERT INTO users (username, password, first_name, last_name, is_in_club) VALUES ($1, $2, $3, $4)",
        [username, password, firstName, lastName, false]
    );
}

async function setClubMemberStatus(username, isInClub) {
    await pool.query("UPDATE users SET is_in_club = $2 WHERE username = $1", [username, isInClub]);
}

export default {
    getUserByUsername,
    addUser,
    setClubMemberStatus
};