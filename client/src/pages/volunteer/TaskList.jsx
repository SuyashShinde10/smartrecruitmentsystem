import React, { useEffect, useState } from "react";
import VolunteerHeader from "./VolunteerHeader";
import Footer from "./Footer";
import axios from "axios";

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [successMessage, setSuccessMessage] = useState(""); // NEW: success message

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await axios.get("/api/tasks");
        setTasks(res.data.tasks);
      } catch (err) {
        console.error("Error fetching tasks:", err);
      }
    };
    fetchTasks();
  }, []);

  const handleComplete = async (taskId) => {
    try {
      await axios.put(`/api/tasks/${taskId}`, { status: "Completed" });

      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task._id === taskId ? { ...task, status: "Completed" } : task
        )
      );

      setEditingTaskId(null);

      setSuccessMessage("Task marked as Completed!"); // Set success message
      setTimeout(() => setSuccessMessage(""), 3000);   // Auto hide after 3s
    } catch (err) {
      console.error("Error completing task:", err);
    }
  };

  const filteredTasks = tasks.filter((task) =>
    task.task.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <VolunteerHeader title= "TaskList"/>

      {/* Full-width Banner */}
      <div className="container-fluid">
        <div
          className="text-center p-5 text-white rounded my-4"
          style={{
            background: "linear-gradient(to right, rgb(18, 59, 148), #1e3a8a)",
          }}
        >
          <h2 className="display-5 fw-bold">My Tasks</h2>
        </div>
      </div>

      {/* Centered task list */}
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-10">
            <h2 className="text-center mb-4">Task List</h2>

            {/* SUCCESS ALERT */}
            {successMessage && (
              <div className="alert alert-success alert-dismissible fade show" role="alert">
                {successMessage}
                <button type="button" className="btn-close" onClick={() => setSuccessMessage("")}></button>
              </div>
            )}

            <input
              type="text"
              placeholder="Search tasks..."
              className="form-control mb-4"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <div className="table-responsive shadow rounded">
              <table className="table table-striped table-hover">
                <thead className="table-primary">
                  <tr>
                    <th>Task Name</th>
                    <th>Due Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTasks.map((task) => (
                    <tr key={task._id}>
                      <td>{task.task}</td>
                      <td>{new Date(task.dueDate).toLocaleDateString()}</td>
                      <td>
                        <span
                          className={`badge ${
                            task.status === "Completed"
                              ? "bg-success"
                              : task.status === "Pending"
                              ? "bg-warning text-dark"
                              : "bg-info"
                          }`}
                        >
                          {task.status}
                        </span>
                      </td>
                      <td>
                        {editingTaskId === task._id ? (
                          <>
                            <button
                              className="btn btn-sm btn-success me-2"
                              onClick={() => handleComplete(task._id)}
                              disabled={task.status === "Completed"}
                            >
                              Complete
                            </button>
                            <button
                              className="btn btn-sm btn-secondary"
                              onClick={() => setEditingTaskId(null)}
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <button
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => setEditingTaskId(task._id)}
                          >
                            Edit
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredTasks.length === 0 && (
                <p className="text-center text-muted py-3">No tasks found</p>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default TaskList;
