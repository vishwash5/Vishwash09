import React, { useState, useEffect } from "react";
import "./App.css";
// import "./media.css";

const Admin = () => {
  const [messages, setMessages] = useState([]);

  // Load messages from localStorage when page opens
  useEffect(() => {
    const savedMessages =
      JSON.parse(localStorage.getItem("adminMessages")) || [];
    setMessages(savedMessages);
  }, []);

  // Function to delete a specific message
  const deleteMessage = (id) => {
    const updatedMessages = messages.filter((msg) => msg.id !== id);
    setMessages(updatedMessages);
    localStorage.setItem("adminMessages", JSON.stringify(updatedMessages));
  };

  // Function to clear all messages
  const clearAll = () => {
    if (window.confirm("Are you sure you want to delete ALL messages?")) {
      setMessages([]);
      localStorage.removeItem("adminMessages");
    }
  };

  return (
    <div className="admin-container">
      <h1 className="admin-heading">Admin Dashboard</h1>

      <div className="admin-header">
        <h2>Contact Inquiries ({messages.length})</h2>
        {messages.length > 0 && (
          <button className="btn-clear" onClick={clearAll}>
            Clear All
          </button>
        )}
      </div>

      <div className="admin-grid">
        {messages.length === 0 ? (
          <div className="admin-empty">
            <h3>No messages yet!</h3>
          </div>
        ) : (
          messages.map((msg) => (
            <div className="msg-card" key={msg.id}>
              <button
                className="btn-delete"
                onClick={() => deleteMessage(msg.id)}
                title="Delete Message"
              >
                <i className="fa-solid fa-trash"></i>
              </button>

              <h3>{msg.name}</h3>
              <p>
                <strong>Email:</strong> {msg.email}
              </p>
              <p>
                <strong>Mobile:</strong> {msg.mobile}
              </p>
              <p>
                <strong>Subject:</strong> {msg.subject}
              </p>
              <p>
                <strong>Date:</strong> {msg.date}
              </p>

              <div className="msg-text-box">
                <strong>Message:</strong> <br />
                {msg.message}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Admin;
