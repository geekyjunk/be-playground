const express = require("express");
const status=require('express-status-monitor')

/** Experiments Imports */
const streams = require("./experiments/streams");

/** Apps Imports */
const support = require("./apps/support-desk");

const app = express();

/** Middlewares */
app.use(status())

/** Experiments routes */
app.use("/streams", streams);

/** Apps routes */
app.use("/support", support);


module.exports = app;
