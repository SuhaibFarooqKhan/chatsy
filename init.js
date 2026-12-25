const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

main().then(() => { 
 console.log("Connected to MongoDB"); 
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');

}

let allchats = [
   {
    from: "Alice",
    to: "Bob",
    msg: "Hello Bob!",
    created_at: new Date()
  },
  {
    from: "Bob",
    to: "Alice",
    msg: "Hi Alice! How are you?",
    created_at: new Date()
  },
  {
    from: "Alice",
    to: "Bob",
    msg: "I'm good, thanks! What about you?",
    created_at: new Date()
  }
   
]

Chat.insertMany(allchats);