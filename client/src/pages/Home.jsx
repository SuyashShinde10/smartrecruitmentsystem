import React, { useEffect } from "react";
import Layout from "../components/Layout/Layout";
import { useAuth } from "../context/auth";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css"; // Import the AOS styles

const Home = () => {
  const [auth] = useAuth();

  const recentlyPlacedImages = [
    "/lovable-uploads/1c1921e1-91ed-4705-bf9a-27df426a474f.png",
    "/lovable-uploads/0574424e-d666-47fb-a676-bfb99de57418.png",
    "/lovable-uploads/4ae2db49-644f-46dc-926c-2621e318265f.png",
  ];

  const placementTeam = [
    {
      name: "Prof. Kishore Bhosale",
      position: "Training and Placement Officer, Head",
      image: "/lovable-uploads/f27cada5-5e86-495d-bd2a-f30b385f5a5b.png",
      phoneNumber: "9970246404",
    },
    {
      name: "Prof. Raju K. Marag",
      position:
        "Deputy Training and Placement Officer, Placement coordinator, Chemical Department",
      image: "/lovable-uploads/c4d06851-08e9-4dc2-af86-ff0ef83d0a3a.png",
      phoneNumber: "9890701143",
    },
    {
      name: "Prof. Pratik R. Kamble",
      position: "Assistant Training and Placement Officer, Placement",
      image: "/lovable-uploads/7444f1d1-1f9f-434f-ade2-c0d73b9b83c1.png",
      phoneNumber: "7972213990",
    },
    {
      name: "Prof. Mahadev L. Naik",
      position: "Deputy Training and Placement Officer, Training",
      image: "/lovable-uploads/bf4444cf-9cf6-41b2-a4f9-2213d27c751a.png",
      phoneNumber: "8600876726",
    },
    {
      name: "Prof. Omkar Dike",
      position: "Coordinator, IT Department",
      image: "/lovable-uploads/57aa0e41-a3e5-488b-b268-906abc43d686.png",
      phoneNumber: "1234567890",
    },
  ];

  useEffect(() => {
    AOS.init(); // Initialize AOS
  }, []);

  return (
    <Layout title={"HomePage - Smart Campus"}>
      <style>
        {`
          .banner {
            width: 100%;
            height: 70vh;
            display: flex;
            justify-content: center;
            align-items: center;
            background: linear-gradient(to right, rgb(4, 28, 145), rgb(4, 28, 145));
            color: white;
            text-align: center;
            padding: 2rem;
          }

          .banner-content {
            max-width: 800px;
          }

          .banner h1 {
            font-size: 3rem;
            font-weight: bold;
            margin-bottom: 1rem;
          }

          .banner p {
            font-size: 1.5rem;
            margin-bottom: 1rem;
          }

          .banner-buttons {
            margin-top: 1.5rem;
            display: flex;
            gap: 20px;
            justify-content: center;
          }

          .btn {
            font-size: 1.2rem;
            padding: 0.75rem 1.5rem;
            border-radius: 8px;
            transition: all 0.3s ease;
          }

          .primary {
            background-color: white;
            color: rgb(121, 123, 134);
            border: 2px solid rgb(112, 125, 225);
          }

          .secondary {
            background-color: white;
            color: rgb(121, 123, 134);
            border: 2px solid rgb(112, 125, 225);
          }

          .primary:hover {
            background: lightgray;
            transform: scale(1.05);
          }

          .secondary:hover {
            background: white;
            color: blue;
            transform: scale(1.05);
          }

          .section-title {
            text-align: center;
            font-size: 24px;
            margin: 40px 0 20px;
            font-weight: bold;
          }

          .recently-placed {
            display: flex;
            justify-content: center;
            gap: 20px;
            flex-wrap: wrap;
            padding: 20px;
          }

          .recently-placed img {
            width: 30%;
            border-radius: 10px;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
            transition: all 0.3s ease;
          }

          .recently-placed img:hover {
            transform: scale(1.05);
            box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3);
          }

          .placement-team {
            display: flex;
            justify-content: center;
            gap: 20px;
            flex-wrap: wrap;
            padding: 20px;
          }

          .teacher-card {
            background: white;
            border-radius: 10px;
            padding: 15px;
            text-align: center;
            width: 18%;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
            transition: all 0.3s ease;
          }

          .teacher-card:hover {
            background-color: #f0f0f0;
            transform: translateY(-5px);
            box-shadow: 0 8px 16px rgba(0, 0, 0, 0.3);
          }

          .teacher-card img {
            width: 100px;
            height: 100px;
            border-radius: 50%;
            object-fit: cover;
            margin-bottom: 10px;
          }

          .teacher-card h4 {
            margin: 5px 0;
            font-size: 16px;
            font-weight: bold;
          }

          .teacher-card p {
            font-size: 14px;
            color: gray;
          }
        `}
      </style>

      <div className="banner">
        <div className="banner-content">
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Smart Recruitment System
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
          >
            Empowering Students to Build Their Future
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
          >
            Connect with top companies, showcase your talents, and take the first step
            towards your dream career.
          </motion.p>
          <div className="banner-buttons">
            <a href="https://famt.ac.in/tnp/" 
               className="btn primary" 
               target="_blank" 
               rel="noopener noreferrer">
               Get Started
            </a>
            <a href="https://famt.ac.in/tnp/2023-24/" 
               className="btn secondary" 
               target="_blank" 
               rel="noopener noreferrer">
               Learn More
            </a>
          </div>
        </div>
      </div>

      <motion.h2
        className="section-title"
        data-aos="fade-up"
        data-aos-duration="1000"
      >
        Our Higher Package Placed Students
      </motion.h2>
      <div className="recently-placed">
        {recentlyPlacedImages.map((img, index) => (
          <motion.img
            key={index}
            src={img}
            alt={`Placed Student ${index + 1}`}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            data-aos="fade-up"
            data-aos-duration="1000"
          />
        ))}
      </div>

      <motion.h2
        className="section-title"
        data-aos="fade-up"
        data-aos-duration="1000"
      >
        Training and Placement Cell
      </motion.h2>
      <div className="placement-team">
        {placementTeam.map((teacher, index) => (
          <motion.div
            key={index}
            className="teacher-card"
            data-aos="fade-up"
            data-aos-duration="1000"
          >
            <img src={teacher.image} alt={teacher.name} />
            <h4>{teacher.name}</h4>
            <p>{teacher.position}</p>
            <p>📞 {teacher.phoneNumber}</p>
          </motion.div>
        ))}
      </div>
    </Layout>
  );
};

export default Home;
