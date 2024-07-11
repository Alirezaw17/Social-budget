"use strict";

const PORT = 3001;

import express from "express";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

import session from "express-session";
import passport from "./passport/passport.mjs";

app.use(
  session({
    secret: "this is a secret to everybody",
    resave: false,
    saveUninitialized: false,
  })
);

app.use(passport.initialize());
app.use(passport.session());

app.use(passport.authenticate("session"));

import routes from "./routes.mjs";
app.use("/api", routes);

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}/`);
});
