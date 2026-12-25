const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const Chat = require("./models/chat.js");
const methodOverride = require("method-override");

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.use(methodOverride("_method"));

app.set("views",path.join(__dirname, "views"));
app.set("view engine", "ejs");

main().then(() => { 
 console.log("Connected to MongoDB"); 
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');

}

//index route

app.get("/chats", async (req, res) => {
 
  let chats = await Chat.find();
  res.render("index.ejs", { chats });


});


//root route

app.get("/", (req, res) => {
  res.redirect("/chats");
});

//New chat route
app.get("/chats/new", (req, res) => {
  res.render("new.ejs");
});

//Create chat route
app.post("/chats", async (req, res) => {
let {from, to, msg} = req.body;
let newChat = new Chat({
from: from,
to: to,
msg: msg,
created_at: new Date()
});
newChat.save()
.then(() => {
  res.redirect("/chats");
})
.catch(err => {
  console.log(err);
});
});

//Edit chat route
app.get("/chats/:id/edit",  async (req, res) => {
  let {id} = req.params;
 let chat = await Chat.findById(id);
  res.render("edit.ejs", {chat});
});

//Update chat route
app.put("/chats/:id", async (req, res) => {
let {id} = req.params;
let {msg : newMsg} = req.body;
let updatedChat = await Chat.findByIdAndUpdate(id, {msg: newMsg}, {new: true, runValidators: true})
.then(() => {
  res.redirect("/chats");
})
.catch(err => {
  console.log(err);
});
});

//Delete chat route

app.delete("/chats/:id", async (req, res) => {
  let {id} = req.params;
  let deletedChat = await Chat.findByIdAndDelete(id)
  .then(() => {
    res.redirect("/chats");
  })
  .catch(err => {
    console.log(err);
  });
});

app.listen(8080, () => {
  console.log("Server is running on port 8080");
});