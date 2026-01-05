import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Sidebar from './Sidebar';
import TpoHeader from './TpoHeader';

const CreateTask = () => {
  const [task, setTask] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const { data } = await axios.get('/api/tasks');
      setTasks(data.tasks);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const selectedDate = new Date(dueDate);
    selectedDate.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      toast.error('Due date cannot be in the past.');
      return;
    }

    setShowPreview(true);
  };

  const confirmCreateTask = async () => {
    setShowPreview(false);
    setLoading(true);

    try {
      await axios.post('/api/tasks', { task, description, dueDate });
      toast.success('Task created successfully!');
      setTask('');
      setDescription('');
      setDueDate('');
      fetchTasks();
    } catch (error) {
      console.error('Error creating task:', error);
      toast.error('Failed to create task. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/tasks/${id}`);
      toast.success('Task deleted!');
      setTasks(tasks.filter((t) => t._id !== id));
    } catch (error) {
      console.error('Delete error:', error);
      toast.error('Failed to delete task.');
    }
  };

  return (
    <div style={{ ...styles.dashboardContainer, flexDirection: sidebarOpen ? 'row' : 'column' }}>
      <Sidebar isOpen={sidebarOpen} />
      <div style={{ ...styles.mainContent, marginLeft: sidebarOpen ? 260 : 0 }}>
        <TpoHeader
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          sidebarOpen={sidebarOpen}
        />
        <ToastContainer position="top-right" autoClose={3000} />

        <div style={styles.contentWrapper}>
          <h3 style={styles.title}>Create Task</h3>

          <form onSubmit={handleSubmit} style={styles.form}>
            <div className="form-group mb-3">
              <label className="form-label" style={styles.label}>Task</label>
              <input
                type="text"
                className="form-control"
                value={task}
                onChange={(e) => setTask(e.target.value)}
                required
                style={styles.input}
                placeholder="Enter task title"
              />
            </div>

            <div className="form-group mb-3">
              <label className="form-label" style={styles.label}>Description</label>
              <textarea
                className="form-control"
                rows="4"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                style={{ ...styles.input, height: '100px', resize: 'none' }}
                placeholder="Describe the task details"
              ></textarea>
            </div>

            <div className="form-group mb-4">
              <label className="form-label" style={styles.label}>Due Date</label>
              <input
                type="date"
                className="form-control"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                required
                style={styles.input}
              />
            </div>

            <div style={{ textAlign: 'right' }}>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
                style={styles.submitBtn}
              >
                {loading ? 'Sending...' : 'Send Task'}
              </button>
            </div>
          </form>
        </div>

        {/* Task List */}
        <div style={{ ...styles.contentWrapper, marginTop: '40px' }}>
          <h3 style={styles.title}>All Tasks</h3>
          {tasks.length === 0 ? (
            <p style={{ color: '#666', fontStyle: 'italic' }}>No tasks available.</p>
          ) : (
            
            tasks.map((t) => (
              <div
                key={t._id}
                style={styles.taskCard}
                className="task-card"
                tabIndex={0}
              >
                <div>
                  <strong style={{ fontSize: '1.1rem', color: '#2c3e50' }}>{t.task}</strong>
                  <p style={{ margin: '6px 0', color: '#555' }}>{t.description}</p>
                  <span style={{ color: '#888', fontSize: '0.9rem' }}>
                    Due: {new Date(t.dueDate).toLocaleDateString()}
                  </span>
                </div>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(t._id)}
                  style={styles.deleteBtn}
                  title="Delete Task"
                >
                  &#10005;
                </button>
              </div>
            ))
          )}
        </div>

        {/* Preview Modal */}
        {showPreview && (
          <div style={styles.modal} role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <div style={styles.modalContent} className="modal-content">
              <h4 id="modal-title" style={{ marginBottom: '20px' }}>Preview Task</h4>
              <p><strong>Task:</strong> {task}</p>
              <p><strong>Description:</strong> {description}</p>
              <p><strong>Due Date:</strong> {new Date(dueDate).toLocaleDateString()}</p>
              <div style={{ marginTop: '25px' }}>
                <button
                  className="btn btn-success me-3"
                  onClick={confirmCreateTask}
                  style={styles.confirmBtn}
                >
                  Confirm & Create
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowPreview(false)}
                  style={styles.cancelBtn}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Responsive style: Hamburger toggle */}
        {!sidebarOpen && (
          <button
            aria-label="Open sidebar"
            onClick={() => setSidebarOpen(true)}
            style={styles.hamburgerBtn}
          >
            &#9776;
          </button>
        )}
      </div>

      {/* Inline CSS for animations */}
      <style>
        {`
          /* Input & textarea focus */
          input:focus, textarea:focus {
            border-color: #2980b9;
            box-shadow: 0 0 8px rgba(41, 128, 185, 0.4);
            outline: none;
            transition: border-color 0.3s ease, box-shadow 0.3s ease;
          }

          /* Button hover */
          .btn-primary:hover {
            background-color: #1f6391;
            border-color: #1f6391;
            box-shadow: 0 6px 18px rgba(31, 99, 145, 0.6);
            transition: background-color 0.3s ease, box-shadow 0.3s ease;
          }

          .btn-danger:hover {
            background-color: #c0392b;
            border-color: #c0392b;
            box-shadow: 0 4px 14px rgba(192, 57, 43, 0.5);
            transition: background-color 0.3s ease, box-shadow 0.3s ease;
          }

          .btn-success:hover {
            background-color: #1e8449;
            border-color: #1e8449;
            box-shadow: 0 6px 16px rgba(30, 132, 73, 0.6);
            transition: background-color 0.3s ease, box-shadow 0.3s ease;
          }

          /* Task card hover animation */
          .task-card:hover, .task-card:focus {
            transform: scale(1.03);
            box-shadow: 0 10px 30px rgba(41, 128, 185, 0.2);
            transition: transform 0.3s ease, box-shadow 0.3s ease;
            outline: none;
          }

          /* Modal fade-in + slide-up */
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(40px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .modal-content {
            animation: fadeInUp 0.35s ease forwards;
          }

          /* Responsive tweaks */
          @media (max-width: 900px) {
            div[style*="margin-left: 260px"] {
              margin-left: 0 !important;
              padding: 20px 15px !important;
            }

            .content-wrapper {
              padding: 20px 15px !important;
              width: 100% !important;
            }
          }
        `}
      </style>
    </div>
  );
};

const styles = {
  dashboardContainer: {
    display: 'flex',
    backgroundColor: '#ecf0f3',
    minHeight: '100vh',
    transition: 'all 0.3s ease',
  },
  mainContent: {
    padding: '30px 40px',
    width: '100%',
    minHeight: '100vh',
    backgroundColor: '#fefefe',
    color: '#34495e',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    transition: 'margin-left 0.3s ease',
    position: 'relative',
  },
  contentWrapper: {
    maxWidth: '850px',
    margin: '0 auto',
    backgroundColor: 'white',
    padding: '30px 35px',
    borderRadius: '12px',
    boxShadow: '0 8px 20px rgba(0,0,0,0.07)',
    transition: 'box-shadow 0.3s ease',
  },
  title: {
    color: '#2c3e50',
    fontWeight: '700',
    marginBottom: '20px',
    textAlign: 'center',
    fontSize: '2rem',
  },
  label: {
    fontWeight: '600',
    color: '#34495e',
  },
  input: {
    borderRadius: '6px',
    border: '1.5px solid #ccc',
    padding: '10px 14px',
    fontSize: '1rem',
    transition: 'all 0.3s ease',
  },
  submitBtn: {
    borderRadius: '8px',
    padding: '12px 25px',
    fontSize: '1.1rem',
    fontWeight: '600',
    cursor: 'pointer',
  },
  taskCard: {
    backgroundColor: '#fff',
    padding: '20px 25px',
    borderRadius: '12px',
    marginBottom: '18px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
    cursor: 'default',
  },
  deleteBtn: {
    borderRadius: '50%',
    width: '34px',
    height: '34px',
    fontSize: '1.2rem',
    lineHeight: '34px',
    textAlign: 'center',
    padding: 0,
    fontWeight: 'bold',
  },
  modal: {
    position: 'fixed',
    zIndex: 1050,
    left: 0,
    top: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: 'rgba(0,0,0,0.45)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '15px',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: '12px',
    padding: '25px 35px',
    maxWidth: '500px',
    width: '100%',
    boxShadow: '0 14px 45px rgba(0,0,0,0.15)',
  },
  confirmBtn: {
    borderRadius: '8px',
    padding: '10px 24px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  cancelBtn: {
    borderRadius: '8px',
    padding: '10px 22px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  hamburgerBtn: {
    position: 'fixed',
    top: '15px',
    left: '15px',
    backgroundColor: '#2980b9',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    padding: '10px 15px',
    fontSize: '1.8rem',
    cursor: 'pointer',
    zIndex: 1100,
    boxShadow: '0 6px 15px rgba(41, 128, 185, 0.5)',
  },
};

export default CreateTask;
