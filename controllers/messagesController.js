import Messages from "../db/messages.js";

function formatMessageTime(time) {
        const date = new Date(time);
        const now = new Date();

        const diff = now - date;
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);

        if (minutes < 1)
            return "just now";

        if (minutes < 60)
            return `${minutes} minute${minutes === 1 ? "" : "s"} ago`;

        if (hours < 24)
            return `${hours} hour${hours === 1 ? "" : "s"} ago`;

        if (days === 1)
            return `yesterday at ${date.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit"
            })}`;

        if (days < 7)
            return `${days} days ago`;

        return date.toLocaleDateString([], {
            day: "numeric",
            month: "short",
            year: "numeric"
        });
    }

async function homeGet(req, res) {
    const messages = await Messages.getMessages();

    messages.forEach(msg => {
        msg.formattedTime = formatMessageTime(msg.time_written);
    });

    res.render("messages", { user: req.user, messages: messages });
}

function newMessageGet(req, res) {
    res.render("new-message", { user: req.user });
}

async function newMessagePost(req, res) {
    await Messages.addMessage(req.user.id, req.body.title, req.body.content);
    res.redirect("/");
}

async function removeMessagePost(req, res) {
    if( req.user.is_admin )
        await Messages.removeMessageById(req.body.messageId);

    res.redirect("/");
}

export default {
    homeGet,
    newMessageGet,
    newMessagePost,
    removeMessagePost
}