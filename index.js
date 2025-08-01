const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const Chat = require("./models/chat.js");
const { render } = require("ejs");
const methodOverride = require("method-override");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));

main()
    .then( () => {
        console.log("Connection Successful");
    })
    .catch( (err) => {
        console.error("Connection Error:", err);
    })

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/chatapp")
}

//Index Route
app.get("/chats", async (req, res) => {
   let chats =  await Chat.find();
    console.log(chats);
    res.render("index.ejs", {chats});
});

//New Route
app.get("/chat/new", (req, res) =>{
    res.render("new.ejs");
});

//Create Route
app.post("/chats", (req, res) => {
    let {from, message, to} = req.body;
    let newChat = new Chat({
        from: from,
        message: message,
        to: to,
        created_at: new Date()
    });

    newChat
    .save()
    .then(res =>{
        console.log("Chat were saved");
    })
    .catch(err => {
        console.log(err);
    })
    res.redirect("/chats");
});

// Edit Route
app.get("/chats/:id/edit", async (req, res) => {
    let {id} = req.params;
    let chat = await Chat.findById(id)
    res.render("edit.ejs", {chat});
})

//Update Route
app.put("/chats/:id", async (req, res) => {
    let {id} = req.params;
    let {message: NewMessage} = req.body;
    let updatedChat = await Chat.findByIdAndUpdate(id, {message: NewMessage}, 
        {runValidators: true, new: true}
    );
    console.log(updatedChat);
    res.redirect("/chats");
})

//Destroy Route
app.delete("/chats/:id", async (req, res) => {
    let {id} = req.params;
    let deletedChat = await Chat.findByIdAndDelete(id);
    console.log(deletedChat);
    res.redirect("/chats");
})

app.get("/", (req, res) => {
    res.send("Root is working");
});

app.listen(8080, () => {
    console.log("Server is running on port 8080");
});