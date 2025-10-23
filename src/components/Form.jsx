import { useState } from "react";
import styles from "./form.module.css";

export default function Form({ todoList, setTodoList }) {
  const [todo, setTodo] = useState({ name: "", isDone: false });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (todo.name === "") {
      return alert("Todo item cannot be empty");
    }
    setTodoList([...todoList, todo]);
    setTodo({ name: "", isDone: false });
  };
  return (
    <form onSubmit={handleSubmit} className={styles.todoForm}>
      <input
        type="text"
        value={todo.name}
        onChange={(e) => setTodo({ ...todo, name: e.target.value })}
        className={styles.inputField}
        placeholder="Enter todo item..."
      />
      <button type="submit" className={styles.button}>
        Add Todo
      </button>
    </form>
  );
}
