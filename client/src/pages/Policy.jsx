import React, { useEffect } from 'react';
import Layout from '../components/Layout/Layout';
import { motion } from 'framer-motion';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Policy = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <Layout title="policy - Smart Campus Recruitment System">
      <motion.div
        className="policy-container"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <h1 className="policy-heading" data-aos="fade-up">
          🌐 Privacy Policy 🔒
        </h1>
        <div className="policy-content">
          <motion.h2
            data-aos="fade-up"
            className="policy-subheading"
            initial={{ x: -100 }}
            animate={{ x: 0 }}
            transition={{ duration: 0.8 }}
          >
            📝 Introduction
          </motion.h2>
          <p data-aos="fade-up">
            Welcome to the Smart Campus Recruitment System. This Privacy Policy outlines how we collect, use, and protect your personal information. 📚
          </p>

          <motion.h2
            data-aos="fade-up"
            className="policy-subheading"
            initial={{ x: -100 }}
            animate={{ x: 0 }}
            transition={{ duration: 0.8 }}
          >
            🧐 Information Collection
          </motion.h2>
          <p data-aos="fade-up">
            We collect personal information when you register for the platform, including your name, email, phone number, and any other relevant data you provide. 📧📱
          </p>

          <motion.h2
            data-aos="fade-up"
            className="policy-subheading"
            initial={{ x: -100 }}
            animate={{ x: 0 }}
            transition={{ duration: 0.8 }}
          >
            🔍 How We Use Your Information
          </motion.h2>
          <p data-aos="fade-up">
            Your personal data is used to create and manage your account, facilitate job placements, and communicate important updates and notifications. 📨
          </p>

          <motion.h2
            data-aos="fade-up"
            className="policy-subheading"
            initial={{ x: -100 }}
            animate={{ x: 0 }}
            transition={{ duration: 0.8 }}
          >
            🛡️ Data Protection
          </motion.h2>
          <p data-aos="fade-up">
            We employ industry-standard security measures to protect your personal data from unauthorized access, disclosure, alteration, and destruction. 🔐
          </p>

          <motion.h2
            data-aos="fade-up"
            className="policy-subheading"
            initial={{ x: -100 }}
            animate={{ x: 0 }}
            transition={{ duration: 0.8 }}
          >
            ✅ Your Rights
          </motion.h2>
          <p data-aos="fade-up">
            You have the right to access, correct, or delete your personal information at any time. For any privacy-related concerns, please contact us. 📞✉️
          </p>

          <motion.h2
            data-aos="fade-up"
            className="policy-subheading"
            initial={{ x: -100 }}
            animate={{ x: 0 }}
            transition={{ duration: 0.8 }}
          >
            🔄 Updates to this Policy
          </motion.h2>
          <p data-aos="fade-up">
            We may update this Privacy Policy from time to time to reflect changes in our practices. Please review this page periodically for any updates. 🗓️
          </p>
        </div>
      </motion.div>

      <style>
        {`
          /* Fonts */
          @import url('https://media.istockphoto.com/id/1461631391/photo/back-view-shot-of-students-with-backpack-going-to-classroom-at-college-campus-concept-of-back.webp?a=1&b=1&s=612x612&w=0&k=20&c=DwM15kT6BhBgkeINRgYM7bY2SN4CHSdoxOcyMpTCoWE=');

          /* Policy container styles */
          .policy-container {
            background-image: url('https://media.istockphoto.com/id/1461631391/photo/back-view-shot-of-students-with-backpack-going-to-classroom-at-college-campus-concept-of-back.webp?a=1&b=1&s=612x612&w=0&k=20&c=DwM15kT6BhBgkeINRgYM7bY2SN4CHSdoxOcyMpTCoWE='); /* College Campus Image */
            background-size: cover;
            background-position: center;
            padding: 2rem;
            border-radius: 8px;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            margin-top: 2rem;
            font-family: 'Poppins', sans-serif;
            color: white;
          }

          /* Policy heading styles */
          .policy-heading {
            font-size: 2.5rem;
            text-align: center;
            color: #fff;
            margin-bottom: 1.5rem;
            font-weight: 600;
          }

          /* Policy content container */
          .policy-content {
            line-height: 1.8;
            font-size: 1.1rem;
            color: #fff;
            margin: 0 auto;
            max-width: 800px;
            background: rgba(0, 0, 0, 0.5); /* Transparent black background */
            padding: 2rem;
            border-radius: 8px;
          }

          /* Subheading for policy sections */
          .policy-subheading {
            color: #2b78e4;
            font-size: 1.5rem;
            margin-top: 1.5rem;
            font-weight: 600;
          }

          /* Paragraph text styles */
          p {
            font-size: 1.1rem;
            margin-bottom: 1.5rem;
          }

          /* Adding some spacing and padding to enhance readability */
          .policy-content h2 {
            margin-top: 2rem;
          }
        `}
      </style>
    </Layout>
  );
};

export default Policy;
