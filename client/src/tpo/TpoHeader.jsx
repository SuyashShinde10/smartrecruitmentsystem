import React, { useState } from "react";

const TpoHeader = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div style={styles.headerContainer}>
      {/* Header Section */}
      <div style={styles.header}>
        <h2 style={styles.headerTitle}>TPO Dashboard</h2>
        <div style={styles.adminInfo} onClick={() => setIsModalOpen(true)}>
          <span style={{ cursor: "pointer" }}>Admin</span>
          <i className="fa fa-user-circle" style={styles.adminIcon}></i>
        </div>
      </div>

      {/* Admin Details Modal */}
      {isModalOpen && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h3 style={styles.sectionTitle}>Admin Details</h3>
            <ul style={styles.modalList}>
              <li><strong>Name:</strong> Pratik Kamble | <strong>Email:</strong> ptpo@gmail.com</li>
              <li><strong>Name:</strong> Kishor Bhosale | <strong>Email:</strong> ktpo@gamil.com</li>
            </ul>
            <button
              onClick={() => setIsModalOpen(false)}
              style={{
                ...styles.closeButton,
                backgroundColor: isHovered ? styles.closeButtonHover.backgroundColor : styles.closeButton.backgroundColor,
              }}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// Styles
const styles = {
  headerContainer: {
    padding: "20px",
    backgroundColor: "#f8f9fa",
  },
  header: {
    backgroundColor: "white",
    padding: "15px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
  },
  headerTitle: {
    fontSize: "22px",
    fontWeight: "bold",
    color: "#192A56",
  },
  adminInfo: {
    display: "flex",
    alignItems: "center",
  },
  adminIcon: {
    fontSize: "24px",
    marginLeft: "10px",
    color: "#192A56",
  },
  sectionTitle: {
    fontSize: "18px",
    fontWeight: "bold",
    marginTop: "20px",
    color: "#192A56",
  },
  modalOverlay: {
    position: "fixed",
    top: "0",
    left: "0",
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: "1000",
  },
  modal: {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
    textAlign: "center",
    zIndex: "1001",
  },
  closeButton: {
    marginTop: "15px",
    padding: "8px 12px",
    backgroundColor: "#192A56",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
 
  modalList: {
    listStyleType: "disc",
    paddingLeft: "20px",
    textAlign: "left",
    fontSize: "16px",
    lineHeight: "1.6",
  },
 
  closeButtonHover: {
    backgroundColor: "#0d1b3e",
  },
};

export default TpoHeader;
