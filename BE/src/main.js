const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const port = 3000;
const db = require("./queries");

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "http://localhost:5173", methods: ["GET", "POST"] },
});
io.on("connection", (socket) => {
  console.log("socket connected:", socket.id);
  socket.on("disconnect", () => console.log("socket disconnected:", socket.id));
});
app.set("io", io);

app.use(bodyParser.json());
app.use(
  bodyParser.urlencoded({
    extended: true,
  })
);

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

server.listen(port, () => {
  console.log("Server is running on " + port);
});

app.post("/product", db.createProduct);
app.get("/product", db.getProduct);
app.post("/invoice", db.createInvoice);
app.post("/product-sold", db.createProductsSold);
app.get("/invoice", db.getInvoice);
app.get("/graph", db.getGraph);
