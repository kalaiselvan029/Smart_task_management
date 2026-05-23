import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import TaskCard from "../components/TaskCard";
import Notification from "../components/Notification";

import {
  getTasks,
  addTask,
  updateTask,
  deleteTask,
} from "../services/api";

export default function Tasks() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [type, setType] = useState("success");

  // SAFE USER GET
  const getUser = () => {
    try {
      return JSON.parse(localStorage.getItem("user") || "{}");
    } catch (err) {
      return {};
    }
  };

  // AUTH CHECK
  useEffect(() => {
    const user = getUser();

    if (!user?.token) {
      navigate("/login");
      return;
    }

    loadTasks();
  }, [navigate]);

  // LOAD TASKS
  const loadTasks = async () => {
    try {
      const user = getUser();

      if (!user?.user?.id) {
        console.log("User ID missing");
        return;
      }

      const res = await getTasks(user.user.id);
      setTasks(res.data);
    } catch (err) {
      console.log("LOAD ERROR:", err.response?.data || err);
    }
  };

  // CREATE TASK (FIXED)
  const createTask = async () => {
    const user = getUser();

    console.log("USER:", user);

    if (!title.trim()) {
      setType("error");
      setMessage("Task title is required");
      return;
    }

    if (!user?.user?.id) {
      setType("error");
      setMessage("User not found (login again)");
      return;
    }

    const payload = {
      userId: user.user.id,
      title: title.trim(),
      status: "pending",
    };

    console.log("SENDING PAYLOAD:", payload);

    try {
      const res = await addTask(payload);

      console.log("SUCCESS:", res.data);

      setTitle("");
      setType("success");
      setMessage("Task Added Successfully");

      loadTasks();
    } catch (err) {
      console.log("ADD ERROR:", err.response?.data || err);
      setType("error");
      setMessage(
        err.response?.data?.message || "Failed to add task"
      );
    }
  };

  // UPDATE TASK
  const handleUpdate = async (id, status) => {
    try {
      const newStatus =
        status === "pending" ? "completed" : "pending";

      await updateTask(id, { status: newStatus });

      setType("success");
      setMessage("Task Updated");

      loadTasks();
    } catch (err) {
      console.log("UPDATE ERROR:", err.response?.data || err);
    }
  };

  // DELETE TASK
  const handleDelete = async (id) => {
    try {
      await deleteTask(id);

      setType("success");
      setMessage("Task Deleted");

      loadTasks();
    } catch (err) {
      console.log("DELETE ERROR:", err.response?.data || err);
    }
  };

  return (
    <div className="main-layout">
      <Sidebar />

      <div className="tasks-page">
        <Notification message={message} type={type} />

        <h1>📌 Task Manager</h1>

        <div className="task-input-section">
          <input
            type="text"
            placeholder="Enter task title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <button onClick={createTask}>Add Task</button>
        </div>

        <div className="task-list">
          {tasks.length > 0 ? (
            tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onDelete={handleDelete}
                onUpdate={handleUpdate}
              />
            ))
          ) : (
            <p>No Tasks Found</p>
          )}
        </div>
      </div>
    </div>
  );
}