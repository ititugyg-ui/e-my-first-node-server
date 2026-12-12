const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/about", (req, res) => {
    res.send("<h1>About Us</h1><a href='/'>Home</a>");
});

app.get("/students", (req, res) => {
    res.send("<h1>Students Page</h1><a href='/'>Home</a>");
});

app.get("/contact", (req, res) => {
    res.send("<h1>Contact Us</h1><a href='/'>Home</a>");
});

app.get("/login", (req, res) => {
    res.send(`
        <h1>Login</h1>
        <form action="/login" method="POST">
            <input type="email" name="email" placeholder="Email" required>
            <input type="password" name="password" placeholder="Password" required>
            <button type="submit">Login</button>
        </form>
        <a href="/">Home</a>
    `);
});

app.post("/login", (req, res) => {
    res.send("Login submitted for: " + req.body.email);
});

app.listen(PORT, "0.0.0.0", () => {
    console.log("Server running on port " + PORT);
});
