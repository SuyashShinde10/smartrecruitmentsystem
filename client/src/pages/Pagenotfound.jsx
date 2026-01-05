import React from "react";
import { Link } from "react-router-dom";
import Layout from "./../components/Layout/Layout";

const Pagenotfound = () => {
  return (
    <Layout title="404 - Page Not Found">
      <div className="pnf-container">
        <style>{`
          .pnf-container {
            height: 80vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            background: linear-gradient(to right, rgb(17, 0, 121), rgb(10, 68, 131));
            color: #ffffff;
            text-align: center;
            padding: 2rem;
            font-family: 'Segoe UI', sans-serif;
          }
          .glitch {
            font-size: 6rem;
            font-weight: 800;
            color: #ffffff;
            position: relative;
            animation: glitch 1s infinite;
          }
          .glitch::before,
          .glitch::after {
            content: attr(data-text);
            position: absolute;
            left: 0;
            width: 100%;
            overflow: hidden;
          }
          .glitch::before {
            animation: glitchTop 1s infinite linear;
            color: #3ddcff;
            top: -2px;
          }
          .glitch::after {
            animation: glitchBottom 1s infinite linear;
            color: #89f7fe;
            top: 2px;
          }
          @keyframes glitch {
            0% { transform: translate(0); }
            20% { transform: translate(-2px, 2px); }
            40% { transform: translate(2px, -2px); }
            60% { transform: translate(-2px, -2px); }
            80% { transform: translate(2px, 2px); }
            100% { transform: translate(0); }
          }
          @keyframes glitchTop {
            0% { clip: rect(0, 9999px, 0, 0); }
            10% { clip: rect(0, 9999px, 80px, 0); }
            30% { clip: rect(0, 9999px, 60px, 0); }
            100% { clip: rect(0, 9999px, 100px, 0); }
          }
          @keyframes glitchBottom {
            0% { clip: rect(0, 9999px, 0, 0); }
            10% { clip: rect(60px, 9999px, 9999px, 0); }
            30% { clip: rect(80px, 9999px, 9999px, 0); }
            100% { clip: rect(100px, 9999px, 9999px, 0); }
          }
          .fade-in {
            opacity: 0;
            animation: fadeIn 2s forwards;
            animation-delay: 0.5s;
          }
          .fade-in:nth-child(2) { animation-delay: 1s; }
          .fade-in:nth-child(3) { animation-delay: 1.5s; }
          .fade-in:nth-child(4) { animation-delay: 2s; }
          @keyframes fadeIn {
            to { opacity: 1; }
          }
          .back-button {
            margin-top: 1.5rem;
            padding: 12px 30px;
            background: #ffffff;
            color: rgb(10, 68, 131);
            text-decoration: none;
            border-radius: 30px;
            font-weight: 600;
            font-size: 1rem;
            transition: all 0.3s ease;
            border: none;
          }
          .back-button:hover {
            background:rgb(11, 28, 157);
            color: #fff;
            transform: scale(1.05);
            box-shadow: 0 0 10pxrgb(93, 61, 255), 0 0 20pxrgb(27, 11, 142);
          }
        `}</style>

        <div className="glitch" data-text="404">404</div>
        <h2 className="fade-in">Oops! Page Not Found</h2>
        <p className="fade-in">The page you're looking for doesn’t exist or was moved.</p>
        <Link to="/" className="back-button fade-in">← Go Back Home</Link>
      </div>
    </Layout>
  );
};

export default Pagenotfound;
