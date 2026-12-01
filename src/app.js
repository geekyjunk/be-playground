const express = require("express");
const status=require('express-status-monitor')
const streams = require("./streams");

const app = express();
app.use(status())
app.use("/streams", streams);

module.exports = app;
