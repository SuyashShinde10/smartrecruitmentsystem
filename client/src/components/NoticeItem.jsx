import React from "react";
import { Trash, Building } from "lucide-react";

const NoticeItem = ({ item, index, expandedIndex, toggleExpand, deleteNotice }) => {
  const isExpanded = expandedIndex === index;

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this notice?")) {
      deleteNotice(item._id, "notice");
    }
  };

  const getPostedDate = () => {
    return item.date
      ? new Date(item.date).toLocaleDateString('en-US')
      : new Date(item.createdAt || item.id).toLocaleDateString('en-US');
  };

  const getExpiryDate = () => {
    return item.expiry
      ? new Date(item.expiry).toLocaleDateString()
      : "N/A";
  };

  return (
    <div className={`notice-item ${isExpanded ? "expanded" : ""}`}>
      <div className="notice-content">
        <Building size={20} className="notice-icon" />
        <h3>{item.title || "Untitled"}</h3>
        {item.company && <p><strong>Company:</strong> {item.company}</p>}
        <p><strong>Posted On:</strong> {getPostedDate()}</p>
       
        <p>
          {isExpanded
            ? item.content
            : `${item.content?.substring(0, 80) || ""}...`}
        </p>
      </div>
      <div className="button-group">
        <button className="view-btn" onClick={() => toggleExpand(index)}>
          {isExpanded ? "Collapse" : "View"}
        </button>
    
      </div>
    </div>
  );
};

export default NoticeItem;