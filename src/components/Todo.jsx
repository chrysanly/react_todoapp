import { useState } from "react";
import Form from "./Form";
import TodoList from "./TodoList";
import Footer from "./Footer";

export default function Todo() {
  const [todoList, setTodoList] = useState([]);

  const todoCount = todoList.length;
  const todoCompletedCount = todoList.filter((item) => item.isDone).length;
  return (
    <>
      <Form todoList={todoList} setTodoList={setTodoList} />

      {todoCount > 0 ? (
        <TodoList todoList={todoList} setTodoList={setTodoList} />
      ) : (
        <p
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "2rem",
            margin: "1rem auto",
            backgroundColor: "#f0f0f0",
            width: "50%",
            borderRadius: "8px",
            fontSize: "1.2rem",
            color: "#888",
          }}
        >
          No tasks available
        </p>
      )}
      <Footer todoCompletedCount={todoCompletedCount} todoCount={todoCount} />
    </>
  );
}
