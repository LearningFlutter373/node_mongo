// const express = require("express");
// const dotenv = require("dotenv");
// const mongoose = require("mongoose");

// // 1️⃣ Load env variables first
// dotenv.config();

// // 2️⃣ Connect to MongoDB
// mongoose.connect(process.env.DB_URI, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
// })
// .then(() => console.log("✅ Connected to DB"))
// .catch((err) => console.error("❌ Failed to connect:", err));

// // 3️⃣ Create Express app
// const app = express();

// // Test route
// app.get("/test", (req, res) => {
//     res.send("ok");
// });

// // Start server
// app.listen(3000, () => console.log("🚀 Server running on port 3000"));
const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");

dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.DB_URI)
.then(() => console.log("✅ Connected to DB"))
.catch((err) => console.error("❌ Failed to connect:", err));

const commentSchema = new mongoose.Schema({}, { strict: false }); 
const Comment = mongoose.model("Comment", commentSchema, "comments");
const app = express();

// Route to fetch 10 comments
app.get("/comments", async (req, res) => {
    try {
        const data = await Comment.find({}).limit(10);
        res.json(data);   // send data to client
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(3000, () => console.log("🚀 Server running on port 3000"));
