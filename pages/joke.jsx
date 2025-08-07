import React, { useState } from "react";
import axios from "axios";

export default function Joke() {
  const [joke, setJoke] = useState("");

  const getJoke = async () => {
    try {
      const res = await axios.get("/api/joke");
      setJoke(res.data);
    } catch (err) {
      console.error("Erreur lors de la récupération de la blague :", err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Blague du jour 😂</h1>
      <button onClick={getJoke}>Obtenir une blague</button>
      {joke && (
        <p style={{ marginTop: "20px", fontStyle: "italic" }}>{joke}</p>
      )}
    </div>
  );
}
