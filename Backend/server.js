require("dotenv").config()
const app = require("./src/app.js");
const connectDB = require("./src/db/db.js");

connectDB();

app.listen(3003, () => {
    console.log("Server is listening on port 3003");
})