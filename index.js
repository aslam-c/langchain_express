"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
var app = (0, express_1.default)();
app.use(express_1.default.json());
app.get("/", function (req, res) {
    res.json({ message: "Hello from Express + TypeScript 🚀" });
});
app.get("/users/:id", function (req, res) {
    var id = req.params.id;
    res.json({ userId: id });
});
// Global error handler
app.use(function (err, req, res, next) {
    console.error(err.stack);
    res.status(500).json({ error: "Something went wrong" });
});
exports.default = app;
