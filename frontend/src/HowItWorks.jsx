function HowItWorks() {
  return (
    <div style={{
      padding: "120px 10%",
      background: "#f4f6fb",
      minHeight: "100vh",
      color: "#1a1f36"
    }}>
      
      <h1 style={{
        textAlign: "center",
        fontSize: "40px",
        marginBottom: "10px"
      }}>
        How TokenCare Works
      </h1>

      <p style={{
        textAlign: "center",
        color: "#555",
        marginBottom: "60px"
      }}>
        A secure and transparent blockchain-powered crowdfunding system.
      </p>

      {/* Step 1 */}
      <div style={cardStyle}>
        <h2>1️⃣ Create Campaign</h2>
        <p>
          Users create a medical fundraising campaign by submitting patient details,
          documents, and funding goal. After verification, the campaign goes live.
        </p>
      </div>

      {/* Step 2 */}
      <div style={cardStyle}>
        <h2>2️⃣ Smart Contract Deployment</h2>
        <p>
          A blockchain smart contract is automatically deployed to manage funds.
          This ensures security and prevents misuse.
        </p>
      </div>

      {/* Step 3 */}
      <div style={cardStyle}>
        <h2>3️⃣ Donors Contribute</h2>
        <p>
          Donors connect their crypto wallet and fund the campaign.
          Every transaction is recorded transparently on blockchain.
        </p>
      </div>

      {/* Step 4 */}
      <div style={cardStyle}>
        <h2>4️⃣ Secure Fund Release</h2>
        <p>
          When the funding goal or milestone is reached,
          the smart contract releases funds securely to the beneficiary.
        </p>
      </div>

      {/* CTA */}
      <div style={{
        marginTop: "60px",
        textAlign: "center"
      }}>
        <button style={{
          padding: "15px 30px",
          borderRadius: "30px",
          border: "none",
          background: "#00c6ff",
          fontSize: "16px",
          fontWeight: "bold",
          cursor: "pointer"
        }}>
          Start Your Campaign
        </button>
      </div>

    </div>
  );
}

const cardStyle = {
  background: "white",
  padding: "30px",
  borderRadius: "15px",
  boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
  marginBottom: "30px"
};

export default HowItWorks;