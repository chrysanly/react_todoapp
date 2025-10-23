import TodoItem from "./TodoItem";
import style from "./todolist.module.css";

export default function TodoList({ todoList, setTodoList }) {
  const sortedTodoList = [...todoList].sort((a, b) => {
    return a.isDone ? 1 : -1;
  });
  return (
    <div className={style.todoList}>
      {sortedTodoList.map((item, index) => (
        <TodoItem
          key={index}
          item={item}
          className={style.todoListItem}
          todoList={todoList}
          setTodoList={setTodoList}
        />
      ))}
    </div>
  );
}
