import { useState } from "react";
import Form from "./Form";
import TodoList from "./TodoList";
import Footer from "./Footer";
import style from "./todo.module.css";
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
        <p className={style.emptyTaskList}>No tasks available</p>
      )}
      <Footer todoCompletedCount={todoCompletedCount} todoCount={todoCount} />
    </>
  );
}
