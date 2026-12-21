const mongoose = require("mongoose");

// MONGO_URL wins when it is set. Otherwise the connection string is built from
// MONGO_USER, MONGO_PASS and MONGO_HOST, so a host such as Render can keep the
// database password in its own variable and it never has to sit inside a URL.
const buildUri = () => {
    if (process.env.MONGO_URL) {
        return process.env.MONGO_URL;
    }

    const { MONGO_USER, MONGO_PASS, MONGO_HOST } = process.env;

    if (!MONGO_USER || !MONGO_PASS || !MONGO_HOST) {
        throw new Error("Set MONGO_URL, or MONGO_USER + MONGO_PASS + MONGO_HOST");
    }

    return `mongodb+srv://${MONGO_USER}:${encodeURIComponent(MONGO_PASS)}@${MONGO_HOST}/notesDB?retryWrites=true&w=majority`;
};

const connectDB = async () => {
    await mongoose.connect(buildUri());
    console.log("MongoDB Connected");
};

module.exports = connectDB;
