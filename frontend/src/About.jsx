import React from "react";


function About() {
  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>About TokenCare</h1>
      <div style={underline}></div>

      <p style={paragraphStyle}>
        TokenCare is a decentralized crowdfunding platform built to support
        individuals facing medical emergencies. Our mission is to make medical
        fundraising secure, transparent, and accessible using blockchain
        technology.
      </p>

      <div style={sectionStyle}>
        <h2>🌍 Our Vision</h2>
        <p>
          We envision a world where financial barriers never prevent someone
          from receiving critical healthcare. By leveraging smart contracts,
          TokenCare ensures that every donation is transparent and secure.
        </p>
      </div>

      <div style={sectionStyle}>
        <h2>🔐 Why Blockchain?</h2>
        <p>
          Traditional crowdfunding platforms lack transparency and control.
          TokenCare uses blockchain smart contracts to automate fund management,
          eliminate fraud risks, and provide real-time transaction visibility.
        </p>
      </div>

      <div style={sectionStyle}>
        <h2>💡 What Makes Us Different?</h2>
        <ul style={{ lineHeight: "1.8" }}>
          <li>✔ Fully transparent donations</li>
          <li>✔ Secure smart contract fund release</li>
          <li>✔ Borderless crypto contributions</li>
          <li>✔ Fast emergency response fundraising</li>
        </ul>
      </div>

      <div style={ctaStyle}>
        <h2>Join the Movement</h2>
        <p>
          Together, we can build a healthcare support system powered by trust,
          technology, and community.
        </p>
      </div>
    </div>
  );
}

/* Styles */

const containerStyle = {
  padding: "120px 10%",
  background: "#f4f6fb",
  minHeight: "100vh",
  color: "#1a1f36"
};

const titleStyle = {
  textAlign: "center",
  fontSize: "40px",
  marginBottom: "10px"
};

const underline = {
  width: "60px",
  height: "3px",
  background: "#00c6ff",
  margin: "15px auto 40px"
};

const paragraphStyle = {
  textAlign: "center",
  maxWidth: "800px",
  margin: "0 auto 60px",
  lineHeight: "1.6",
  fontSize: "18px"
};

const sectionStyle = {
  background: "white",
  padding: "30px",
  borderRadius: "15px",
  boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
  marginBottom: "30px"
};

const ctaStyle = {
  marginTop: "60px",
  textAlign: "center"
};

export default About;