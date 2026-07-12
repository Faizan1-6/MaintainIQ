const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");

const app = express();

app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}));

app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));

app.use(cookieParser());

app.use(helmet());

app.use(morgan("dev"));

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Asset Management API Running"
    });
});

app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/users", require("./routes/user.routes"));
app.use("/api/assets", require("./routes/asset.routes"));
app.use("/api/issues", require("./routes/issue.routes"));
app.use("/api/maintenance", require("./routes/maintenance.routes"));
app.use("/api/dashboard", require("./routes/dashboard.routes"));

module.exports = app;