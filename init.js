const mongoose = require("mongoose");
const Chat = require("./models/chat.js");
main()
    .then( () => {
        console.log("Connection Successful");
    })
    .catch( (err) => {
        console.error("Connection Error:", err);
    });

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/chatapp")
};

let allChats = [
    { from: "Liam", to: "Olivia", message: "Hey Olivia, how's your day?", created_at: new Date() },
    { from: "Noah", to: "Emma", message: "Let's catch up soon!", created_at: new Date() },
    { from: "Ava", to: "Mason", message: "Did you finish the project?", created_at: new Date() },
    { from: "Sophia", to: "Lucas", message: "Happy Birthday, Lucas!", created_at: new Date() },
    { from: "Ethan", to: "Mia", message: "Good luck on your exam!", created_at: new Date() },
    { from: "Jackson", to: "Charlotte", message: "See you at the party!", created_at: new Date() },
    { from: "Amelia", to: "Logan", message: "Can you send me the notes?", created_at: new Date() },
    { from: "Benjamin", to: "Harper", message: "Congrats on your new job!", created_at: new Date() },
    { from: "Elijah", to: "Ella", message: "Let's go hiking this weekend.", created_at: new Date() },
    { from: "Lucas", to: "Avery", message: "Movie night tonight?", created_at: new Date() },
    { from: "Mason", to: "Scarlett", message: "How was your trip?", created_at: new Date() },
    { from: "Logan", to: "Grace", message: "Miss you!", created_at: new Date() },
    { from: "James", to: "Chloe", message: "Lunch tomorrow?", created_at: new Date() },
    { from: "Henry", to: "Layla", message: "Happy anniversary!", created_at: new Date() },
    { from: "Alexander", to: "Zoe", message: "Call me when you're free.", created_at: new Date() },
    { from: "Sebastian", to: "Lily", message: "Great job on the presentation!", created_at: new Date() },
    { from: "Jack", to: "Ellie", message: "Can you help me with homework?", created_at: new Date() },
    { from: "Owen", to: "Nora", message: "Let's play football!", created_at: new Date() },
    { from: "Samuel", to: "Hazel", message: "See you at the gym.", created_at: new Date() },
    { from: "Matthew", to: "Violet", message: "Thanks for your help!", created_at: new Date() },
    { from: "Carter", to: "Aurora", message: "Did you watch the game?", created_at: new Date() },
    { from: "Wyatt", to: "Savannah", message: "Good morning!", created_at: new Date() },
    { from: "Julian", to: "Penelope", message: "Let's study together.", created_at: new Date() },
    { from: "Levi", to: "Stella", message: "Congrats on your win!", created_at: new Date() },
    { from: "David", to: "Paisley", message: "How's your family?", created_at: new Date() },
    { from: "Isaac", to: "Skylar", message: "See you soon!", created_at: new Date() },
    { from: "Gabriel", to: "Brooklyn", message: "Let's grab coffee.", created_at: new Date() },
    { from: "Anthony", to: "Bella", message: "Happy holidays!", created_at: new Date() },
    { from: "Dylan", to: "Claire", message: "Are you coming tonight?", created_at: new Date() },
    { from: "Lincoln", to: "Lucy", message: "Miss our talks!", created_at: new Date() },
];

Chat.insertMany(allChats);
