import React, { useState } from "react";
import { useQuery } from "react-query";
import axios from "axios";

export default function Home() {
  const [toDoList, setToDoList] = useState([]);
  const [newItem, setNewItem] = useState("");

  const { refetch } = useQuery(
    "todos",
    () => axios.get("/api/todolist").then(res => res.data),
    { enabled: false, onSuccess: data => setToDoList(data) }
  );

  const addItem = async () => {
  if (!newItem.trim()) return;
  const id = toDoList.length + 1;
  const newTodo = { todoNumber: id, todoText: newItem };
  setToDoList([...toDoList, newTodo]);
  setNewItem("");
  try {
    await axios.post(`/api/todolist?todoNumber=${id}&todoText=${encodeURIComponent(newItem)}`);
    console.log("Item ajouté en base :", newItem);
  } catch (err) {
    console.error("Erreur lors de l'ajout dans la base :", err);
  }
};


  const saveList = async () => {
    await axios.delete("/api/todolist");
    for (let item of toDoList) {
      await axios.post(`/api/todolist?todoNumber=${item.todoNumber}&todoText=${item.todoText}`);
    }
  };

  const deleteItem = async (id, text) => {
    await axios.delete(`/api/todolist?todoNumber=${id}&todoText=${text}`);
    setToDoList(toDoList.filter(item => item.todoNumber !== id));
  };

  return (
    <div>
      <h1>ToDo App</h1>
      <input value={newItem} onChange={e => setNewItem(e.target.value)} />
      <button onClick={addItem}>Ajouter</button>
      <button onClick={saveList}>Save ToDo List</button>
      <button onClick={() => refetch()}>Retrieve ToDo List</button>
      <ul>
        {toDoList.map(item => (
          <li key={item.todoNumber}>
            {item.todoText}
            <button onClick={() => deleteItem(item.todoNumber, item.todoText)}>Supprimer</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
