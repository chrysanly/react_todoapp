export default function Footer({ todoCompletedCount, todoCount }) {
  return (
    <footer
      style={{
        // display: "flex",
        // justifyContent: "center",
        // alignItems: "center",
        padding: "2rem",
        textAlign: "center",
        margin: "1rem auto",
        width: "100%",
        borderRadius: "8px",
        fontSize: "1.2rem",
        color: "#888",
        position: "fixed",
      }}
    >
      Completed {todoCompletedCount} out of {todoCount} tasks
    </footer>
  );
}
