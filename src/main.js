const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const port = 3000;
const db = require("./queries");

app.use(bodyParser.json());
app.use(
  bodyParser.urlencoded({
    extended: true,
  })
);

app.listen(port, () => {
  console.log("Server is running on " + port);
});

app.post("/product", db.createProduct);
app.get("/product", db.getProduct);
app.post("/invoice", db.createInvoice);
app.post("/product-sold", db.createProductsSold);
app.get("/invoice", db.getInvoice);
app.get("/graph", db.getGraph);