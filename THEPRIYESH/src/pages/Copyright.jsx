import React from "react";

const Copyright = () => {
  const year = new Date().getFullYear();

  const styles = {
    parent:{
     padding:"0 2rem",
     

    },
    container: {
      maxWidth: "1250px",
      margin: "0 auto",
      padding: "40px 20px",
      textAlign: "left",
      color: "#222",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      lineHeight: 1.6,
      backgroundColor: "#f9f9f9",
      borderRadius: "12px",
      boxShadow: "0 0 10px rgba(0,0,0,0.05)",
    },
    heading: {
      fontSize: "2rem",
      marginBottom: "20px",
      color: "#333",
    },
    paragraph: {
      fontSize: "1rem",
      marginBottom: "15px",
    },
  };

  return (
    <div style={styles.parent}>
    <div style={styles.container}>
      <h1 style={styles.heading}>Copyright Notice</h1>
      <p style={styles.paragraph}>
        &copy; {year} LUKASHA. All rights reserved.
      </p>

      <p style={styles.paragraph}>
        This website and its content is owned by LUKASHA and protected under international copyright laws.
        You may not copy, reproduce, distribute, or use any content from this site without explicit written permission.
      </p>

      <p style={styles.paragraph}>
        For any copyright-related queries or permission requests, please contact us at: 
        <strong> ruke9998@gmail.com</strong>
      </p>
    </div>
    </div>
  );
};

export default Copyright;
