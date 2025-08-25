import Header from "./components/Header";
import TodoList from "./components/TodoList";
import AddTask from "./components/AddTask";
import Footer from "./components/Footer";
import { useEffect, useState } from "react";

function App() {
  // Initialize tasks from localStorage
  let initTask;
  if (localStorage.getItem("tasks") === null) {
    initTask = [];
  } else {
    initTask = JSON.parse(localStorage.getItem("tasks"));
  }

  const [tasks, setTasks] = useState(initTask);

  // Save to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Delete task
  const deleteTask = (task) => {
    setTasks(tasks.filter((element) => element !== task));
  };

  // Add task
  const addTask = (title, desc, time, date) => {
    let sno;
    if (tasks.length === 0) {
      sno = 0;
    } else {
      sno = tasks[tasks.length - 1].sno + 1;
    }

    const task = {
      sno: sno,
      title: title,
      description: desc,
      time: time,
      date: date
    };

    setTasks([...tasks, task]);
  };

  return (
    <>
      <Header />
      <AddTask addTask={addTask} />
      <TodoList tasks={tasks} deleteTask={deleteTask} />
      <Footer />
    </>
  );
}

export default App;
