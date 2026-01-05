import React from "react";
import { FaCalendarAlt } from "react-icons/fa";

const UpdateItem = ({ item, index, expandedIndex, toggleExpand, deleteNotice }) => {
  const isExpanded = index === expandedIndex;

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this update?")) {
      deleteNotice(item._id, "update");
    }
  };

  const expiryDate = item.expiry
    ? new Date(item.expiry).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "N/A";

  return (
    <div
      className={`notice-item ${isExpanded ? "expanded" : ""}`}
      onClick={() => toggleExpand(index)}
    >
      <div className="notice-icon">
        <FaCalendarAlt size={28} />
      </div>

      <h2>{item.title || "Untitled"}</h2>
      <p>{isExpanded ? item.content : `${item.content?.substring(0, 80) || ""}...`}</p>

      <p style={{ fontSize: "14px", color: "#777", marginTop: "8px" }}>
        Expiry: <strong>{expiryDate}</strong>
      </p>

      <div className="button-group">
        <button className="view-btn">
          {isExpanded ? "Collapse" : "View More"}
        </button>
 
      </div>
    </div>
  );
};

export default UpdateItem;
