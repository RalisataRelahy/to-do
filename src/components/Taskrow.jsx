import styles from "./home.module.css";
export default function TaskRow({ task, onToggle, onDelete }) {
  return (
    <tr key={task.id} className={styles.tr}>
      <td className={styles.td}>{task.id}</td>
      <td className={styles.td}>{task.name}</td>
      <td className={styles.td}>{task.completed ? "✔Fais!" : "❌Pas encore!"}</td>
      <td className={styles.td}>
        <button
          onClick={() => onToggle(task.id)}
          className={task.completed ? styles.estFait : styles.button}
          disabled={task.completed}
        >
          {task.completed ? "Terminé" : "Marquer fait"}
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className={styles.buttonDelete}
        >
          Supprimer
        </button>
      </td>
    </tr>
  );
}

