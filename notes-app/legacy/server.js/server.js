require("dotenv").config();
console.log(process.env);

const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT;

connectDB();

app.listen(PORT, () => {
    console.log(`Server Running On Port ${PORT}`);
});
