const express = require('express')
const app = express()
const indexRouter = require("./routes/indexRouter")
const newRouter = require("./routes/newRouter")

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


const PORT = 3000
app.listen(PORT, (error) => {
    if (error) {
        throw error
    }
    console.log(`Listening on PORT ${PORT}`)
})

