const express = require("express");
const app = express();
const path = require("path");
const MongoClient = require("mongodb").MongoClient;

const PORT = 3030;
app.use(express.urlencoded({ extended: true }));

const MONGO_URL = "mongodb://pranjal:pranjal@localhost:27017";
const client = new MongoClient(MONGO_URL);

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/getUsers", async (req, res) => {
  await client.connect(URL);
  console.log("connected successfully to the server");

  const db = client.db("sample-db");
  const data = await db.collection("users").find({}).toArray();
  client.close();
  res.send(data);
});

app.post("/addUser", async (req, res) => {
  const userObj = req.body;
  await client.connect(URL);
  console.log("connected successfully to the server");

  const db = client.db("sample-db");
  const data = await db.collection("users").insertOne(userObj);
  console.log("data inserted");
  client.close();
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
