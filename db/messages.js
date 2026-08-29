import pool from "./pool.js";

async function addMessage(userId, title, content) {
    await pool.query(
        "INSERT INTO messages (title, content, time_written, author_id) VALUES ($1, $2, CURRENT_TIMESTAMP, $3);",
        [title, content, userId]
    );
}

export default {
    addMessage
};