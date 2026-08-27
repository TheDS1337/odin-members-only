function newMessageGet(req, res) {
    res.render("new-message", { user: req.user });
}

function newMessagePost(req, res) {
}

export default {
    newMessageGet,
    newMessagePost
}