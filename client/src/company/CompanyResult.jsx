import React, { useState, useEffect } from "react";
import Layoutc from "../components/Layoutc/Layout";
import { useCompany } from "../context/CompanyContext";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBuilding, faBriefcase, faMoneyBill, faCalendarAlt, faUser, faEnvelope, faIdBadge, faCodeBranch, faPlus, faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import Swal from 'sweetalert2';

const CreateResult = () => {
  const { company } = useCompany();

  const [formData, setFormData] = useState({
    companyName: "",
    jobTitle: "",
    package: "",
    postedOn: "",
    students: [
      { name: "", email: "", prn: "", branch: "" }
    ]
  });

  const [errors, setErrors] = useState({});
  useEffect(() => {
    const storedCompanyName = localStorage.getItem("companyName");
    if (storedCompanyName) {
      setFormData((prev) => ({
        ...prev,
        companyName: storedCompanyName,
      }));
    }

    if (company) {
      const companyName = company.companyName || company.name || "";
      setFormData((prev) => ({
        ...prev,
        companyName: companyName,
        postedOn: new Date().toISOString().slice(0, 10) // YYYY-MM-DD
      }));
      localStorage.setItem("companyName", companyName);
    }
  }, [company]);

 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleStudentChange = (index, e) => {
    const { name, value } = e.target;
    const updatedStudents = [...formData.students];
    updatedStudents[index][name] = value;
    setFormData((prev) => ({ ...prev, students: updatedStudents }));
  };

  const addStudent = () => {
    setFormData((prev) => ({
      ...prev,
      students: [...prev.students, { name: "", email: "", prn: "", branch: "" }]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    const validationErrors = {};
    if (!formData.jobTitle) validationErrors.jobTitle = "Job Title is required";
    if (!formData.package) validationErrors.package = "Package is required";
    formData.students.forEach((student, idx) => {
      if (!student.name || !student.email || !student.prn || !student.branch) {
        validationErrors[`student-${idx}`] = "All student fields are required";
      }
    });
  
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
  
    try {
      const driveData = {
        id: Date.now().toString(), // or use a uuid
        companyName: formData.companyName,
        jobTitle: formData.jobTitle,
        package: formData.package,
        postedOn: new Date(formData.postedOn), // Ensure it's a Date object
        selectedStudents: formData.students.map((student, index) => ({
          id: `${Date.now()}-${index}`, // give each student a unique id
          name: student.name,
          email: student.email,
          prNo: student.prn, // map prn to prNo
          branch: student.branch,
        })),
        companyId: company?._id,
      };
      
  
      const res = await axios.post("http://localhost:8080/api/save-drive", 
        { driveData },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          }
        }
      );
  
      if (res.data.message) {
        //alert("✅ Placement result saved successfully!");
        Swal.fire({
          icon: 'success',
          title: 'Success',
          text: 'Placement result saved successfully!',
          confirmButtonColor: '#28a745',
        });
        setFormData({
          companyName: company?.companyName || "",
          jobTitle: "",
          package: "",
          postedOn: new Date().toISOString().slice(0, 10),
          students: [{ name: "", email: "", prn: "", branch: "" }]
        });
      }
    } catch (error) {
      console.error("Error saving result:", error);
      alert("❌ Error saving result.");
    }
  };
  

  return (
   <Layoutc title="CompanyResult - Smart Campus Recruitment System">
      <div style={styles.banner}>
        <h1 style={styles.heading}>Create Placement Result</h1>
        <p style={styles.subheading}>Record selected students for a job</p>
      </div>

      <div style={styles.container}>
        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Company Name */}
          <div style={styles.formGroup}>
            <label style={styles.label}>
              <FontAwesomeIcon icon={faBuilding} style={styles.icon} />
              Company Name
            </label>
            <input type="text" name="companyName" value={formData.companyName} disabled style={styles.input} />
          </div>

          {/* Job Title */}
          <div style={styles.formGroup}>
            <label style={styles.label}>
              <FontAwesomeIcon icon={faBriefcase} style={styles.icon} />
              Job Title
            </label>
            <input type="text" name="jobTitle" value={formData.jobTitle} onChange={handleChange} style={styles.input} />
            {errors.jobTitle && <p style={styles.error}>{errors.jobTitle}</p>}
          </div>

          {/* Package */}
          <div style={styles.formGroup}>
            <label style={styles.label}>
              <FontAwesomeIcon icon={faMoneyBill} style={styles.icon} />
              Package
            </label>
            <input type="text" name="package" value={formData.package} onChange={handleChange} style={styles.input} />
            {errors.package && <p style={styles.error}>{errors.package}</p>}
          </div>

          {/* Posted On */}
          <div style={styles.formGroup}>
            <label style={styles.label}>
              <FontAwesomeIcon icon={faCalendarAlt} style={styles.icon} />
              Posted On
            </label>
            <input type="date" name="postedOn" value={formData.postedOn} disabled style={styles.input} />
          </div> 

          {/* Students */}
          <h3>Selected Students</h3>
          {formData.students.map((student, index) => (
            <div key={index} style={styles.studentContainer}>
              <div style={styles.formGroup}>
                <label style={styles.label}><FontAwesomeIcon icon={faUser} style={styles.icon} /> Name</label>
                <input type="text" name="name" value={student.name} onChange={(e) => handleStudentChange(index, e)} style={styles.input} />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}><FontAwesomeIcon icon={faEnvelope} style={styles.icon} /> Email</label>
                <input type="email" name="email" value={student.email} onChange={(e) => handleStudentChange(index, e)} style={styles.input} />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}><FontAwesomeIcon icon={faIdBadge} style={styles.icon} /> Academic Year</label>
                <input type="text" name="prn" value={student.prn} onChange={(e) => handleStudentChange(index, e)} style={styles.input} />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}><FontAwesomeIcon icon={faCodeBranch} style={styles.icon} /> Branch</label>
                <input type="text" name="branch" value={student.branch} onChange={(e) => handleStudentChange(index, e)} style={styles.input} />
              </div>
              {errors[`student-${index}`] && <p style={styles.error}>{errors[`student-${index}`]}</p>}
            </div>
          ))}
          <button type="button" onClick={addStudent} style={styles.addButton}>
            <FontAwesomeIcon icon={faPlus} style={{ marginRight: "8px" }} /> Add Another Student
          </button>

          <button type="submit" style={styles.submitButton}>
            <FontAwesomeIcon icon={faPaperPlane} style={{ marginRight: "8px" }} /> Submit Result
          </button>
        </form>
      </div>
    </Layoutc>
  );
};

const styles = {
  container: { maxWidth: "800px", margin: "40px auto", padding: "30px", backgroundColor: "#fff", borderRadius: "16px", boxShadow: "0 10px 30px rgba(0,0,0,0.1)" },
  banner: { textAlign: "center", padding: "80px 20px", background: "linear-gradient(to right, #123b94, #1e3a8a)", color: "white", borderRadius: "12px", margin: "20px" },
  heading: { fontSize: "36px", fontWeight: "bold", marginBottom: "10px" },
  subheading: { fontSize: "18px", opacity: 0.9 },
  form: { display: "flex", flexDirection: "column", gap: "16px" },
  formGroup: { display: "flex", flexDirection: "column" },
  label: { fontWeight: "600", marginBottom: "6px", color: "#333" },
  input: { padding: "10px", border: "1px solid #ccc", borderRadius: "8px", fontSize: "16px" },
  studentContainer: { padding: "15px", border: "1px solid #ddd", borderRadius: "8px", marginBottom: "20px", backgroundColor: "#fafafa" },
  addButton: { padding: "12px", backgroundColor: "#1a73e8", color: "white", borderRadius: "8px", fontWeight: "bold", border: "none", cursor: "pointer", marginTop: "10px" },
  submitButton: { padding: "12px", backgroundColor: "#28a745", color: "white", borderRadius: "8px", fontWeight: "bold", border: "none", cursor: "pointer" },
  error: { color: "red", fontSize: "14px" },
  icon: { marginRight: "8px", color: "#1e3a8a" }
};

export default CreateResult;
