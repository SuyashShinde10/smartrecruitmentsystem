import React, { useState, useEffect, useRef } from 'react';
import Layout from '../components/Layout/Layout';

const faqResponses = [
  {
    question: "What is the Smart Campus Recruitment?",
    response: "Smart Campus Recruitment is a system to help students find job opportunities."
  },
  {
    question: "What is the Smart Campus Recruitment System?",
    response: "The Smart Campus Recruitment System is an online platform designed to connect students, volunteers, and companies for recruitment and placement purposes. It offers features like job listings, interview scheduling, and a chatbot to assist users."
  },
  {
    question: "How can I apply for a job?",
    response: "To apply for a job, first, you need to register on the Smart Campus Recruitment website. Once you're registered, you can browse through the available job listings and apply for any that match your skills and interests."
  },
  {
    question: "What should I include in my resume?",
    response: "Your resume should include your personal details, educational background, skills, work experience, certifications, and any other relevant achievements. Make sure your resume is up-to-date and professional."
  },
  {
    question: "How can I create a volunteer profile?",
    response: "To create a volunteer profile, go to the 'Volunteer Profile' section of the website, fill in your details such as name, contact information, skills, and availability, and submit your profile. Volunteers can then be assigned tasks and roles in recruitment activities."
  },
  {
    question: "Can I view past interview results?",
    response: "Yes, if you're a student or a volunteer involved in the recruitment process, you can view the results of past interviews and placement activities through the 'Results' section of your dashboard."
  },
  {
    question: "How do I get notifications about job openings?",
    response: "You will receive notifications via email or through the website dashboard whenever a new job opening that matches your skills is posted. You can also check the 'Job Listings' section regularly for new opportunities."
  },
  {
    question: "Who can use the Smart Campus Recruitment System?",
    response: "The system is designed for students, volunteers, and companies. Students can apply for jobs, volunteers can assist with recruitment activities, and companies can post job listings and evaluate candidates."
  },
  {
    question: "What if I forget my password?",
    response: "If you've forgotten your password, you can use the 'Forgot Password' option on the login page. You'll be prompted to enter your email, and instructions for resetting your password will be sent to your email."
  },
  {
    question: "How do I contact support?",
    response: "You can reach out to our support team by visiting the 'Contact Us' section on the website, where you'll find our contact form and other ways to get in touch with us."
  },
  {
    question: "How do I manage my job applications?",
    response: "Once you've applied for a job, you can track the status of your applications in the 'My Applications' section of your dashboard. You'll be notified of any updates or interview invitations related to your applications."
  }
];

const Contact = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [listening, setListening] = useState(false);
  const chatEndRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognition.onresult = (event) => {
        setInput(event.results[0][0].transcript);
        setListening(false);
      };
      recognition.onend = () => setListening(false);
      recognitionRef.current = recognition;
    }
  }, []);

  const getFAQResponse = (query) => {
    const lowerQuery = query.toLowerCase();
    // Add greeting responses
    if (lowerQuery.includes('hi') || lowerQuery.includes('hello') || lowerQuery.includes('hey')) {
      return "Hello! How can I assist you today?";
    }

    for (let faq of faqResponses) {
      if (lowerQuery.includes(faq.question.toLowerCase())) {
        return faq.response;
      }
    }
    return "Sorry, I didn’t understand that.";
  };

  const sendMessage = async () => {
    if (!input.trim()) return;

    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMessage = { sender: 'user', text: input, time };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    const faqResponse = getFAQResponse(input);
    setTimeout(() => {
      setMessages(prev => [...prev, { sender: 'bot', text: faqResponse, time }]);
      setIsTyping(false);
    }, 1000);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') sendMessage();
  };

  const handleMicClick = () => {
    if (recognitionRef.current) {
      setListening(true);
      recognitionRef.current.start();
    }
  };

  const styles = {
    container: {
      maxWidth: '600px',  // Reduced max-width for a smaller container
      margin: '3rem auto',
      padding: '15px', // Reduced padding for a more compact form
      background: '#121212',
      borderRadius: '16px',
      boxShadow: '0 0 15px rgba(0, 188, 212, 0.3)',
      color: '#ffffff',
    },
    title: {
      textAlign: 'center',
      marginBottom: '15px', // Reduced margin
      fontSize: '28px', // Slightly smaller font size
      color: '#00e5ff',
      fontWeight: 'bold',
    },
    chatWindow: {
      border: '1px solid #333',
      borderRadius: '14px',
      padding: '15px', // Reduced padding
      backgroundColor: '#1e1e1e',
      minHeight: '350px', // Smaller height
      maxHeight: '450px', // Smaller max height
      overflowY: 'auto',
    },
    messageWrapper: {
      display: 'flex',
      flexDirection: 'column',
      marginBottom: '12px', // Reduced margin
    },
    userMsg: {
      alignSelf: 'flex-end',
      backgroundColor: '#00bcd4',
      color: '#fff',
      borderRadius: '20px 20px 4px 20px',
      padding: '10px 14px', // Reduced padding
      maxWidth: '70%', // Reduced width
    },
    botMsg: {
      alignSelf: 'flex-start',
      backgroundColor: '#2c2c2c',
      color: '#00e5ff',
      borderRadius: '20px 20px 20px 4px',
      padding: '10px 14px', // Reduced padding
      maxWidth: '70%', // Reduced width
    },
    meta: {
      fontSize: '12px',
      color: '#aaa',
      marginTop: '5px',
      textAlign: 'right',
    },
    inputContainer: {
      display: 'flex',
      marginTop: '15px', // Reduced margin
    },
    input: {
      flex: 1,
      padding: '12px', // Reduced padding
      fontSize: '14px', // Smaller font size
      border: '1px solid #444',
      borderRadius: '10px 0 0 10px',
      outline: 'none',
      backgroundColor: '#2a2a2a',
      color: '#fff',
    },
    button: {
      backgroundColor: '#00bcd4',
      color: 'white',
      padding: '12px 20px', // Reduced padding
      border: 'none',
      fontSize: '14px', // Smaller font size
      borderRadius: '0 10px 10px 0',
      cursor: 'pointer',
    },
    micButton: {
      marginLeft: '8px',
      padding: '12px', // Reduced padding
      backgroundColor: listening ? '#ff4081' : '#424242',
      border: 'none',
      borderRadius: '10px',
      color: '#fff',
      cursor: 'pointer',
    },
    faqButtonContainer: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '8px', // Reduced gap
      marginTop: '10px',
    },
    faqButton: {
      backgroundColor: '#00e5ff',
      color: '#000',
      border: 'none',
      padding: '8px 12px', // Reduced padding
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '13px', // Smaller font size
    },
    typingIndicator: {
      fontSize: '13px',
      color: '#888',
      fontStyle: 'italic',
      paddingTop: '10px',
    },
  };
  

  return (
    <Layout title="Contact - Smart Campus Recruitment System">
      <div style={styles.container}>
        <h1 style={styles.title}>Smart Campus Recruitment Chatbot</h1>
        <div style={styles.chatWindow}>
          {messages.map((msg, idx) => (
            <div key={idx} style={styles.messageWrapper}>
              <div style={msg.sender === 'user' ? styles.userMsg : styles.botMsg}>
                {msg.text}
              </div>
              <div style={{ ...styles.meta, textAlign: msg.sender === 'user' ? 'right' : 'left' }}>
                {msg.sender === 'user' ? 'You' : 'Bot'} • {msg.time}
              </div>
            </div>
          ))}
          {isTyping && (
            <div style={styles.messageWrapper}>
              <div style={styles.botMsg}>
                <span style={styles.typingIndicator}>Bot is typing<span className="dot-animation">...</span></span>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* FAQ Buttons */}
        {!input && (
          <div style={styles.faqButtonContainer}>
            {faqResponses.slice(0, 4).map((faq, idx) => (
              <button key={idx} style={styles.faqButton} onClick={() => setInput(faq.question)}>
                {faq.question}
              </button>
            ))}
          </div>
        )}

        <div style={styles.inputContainer}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask me anything..."
            style={styles.input}
          />
          <button onClick={sendMessage} style={styles.button}>Send</button>
          <button onClick={handleMicClick} style={styles.micButton}>
            {listening ? "Listening..." : "🎤"}
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default Contact;
