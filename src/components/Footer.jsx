import style from "./Footer.module.css";
export default function Footer({ todoCompletedCount, todoCount }) {
  return (
    <footer className={style.footer}>
      Completed {todoCompletedCount} out of {todoCount} tasks
    </footer>
  );
}
