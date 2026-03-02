const express = require("express")
const app = express()

app.use(express.json())
app.use(express.static("public"))  // 👈 This serves index.html

const user = {
    email: "admin@gmail.com",
    password: "1234"
}

app.post("/login", (req, res) => {
    const { email, password } = req.body

    if (email === user.email && password === user.password) {
        res.json({ message: "Login successful!" })
    } else {
        res.status(401).json({ message: "Invalid credentials" })
    }
})

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000")
})