const { Router } = require("express")
const indexRouter = Router()

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date(),
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date(),
  },
];

indexRouter.get("/", (req, res) => {
  res.render("index", {title: "Mini messageboard", messages: messages})
})

indexRouter.get("/:messageId", (req, res) => {
  const { messageId } = req.params;
  const message = messages[messageId]
  res.render("messages/message", { message: message });
});

module.exports = { indexRouter, messages }