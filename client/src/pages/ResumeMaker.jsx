import React, { useState,useEffect} from "react";
import Layout from "../components/Layout/Layout";
import { FaTrash, FaDownload } from "react-icons/fa";
import { jsPDF } from "jspdf";

const ResumeBuilder = () => {
  // Get data from localStorage or use default values
  const getLocalStorageData = (key, defaultValue) => {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  };

  // State initialization with localStorage data
  const [personalInfo, setPersonalInfo] = useState(() =>
    getLocalStorageData("personalInfo", {
      fullName: "John Doe",
      email: "john@example.com",
      phone: "123-456-7890",
      location: "New York, USA",
      summary: "Passionate Software Engineer with expertise in React and Node.js.",
    })
  );

  const [education, setEducation] = useState(() =>
    getLocalStorageData("education", [
      { degree: "MCA", school: "XYZ University", location: "City", graduationDate: "2023", gpa: "3.8" },
    ])
  );

  const [projects, setProjects] = useState(() =>
    getLocalStorageData("projects", [
      { name: "Resume Builder", description: "A dynamic resume builder with React.js.", technologies: "React, Firebase", link: "https://github.com" },
    ])
  );

  const [skills, setSkills] = useState(() =>
    getLocalStorageData("skills", ["Java", "React", "MongoDB"])
  );

  const [interests, setInterests] = useState(() =>
    getLocalStorageData("interests", ["Reading", "Traveling"])
  );

  const [preview, setPreview] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState("template1");

  // Function to handle changes in the form fields
  const handleChange = (e, section, index = null) => {
    let updatedSection = [];
    if (index === null) {
      // Handle personal info updates
      const updatedPersonalInfo = { ...personalInfo, [e.target.name]: e.target.value };
      setPersonalInfo(updatedPersonalInfo);
      localStorage.setItem("personalInfo", JSON.stringify(updatedPersonalInfo));
    } else {
      // Handle updates for sections like education, projects, etc.
      updatedSection = [...section];
      updatedSection[index][e.target.name] = e.target.value;

      // Update section data and localStorage
      if (section === education) {
        setEducation(updatedSection);
        localStorage.setItem("education", JSON.stringify(updatedSection));
      } else if (section === projects) {
        setProjects(updatedSection);
        localStorage.setItem("projects", JSON.stringify(updatedSection));
      } else if (section === skills) {
        setSkills(updatedSection);
        localStorage.setItem("skills", JSON.stringify(updatedSection));
      } else if (section === interests) {
        setInterests(updatedSection);
        localStorage.setItem("interests", JSON.stringify(updatedSection));
      }
    }
  };

  // Function to add a new field (education, project, etc.)
  const addField = (section, setSection, newField, storageKey) => {
    const updatedSection = [...section, newField];
    setSection(updatedSection);
    localStorage.setItem(storageKey, JSON.stringify(updatedSection));
  };

  // Function to remove a field (education, project, etc.)
  const removeField = (section, setSection, index, storageKey) => {
    const updatedSection = section.filter((_, i) => i !== index);
    setSection(updatedSection);
    localStorage.setItem(storageKey, JSON.stringify(updatedSection));
  };

  // Download PDF function
  const downloadPDF = () => {
    const doc = new jsPDF();
  
    // Set up fonts and styles
    doc.setFont("helvetica");
    doc.setFontSize(12);
  
    // Background color for the title
    doc.setFillColor(255, 204, 0); // Yellow color for header background
    doc.rect(0, 0, doc.internal.pageSize.width, 30, "F"); // Draw a colored rectangle for the header background
    doc.setTextColor(0, 0, 0); // Set text color to black for the title
    doc.setFontSize(18);
    doc.text(`Resume - ${personalInfo.fullName}`, 20, 20);
  
    // Personal Info Section
    doc.setFontSize(14);
    doc.setTextColor(0, 51, 102); // Dark Blue color for section titles
    doc.text("Personal Information", 20, 40);
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0); // Black color for text
    doc.text(`Email: ${personalInfo.email}`, 20, 50);
    doc.text(`Phone: ${personalInfo.phone}`, 20, 60);
    doc.text(`Location: ${personalInfo.location}`, 20, 70);
    doc.text(`Summary: ${personalInfo.summary}`, 20, 80);
  
    // Add a line separator
    doc.setDrawColor(0, 0, 0); // Black color for the line
    doc.line(20, 90, doc.internal.pageSize.width - 20, 90);
  
    // Education Section with background color
    doc.setFillColor(0, 153, 76); // Green background for Education section
    doc.rect(0, 100, doc.internal.pageSize.width, 10, "F"); // Draw a colored rectangle for the background
    doc.setTextColor(255, 255, 255); // White text for the section title
    doc.setFontSize(14);
    doc.text("Education", 20, 105);
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0); // Reset text color to black for the details
    education.forEach((edu, i) => {
      doc.text(`${edu.degree} - ${edu.school} (${edu.graduationDate})`, 20, 115 + i * 10);
    });
  
    // Add a line separator for Education
    doc.setDrawColor(0, 0, 0);
    doc.line(20, 130 + education.length * 10, doc.internal.pageSize.width - 20, 130 + education.length * 10);
  
    // Projects Section with background color
    doc.setFillColor(0, 102, 204); // Blue background for Projects section
    doc.rect(0, 140 + education.length * 10, doc.internal.pageSize.width, 10, "F");
    doc.setTextColor(255, 255, 255); // White text for the section title
    doc.setFontSize(14);
    doc.text("Projects", 20, 145 + education.length * 10);
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0); // Reset text color to black for the details
    projects.forEach((proj, i) => {
      doc.text(`${proj.name} - ${proj.technologies}`, 20, 155 + i * 10 + education.length * 10);
    });
  
    // Add a line separator for Projects
    doc.setDrawColor(0, 0, 0);
    doc.line(20, 170 + projects.length * 10 + education.length * 10, doc.internal.pageSize.width - 20, 170 + projects.length * 10 + education.length * 10);
  
    // Skills Section with background color
    doc.setFillColor(255, 102, 102); // Red background for Skills section
    doc.rect(0, 180 + projects.length * 10 + education.length * 10, doc.internal.pageSize.width, 10, "F");
    doc.setTextColor(255, 255, 255); // White text for the section title
    doc.setFontSize(14);
    doc.text("Skills", 20, 185 + projects.length * 10 + education.length * 10);
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0); // Black text for the skills list
    doc.text("Skills: " + skills.join(", "), 20, 195 + projects.length * 10 + education.length * 10);
  
    // Interests Section with background color
    doc.setFillColor(255, 204, 204); // Light Red background for Interests section
    doc.rect(0, 210 + projects.length * 10 + education.length * 10, doc.internal.pageSize.width, 10, "F");
    doc.setTextColor(255, 255, 255); // White text for the section title
    doc.setFontSize(14);
    doc.text("Interests", 20, 215 + projects.length * 10 + education.length * 10);
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0); // Black text for the interests list
    doc.text("Interests: " + interests.join(", "), 20, 225 + projects.length * 10 + education.length * 10);
  
    // Save as PDF with the specified name
    doc.save("resume_template_with_layout.pdf");
  };
  
  

  // Set localStorage if it's not already set
  useEffect(() => {
    if (!localStorage.getItem("personalInfo")) {
      localStorage.setItem("personalInfo", JSON.stringify(personalInfo));
    }
    if (!localStorage.getItem("education")) {
      localStorage.setItem("education", JSON.stringify(education));
    }
    if (!localStorage.getItem("projects")) {
      localStorage.setItem("projects", JSON.stringify(projects));
    }
    if (!localStorage.getItem("skills")) {
      localStorage.setItem("skills", JSON.stringify(skills));
    }
    if (!localStorage.getItem("interests")) {
      localStorage.setItem("interests", JSON.stringify(interests));
    }
  }, [personalInfo, education, projects, skills, interests]);

  return (
    <Layout title="Resume Maker - Smart Campus Recruitment System">
     
      <div className="resume-banner">
    <h1>Build Your Professional Resume</h1>
    <p>Create a standout resume with ease</p>
</div>
<div className="resume-container">
        <h1>Resume Builder</h1>
        <button onClick={() => setPreview(!preview)} className="toggle-btn">
          {preview ? "Edit" : "Preview"}
        </button>
        <select onChange={(e) => setSelectedTemplate(e.target.value)} className="template-select">
          <option value="template1">Template 1</option>
          <option value="template2">Template 2</option>
          <option value="template3">Template 3</option>
          <option value="template4">Template 4</option>
        </select>
      
        <button onClick={downloadPDF} className="download-btn">
          <FaDownload /> Download PDF
        </button>

        {!preview ? (
          <div className="form-section">
           <h2>Personal Information</h2>
<div className="grid-container">
  <input
    type="text"
    name="fullName"
    value={personalInfo.fullName}
    placeholder="Full Name"
    onChange={(e) => handleChange(e, null)}
  />
  <input
    type="email"
    name="email"
    value={personalInfo.email}
    placeholder="Email"
    onChange={(e) => handleChange(e, null)}
  />
  <input
    type="text"
    name="phone"
    value={personalInfo.phone}
    placeholder="Phone"
    onChange={(e) => handleChange(e, null)}
  />
  <input
    type="text"
    name="location"
    value={personalInfo.location}
    placeholder="Location"
    onChange={(e) => handleChange(e, null)}
  />
  <textarea
    name="summary"
    value={personalInfo.summary}
    placeholder="Professional Summary"
    onChange={(e) => handleChange(e, null)}
  />
</div>

<h2>Education</h2>
{education.map((edu, i) => (
  <div key={i} className="section-item">
    <div className="grid-container">
      <input
        type="text"
        name="degree"
        value={edu.degree}
        placeholder="Degree"
        onChange={(e) => handleChange(e, education, i)}
      />
      <input
        type="text"
        name="school"
        value={edu.school}
        placeholder="School"
        onChange={(e) => handleChange(e, education, i)}
      />
      <input
        type="text"
        name="location"
        value={edu.location}
        placeholder="Location"
        onChange={(e) => handleChange(e, education, i)}
      />
      <input
        type="text"
        name="graduationDate"
        value={edu.graduationDate}
        placeholder="Graduation Date"
        onChange={(e) => handleChange(e, education, i)}
      />
      <input
        type="text"
        name="gpa"
        value={edu.gpa}
        placeholder="GPA (Optional)"
        onChange={(e) => handleChange(e, education, i)}
      />
      <FaTrash className="remove-icon" onClick={() => removeField(education, setEducation, i)} />
    </div>
  </div>
))}
<button onClick={() => addField(education, setEducation, { degree: "", school: "", location: "", graduationDate: "", gpa: "" })}>
  Add Education
</button>

<h2>Projects</h2>
{projects.map((proj, i) => (
  <div key={i} className="section-item">
    <div className="grid-container">
      <input
        type="text"
        name="name"
        value={proj.name}
        placeholder="Project Name"
        onChange={(e) => handleChange(e, projects, i)}
      />
      <textarea
        name="description"
        value={proj.description}
        placeholder="Describe your project..."
        onChange={(e) => handleChange(e, projects, i)}
      />
      <input
        type="text"
        name="technologies"
        value={proj.technologies}
        placeholder="Technologies Used (e.g., React, Node.js, MongoDB)"
        onChange={(e) => handleChange(e, projects, i)}
      />
      <input
        type="text"
        name="link"
        value={proj.link}
        placeholder="Project Link (Optional)"
        onChange={(e) => handleChange(e, projects, i)}
      />
      <FaTrash className="remove-icon" onClick={() => removeField(projects, setProjects, i)} />
    </div>
  </div>
))}
<button onClick={() => addField(projects, setProjects, { name: "", description: "", technologies: "", link: "" })}>
  Add Project
</button>


            <h2>Skills</h2>
            {skills.map((skill, i) => (
              <div key={i} className="section-item">
                <input type="text" value={skill} placeholder="Enter a skill" onChange={(e) => {
                  const updatedSkills = [...skills];
                  updatedSkills[i] = e.target.value;
                  setSkills(updatedSkills);
                }} />
                <FaTrash className="remove-icon" onClick={() => removeField(skills, setSkills, i)} />
              </div>
            ))}
            <button onClick={() => addField(skills, setSkills, "")}>Add Skill</button>

            <h2>Interests</h2>
            {interests.map((interest, i) => (
              <div key={i} className="section-item">
                <input type="text" value={interest} placeholder="Enter an interest" onChange={(e) => {
                  const updatedInterests = [...interests];
                  updatedInterests[i] = e.target.value;
                  setInterests(updatedInterests);
                }} />
                <FaTrash className="remove-icon" onClick={() => removeField(interests, setInterests, i)} />
              </div>
            ))}
            <button onClick={() => addField(interests, setInterests, "")}>Add Interest</button>
          </div>
        ) : (
          <div className={`preview-section ${selectedTemplate}`}>
  <h2>{personalInfo.fullName}</h2>
  <p>{personalInfo.email} | {personalInfo.phone} | {personalInfo.location}</p>
  <p><strong>Summary:</strong> {personalInfo.summary}</p>

  <h3>Education</h3>
  {education.map((edu, i) => (
    <p key={i}>{edu.degree} - {edu.school} ({edu.graduationDate})</p>
  ))}

  <h3>Projects</h3>
  {projects.map((proj, i) => (
    <div key={i} className="project-item">
      <p><strong>{proj.name}</strong></p>
      <p>{proj.description}</p>
      <p><strong>Technologies:</strong> {proj.technologies}</p>
      {proj.link && <p><a href={proj.link} target="_blank" rel="noopener noreferrer">Project Link</a></p>}
    </div>
  ))}

  <h3>Skills</h3>
  <p>{skills.join(", ")}</p>

  <h3>Interests</h3>
  <p>{interests.join(", ")}</p>
  
 
</div>
        )}
      </div>

      <style jsx>{`
  .resume-container {
    max-width: 800px;
    margin: auto;
    padding: 20px;
    font-family: Arial, sans-serif;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }

  .resume-banner{
    text-align: center;
    padding: 100px 20px;  /* Adjusted padding */
    color: white;
    background: linear-gradient(to right, rgb(18, 59, 148), #1e3a8a); /* Gradient Background */
    border-radius: 8px; /* Increased border-radius */
    margin: 20px;
}
  .form-section {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  .grid-container {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }
  input, textarea {
    width: 100%;
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 5px;
  }
  
  .toggle-btn {
  padding: 10px 20px;
  font-size: 16px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: background 0.3s ease;
}

.toggle-btn:hover {
  background-color: #0056b3;
}

/* Add space between Edit/Preview button and Template dropdown */
.toggle-btn {
  margin-right: 20px; /* Creates space between the button and dropdown */
}

  .remove-icon {
    color: red;
    cursor: pointer;
    font-size: 18px;
  }
    
        
      /* General Styles for All Templates */
.preview-section {
  width: 100%;
  max-width: 800px;
  margin: auto;
  padding: 20px;
  border-radius: 8px;
  font-family: "Arial", sans-serif;  /* ATS-friendly font */
  font-size: 16px;
  line-height: 1.5;
}

/* TEMPLATE 1: Professional (Minimalist) - Clean and Formal */
.preview-section.template1 {
  background: #f8f9fa;
  color: #333;
  border-left: 5px solid #007bff;
  text-align: left;
  padding: 25px;
  box-shadow: 2px 2px 10px rgba(0, 0, 0, 0.1);
}

.preview-section.template1 h2 {
  color: #0056b3;
  border-bottom: 2px solid #007bff;
  padding-bottom: 5px;
  font-family: "Calibri", sans-serif;
}

.preview-section.template1 .ats-section {
  border-left: 4px solid #007bff;
  padding-left: 15px;
  background: rgba(0, 123, 255, 0.05);
}

/* TEMPLATE 2: Modern (Blue Theme) - Bold and Structured */
.preview-section.template2 {
  background: #e3f2fd;
  color: #0d47a1;
  border-top: 5px solid #0d47a1;
  padding: 30px;
  border-radius: 10px;
}

.preview-section.template2 h2 {
  color: #002f6c;
  background: #bbdefb;
  padding: 8px;
  border-radius: 4px;
  display: inline-block;
  font-family: "Arial", sans-serif;
}

.preview-section.template2 .ats-section {
  border-bottom: 4px solid #0d47a1;
  padding-bottom: 10px;
  background: rgba(13, 71, 161, 0.1);
}

/* TEMPLATE 3: Elegant (Warm Tones) - Classic & Timeless */
.preview-section.template3 {
  background: #fff3e0;
  color: #e65100;
  border: 2px dashed #e65100;
  padding: 25px;
}

.preview-section.template3 h2 {
  color: #bf360c;
  font-family: "Times New Roman", serif;
  text-align: center;
  border-bottom: 2px dotted #e65100;
}

.preview-section.template3 .ats-section {
  border-left: 5px solid #e65100;
  padding-left: 20px;
  background: rgba(230, 81, 0, 0.1);
}

/* TEMPLATE 4: Creative (Pink Theme) - Playful & Stylish */
.preview-section.template4 {
  background: #fce4ec;
  color: #880e4f;
  border: 3px solid #880e4f;
  border-radius: 15px;
  padding: 30px;
  text-align: center;
}

.preview-section.template4 h2 {
  color: #560027;
  font-family: "Georgia", serif;
  font-size: 24px;
  font-weight: bold;
  background: #ff80ab;
  padding: 10px;
  border-radius: 8px;
  display: inline-block;
}

.preview-section.template4 .ats-section {
  border-left: none;
  border-bottom: 4px solid #880e4f;
  background: rgba(136, 14, 79, 0.1);
  padding: 15px;
}

/* GRID Layout for Organizing Content */
.preview-section .grid-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-top: 20px;
}

/* Section Titles */
.preview-section h3 {
  margin-top: 15px;
  font-size: 20px;
  font-weight: bold;
  text-decoration: underline;
}

/* PROJECT SECTION */
.preview-section .project-container {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.preview-section .project-item {
  padding: 12px;
  border-left: 5px solid;
  font-family: "Verdana", sans-serif;
  text-align: left;
}

/* Unique Project Borders for Each Template */
.preview-section.template1 .project-item {
  border-left-color: #007bff;
  background: rgba(0, 123, 255, 0.1);
}

.preview-section.template2 .project-item {
  border-left-color: #0d47a1;
  background: rgba(13, 71, 161, 0.1);
}

.preview-section.template3 .project-item {
  border-left-color: #e65100;
  background: rgba(230, 81, 0, 0.1);
}

.preview-section.template4 .project-item {
  border-left-color: #880e4f;
  background: rgba(136, 14, 79, 0.1);
}

/* Responsive Design */
@media (max-width: 768px) {
  .preview-section {
    width: 95%;
    padding: 15px;
  }

  .preview-section .grid-container {
    grid-template-columns: 1fr;
  }
}


/* Grid Layout for Better Formatting */
.preview-section .grid-container {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin-top: 10px;
}

.preview-section h3 {
  margin-top: 15px;
  font-size: 20px;
  text-decoration: underline;
}

/* Project Section */
.preview-section .project-container {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.preview-section .project-item {
  padding: 10px;
  border-left: 4px solid #007bff;
  background: rgba(0, 123, 255, 0.1);
  margin-bottom: 10px;
}

/* Responsive Design */
@media (max-width: 768px) {
  .preview-section {
    width: 95%;
    padding: 15px;
  }

  .preview-section .grid-container {
    grid-template-columns: 1fr;
  }
}

.download-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #007bff;  /* Primary Blue */
  color: white;
  font-size: 16px;
  font-weight: bold;
  padding: 10px 15px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: background 0.3s, transform 0.2s;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  width: fit-content;
  margin: 10px auto;
}

.download-btn:hover {
  background: #0056b3;
  transform: scale(1.05);
}

.download-btn:active {
  background: #004494;
  transform: scale(1);
}

.download-btn svg {
  margin-right: 8px;
  font-size: 18px;
}
  .template-select {
  width: 200px;
  padding: 10px;
  font-size: 16px;
  font-weight: bold;
  border: 2px solid #007bff; /* Primary Blue Border */
  border-radius: 5px;
  background: white;
  color: #333;
  cursor: pointer;
  transition: all 0.3s ease;
  outline: none;
  appearance: none; /* Removes default arrow */
  text-align: center;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

/* Add an arrow using background */
.template-select {
  background: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23007bff'><path d='M7 10l5 5 5-5z'/></svg>") no-repeat right 12px center;
  background-size: 16px;
}

.template-select:hover {
  border-color: #0056b3;
}

.template-select:focus {
  border-color: #004494;
  box-shadow: 0 0 5px rgba(0, 91, 187, 0.5);
}

/* General Styles for All Templates */
.preview-section {
  width: 100%;
  max-width: 800px;
  margin: auto;
  padding: 20px;
  border-radius: 8px;
  font-family: "Arial", sans-serif;  /* ATS-friendly font */
  font-size: 16px;
  line-height: 1.5;
  text-align: left;  /* Left-aligned for better ATS parsing */
  display: flex;
  flex-direction: column;
  align-items: flex-start;  /* Ensures proper text alignment */
}

/* Flexbox Layout for ATS-Friendly Alignment */
.preview-section .ats-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
}

/* ATS Resume Sections */
.preview-section .ats-section {
  padding: 15px;
  border-radius: 5px;
  border-left: 4px solid;
  background: rgba(0, 0, 0, 0.05);
  font-family: "Verdana", sans-serif;
  text-align: left;  /* Left-aligned text for better readability */
  width: 100%;
}

/* Template 1: Professional (Minimalist) */
.preview-section.template1 {
  background: #f8f9fa;
  color: #333;
  border: 2px solid #007bff;
  align-items: flex-start;
}

.preview-section.template1 .ats-section {
  border-left-color: #007bff;
}

.preview-section.template1 h2 {
  color: #0056b3;
  border-bottom: 2px solid #007bff;
  padding-bottom: 5px;
  font-family: "Calibri", sans-serif;
  text-align: left;
}

/* Template 2: Modern (Blue Theme) */
.preview-section.template2 {
  background: #e3f2fd;
  color: #0d47a1;
  border: 2px solid #0d47a1;
  align-items: flex-start;
}

.preview-section.template2 .ats-section {
  border-left-color: #0d47a1;
}

.preview-section.template2 h2 {
  color: #002f6c;
  border-bottom: 2px solid #0d47a1;
  font-family: "Arial", sans-serif;
  text-align: left;
}

/* Template 3: Elegant (Warm Tones) */
.preview-section.template3 {
  background: #fff3e0;
  color: #e65100;
  border: 2px solid #e65100;
  align-items: flex-start;
}

.preview-section.template3 .ats-section {
  border-left-color: #e65100;
}

.preview-section.template3 h2 {
  color: #bf360c;
  border-bottom: 2px solid #e65100;
  font-family: "Times New Roman", serif;
  text-align: left;
}

/* Template 4: Creative (Pink Theme) */
.preview-section.template4 {
  background: #fce4ec;
  color: #880e4f;
  border: 2px solid #880e4f;
  align-items: flex-start;
}

.preview-section.template4 .ats-section {
  border-left-color: #880e4f;
}

.preview-section.template4 h2 {
  color: #560027;
  border-bottom: 2px solid #880e4f;
  font-family: "Georgia", serif;
  text-align: left;
}

/* Grid Layout for Better Formatting */
.preview-section .grid-container {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin-top: 10px;
  align-items: flex-start;
  width: 100%;
}

/* Section Titles */
.preview-section h3 {
  margin-top: 15px;
  font-size: 20px;
  text-decoration: underline;
  font-family: "Arial", sans-serif;
  text-align: left;
}

/* Project Section */
.preview-section .project-container {
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: flex-start;
  width: 100%;
}

.preview-section .project-item {
  padding: 10px;
  border-left: 4px solid #007bff;
  background: rgba(0, 123, 255, 0.1);
  margin-bottom: 10px;
  font-family: "Verdana", sans-serif;
  text-align: left;
  width: 100%;
}

/* Responsive Design */
@media (max-width: 768px) {
  .preview-section {
    width: 95%;
    padding: 15px;
  }

  .preview-section .grid-container {
    grid-template-columns: 1fr;
  }
}


`}</style>

    </Layout>
  );
};

export default ResumeBuilder;   
//old