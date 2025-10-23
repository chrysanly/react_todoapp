import styles from "./todoItem.module.css";

export default function TodoItem({ item, todoList, setTodoList }) {
  const handleDelete = (item) => {
    setTodoList(todoList.filter((todo) => todo !== item));
  };

  const handleIsComplete = (item) => () => {
    const updatedList = todoList.map((todo) => {
      if (todo === item) {
        return { ...todo, isDone: !todo.isDone };
      }
      return todo;
    });
    setTodoList(updatedList);
  };
  return (
    <div className={styles.todoListItem} onClick={handleIsComplete(item)}>
      <div className={item.isDone ? styles.completed : styles.pending}>
        {item.name}
      </div>
      {item.isDone ? (
        <span className={styles.statusCompleted}>Done</span>
      ) : (
        <button
          onClick={() => handleDelete(item)}
          className={styles.deleteButton}
        >
          X
        </button>
      )}
    </div>
  );
}
