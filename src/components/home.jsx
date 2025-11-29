import { useState, useCallback } from "react";
import styles from "./home.module.css";
import TaskRow from "./Taskrow";
import { useLocalStorage } from "./useLocalStorage";
export default function Home() {
  const [tasks, setTasks] = useLocalStorage("tasks", []);
  const [taskName, setTaskName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!taskName.trim()) {
      setError("Veuillez saisir un nom de tâche");
      return;
    }

    const newTask = {
      id: Date.now() + Math.random(),
      name: taskName.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    };

    setTasks(prev => [...prev, newTask]);
    setTaskName("");
    setError("");
  };

  const setFaits = useCallback((id) => {
    setTasks(prevTasks => prevTasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  }, []);

  const deleteTasks = useCallback((id) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  }, []);

  return (
    <div className="homecontainer">
      <h1 className={styles.h1}>Gestionnaire de Tâches</h1>
      
      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          type="text"
          placeholder="Nom de la tâche"
          value={taskName}
          onChange={(e) => {
            setTaskName(e.target.value);
            setError("");
          }}
          className={error ? styles.inputError : styles.input}
        />
        <button type="submit" className={styles.button}>
          Ajouter
        </button>
        {error && <p className={styles.error}>{error}</p>}
      </form>

      {tasks.length === 0 ? (
        <p className={styles.empty}>Aucune tâche pour le moment</p>
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.th}>ID</th>
              <th className={styles.th}>Tâche</th>
              <th className={styles.th}>Statut</th>
              <th className={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <TaskRow
                key={task.id}
                task={task}
                onToggle={setFaits}
                onDelete={deleteTasks}
              />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}