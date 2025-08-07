import axios from "axios";

export default async function handler(req, res) {
  if (req.method === "GET") {
    const options = { headers: { Accept: "text/plain", "User-Agent": "MyApp" } };
    const response = await axios.get("https://icanhazdadjoke.com/", options);
    res.status(200).send(response.data);
  }
}
