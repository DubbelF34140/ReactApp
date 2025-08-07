import { MongoClient } from "mongodb";

const uri = "mongodb://127.0.0.1:27017";
const client = new MongoClient(uri);
const dbName = "mydb";

export default async function handler(req, res) {
  await client.connect();
  const db = client.db(dbName);
  const collection = db.collection("todo");

  if (req.method === "GET") {
    const todos = await collection.find().sort({ todoNumber: 1 }).toArray();
    res.status(200).json(todos);
  }

  if (req.method === "POST") {
    const { todoNumber, todoText } = req.query;
    await collection.insertOne({ todoNumber: Number(todoNumber), todoText });
    res.status(201).json({ message: "Todo ajouté" });
  }

  if (req.method === "DELETE") {
    if (req.query.todoNumber && req.query.todoText) {
      await collection.findOneAndDelete({
        todoNumber: Number(req.query.todoNumber),
        todoText: req.query.todoText,
      });
      res.status(200).json({ message: "Todo supprimé" });
    } else {
      await collection.deleteMany({});
      res.status(200).json({ message: "Liste vidée" });
    }
  }
}
