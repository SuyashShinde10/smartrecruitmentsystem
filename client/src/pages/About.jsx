import React, { useEffect } from 'react';
import Layout from '../components/Layout/Layout';
import AOS from 'aos';
import 'aos/dist/aos.css';
import adityaImage from '../assets/aditya.jpg';
import suyashImage from '../assets/suyash.jpg';
import tejalImage from '../assets/tejal.jpg';

const About = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <Layout title="About - Smart Campus Recruitment System">
      <div style={styles.container}>
        <h1 style={styles.title}>About Smart Campus</h1>

        {/* WHO WE ARE */}
        <section style={styles.card} data-aos="fade-up">
          <h2 style={styles.cardTitle}>Who We Are</h2>
          <p style={styles.cardText}>
            Smart Campus Recruitment System is a unified platform that streamlines the placement process for students, TPOs, and companies. It integrates cutting-edge technology to ensure transparency, efficiency, and accessibility in campus hiring.
          </p>
        </section>

        {/* MISSION */}
        <section style={styles.card} data-aos="fade-up">
          <h2 style={styles.cardTitle}>Our Mission</h2>
          <p style={styles.cardText}>
            Our mission is to provide a tech-enabled bridge between institutions and industries, helping students discover the best career opportunities while making the recruitment process effortless for companies.
          </p>
        </section>

        {/* VISION */}
        <section style={styles.card} data-aos="fade-up">
          <h2 style={styles.cardTitle}>Our Vision</h2>
          <p style={styles.cardText}>
            To be the most trusted digital campus recruitment platform that empowers every student to launch their dream career while ensuring seamless recruitment experiences for companies.
          </p>
        </section>

        {/* KEY FEATURES */}
        <section style={styles.card} data-aos="fade-up">
          <h2 style={styles.cardTitle}>Key Features</h2>
          <ul style={styles.featureList}>
            <li>📥 Resume upload/download via GridFS</li>
            <li>🛡️ Role-based dashboard (Student, Volunteer, TPO, Company)</li>
            <li>📢 Notifications & Drive Announcements</li>
            <li>📝 Task and Result Management for Volunteers</li>
            <li>📊 Drive Status, Job Approvals, Result Creation</li>
          </ul>
        </section>

        {/* STATISTICS SECTION */}
        <section style={styles.card} data-aos="zoom-in">
          <h2 style={styles.cardTitle}>Our Impact</h2>
          <div style={styles.statsContainer}>
            {[
              { label: 'Registered Students', value: '1000+' },
              { label: 'Hiring Companies', value: '100+' },
              { label: 'Successful Drives', value: '250+' },
              { label: 'Volunteers', value: '50+' },
            ].map((stat, index) => (
              <div style={styles.statCard} data-aos="fade-up" data-aos-delay={index * 100} key={stat.label}>
                <h3 style={styles.statNumber}>{stat.value}</h3>
                <p style={styles.statLabel}>{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

  {/* TEAM SECTION */}
        <section style={styles.card} data-aos="zoom-in-up">
          <h2 style={styles.cardTitle}>Meet the Team</h2>
          <p style={styles.cardText}>
            Behind every intelligent system is a dedicated team — meet the passionate individuals who designed, built, and refined the Smart Campus Recruitment System. Each member brings a unique perspective and expertise to the project, ensuring it delivers both functionality and user-friendly design.
          </p>
          <div style={styles.teamContainer}>
            {[
              {
                name: 'Tejal Shenavi',
                role: 'Backend Developer',
                image: tejalImage,
                animation: 'flip-left',
                bio: 'Tejal is the architectural brain behind our server logic. She excels in crafting APIs and managing complex database interactions, ensuring our system runs securely and smoothly.',
              },
              {
                name: 'Aditya Shinde',
                role: 'Frontend Developer',
                image: adityaImage,
                animation: 'flip-up',
                bio: 'Aditya brings life to our vision through responsive and interactive interfaces. With a keen eye for design and performance, he ensures every user touchpoint feels intuitive and seamless.',
              },
              {
                name: 'Suyash Shinde',
                role: 'UI/UX Designer',
                image: suyashImage,
                animation: 'flip-right',
                bio: 'Suyash crafts engaging user journeys with a strong sense of aesthetics and usability. His designs transform complexity into clarity, enhancing the experience for students, TPOs, and recruiters alike.',
              },
            ].map((member) => (
              <div
                style={styles.teamCard}
                data-aos={member.animation}
                key={member.name}
                title={member.role}
              >
                <img src={member.image} alt={member.name} style={styles.teamImage} />
                <h3 style={styles.teamName}>{member.name}</h3>
                <p style={styles.teamRole}>{member.role}</p>
                <p style={styles.teamBio}>{member.bio}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
};

const styles = {
  container: {
    padding: '40px 20px',
    backgroundColor: '#f2f8fc',
    minHeight: '100vh',
  },
  title: {
    textAlign: 'center',
    fontSize: '3rem',
    color: '#2e3c5d',
    marginBottom: '40px',
    fontWeight: 'bold',
  },
  card: {
    background: '#fff',
    padding: '30px',
    margin: '20px auto',
    maxWidth: '900px',
    borderRadius: '20px',
    boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
  },
  cardTitle: {
    fontSize: '2rem',
    color: '#004d99',
    marginBottom: '15px',
    borderBottom: '2px solid #004d99',
    paddingBottom: '5px',
  },
  cardText: {
    fontSize: '1.1rem',
    color: '#444',
    lineHeight: '1.7',
  },
  featureList: {
    listStyle: 'none',
    paddingLeft: '0',
    fontSize: '1.05rem',
    lineHeight: '2',
    color: '#333',
  },
  statsContainer: {
    display: 'flex',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    marginTop: '20px',
    gap: '20px',
  },
  statCard: {
    background: '#e0f7fa',
    padding: '20px',
    borderRadius: '15px',
    textAlign: 'center',
    width: '200px',
    boxShadow: '0 6px 15px rgba(0,0,0,0.08)',
    transition: 'transform 0.3s ease',
  },
  statNumber: {
    fontSize: '2rem',
    color: '#006064',
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: '1rem',
    color: '#444',
  },
  teamContainer: {
    display: 'flex',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: '30px',
    marginTop: '20px',
  },
  teamCard: {
    width: '220px',
    background: '#fafafa',
    borderRadius: '15px',
    padding: '15px',
    textAlign: 'center',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
    transition: 'transform 0.4s ease, box-shadow 0.4s ease',
    cursor: 'pointer',
  },
   teamBio: {
    fontSize: '0.9rem',
    color: '#555',
    marginTop: '10px',
    lineHeight: '1.5',
  },
  teamImage: {
    width: '100%',
    height: '220px',
    objectFit: 'cover',
    borderRadius: '12px',
  },
  teamName: {
    marginTop: '15px',
    fontSize: '1.2rem',
    fontWeight: 'bold',
    color: '#006064',
  },
  teamRole: {
    color: '#666',
    fontSize: '0.95rem',
  },
};

export default About;
