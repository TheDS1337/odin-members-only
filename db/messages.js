import pool from "./pool.js";

async function getMessages(id) {
    return (await pool.query(`SELECT m.id, u.first_name || ' ' || u.last_name as author,
        m.title,
        m.content,
        m.time_written
        FROM messages AS m LEFT JOIN users AS u
        ON u.id = m.author_id;`)).rows;
}

async function addMessage(userId, title, content) {
    await pool.query(
        "INSERT INTO messages (title, content, time_written, author_id) VALUES ($1, $2, CURRENT_TIMESTAMP, $3);",
        [title, content, userId]
    );
}

async function removeMessageById(msgId) {
    await pool.query("DELETE FROM messages WHERE id = $1;", [msgId]);
}

export default {
    getMessages,
    addMessage,
    removeMessageById
};