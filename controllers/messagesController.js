import Messages from "../db/messages.js";

function newMessageGet(req, res) {
    res.render("new-message", { user: req.user });
}

async function newMessagePost(req, res) {
    await Messages.addMessage(req.user.id, req.body.title, req.body.content);
    res.status(201).send("Message added to database!");
}

export default {
    newMessageGet,
    newMessagePost
}