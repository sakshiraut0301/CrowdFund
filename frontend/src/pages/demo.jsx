import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

function App() {
  const navigate = useNavigate();

  const [walletConnected, setWalletConnected] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [donationAmount, setDonationAmount] = useState("");
  const [error, setError] = useState("");
  const [campaigns, setCampaigns] = useState([]);

  // 🔹 Fetch campaigns from localStorage
  useEffect(() => {
    const storedCampaigns = JSON.parse(localStorage.getItem("campaigns")) || [];
    setCampaigns(storedCampaigns);
  }, []);

  const connectWallet = () => {
  setWalletConnected(true);
  setError("");

  // Save dummy wallet in localStorage (optional but good)
  localStorage.setItem("walletConnected", "true");

  alert("✅ Wallet Connected Successfully!");
};

  const handleDonate = () => {
  if (!walletConnected) {
    setError("❌ Please connect wallet first!");
    return;
  }

  if (!donationAmount || donationAmount <= 0) {
    setError("❌ Enter valid amount");
    return;
  }

  alert("⏳ Processing Transaction...");

  setTimeout(() => {
    const updatedCampaigns = campaigns.map((campaign) => {
      if (campaign.title === selectedCampaign.title) {
        const newRaised =
          Number(campaign.raised || 0) + Number(donationAmount);

        const goal = Number(campaign.goal || 10);

        const progress = ((newRaised / goal) * 100).toFixed(0) + "%";

        return {
          ...campaign,
          raised: newRaised,
          progress: progress,
        };
      }
      return campaign;
    });

    // ✅ Update state
    setCampaigns(updatedCampaigns);

    // ✅ Update localStorage
    localStorage.setItem("campaigns", JSON.stringify(updatedCampaigns));

    alert("✅ Transaction Successful!");
    alert("❤️ Thank you for donating!");

    setSelectedCampaign(null);
    setDonationAmount("");
    setError("");
  }, 1500);
};
  return (
    <>
      {/* 🔥 INTERNAL CSS */}
      <style>{`
        body {
          margin: 0;
          font-family: 'Segoe UI', sans-serif;
          background: #f4f6fb;
        }

        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px 50px;
          background: #1a1f36;
          color: white;
        }

        .logo {
          font-size: 22px;
          font-weight: bold;
          color: #00c6ff;
        }

        .nav-links a {
          margin: 0 15px;
          text-decoration: none;
          color: white;
        }

        .wallet-btn {
          padding: 8px 15px;
          border-radius: 20px;
          border: none;
          background: #00c6ff;
          cursor: pointer;
          color: white;
        }

        .hero {
          background: linear-gradient(135deg, #1a1f36, #2d3561);
          color: white;
          text-align: center;
          padding: 80px 20px;
        }

        .hero h1 {
          font-size: 42px;
          margin-bottom: 10px;
        }

        .hero p {
          color: #ddd;
        }

        .categories {
          display: flex;
          justify-content: center;
          gap: 20px;
          padding: 40px 20px;
          flex-wrap: wrap;
        }

        .category {
          background: white;
          padding: 15px 25px;
          border-radius: 30px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
          cursor: pointer;
        }

        .campaign-section {
          padding: 60px 20px;
          text-align: center;
        }

        .cards {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 20px;
          margin-top: 30px;
        }

        .card {
          background: white;
          width: 300px;
          padding: 20px;
          border-radius: 15px;
          box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        }

        .progress-bar {
          background: #ddd;
          border-radius: 10px;
          overflow: hidden;
          height: 10px;
          margin: 10px 0;
        }

        .progress {
          height: 100%;
          background: #00c6ff;
        }

        .fund-btn {
          margin-top: 10px;
          padding: 8px 15px;
          border-radius: 20px;
          border: none;
          background: #1a1f36;
          color: white;
          cursor: pointer;
        }

        .footer {
          background: #1a1f36;
          color: white;
          text-align: center;
          padding: 20px;
          margin-top: 40px;
        }

        .modal {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0,0,0,0.5);
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .modal-content {
          background: white;
          padding: 25px;
          border-radius: 10px;
          text-align: center;
        }

        .error {
          color: red;
        }
      `}</style>

      {/* Navbar */}
      <div className="navbar">
        <div className="logo">TokenCare</div>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/ExploreCampaign">Explore</Link>
          <Link to="/how-it-works">How It Works</Link>
          <Link to="/about">About</Link>
        </div>

        <Link to="/login">
          <button className="wallet-btn">Login</button>
        </Link>
      </div>

      {/* Hero */}
      <div className="hero">
        <h1>Secure and Transparent Crowdfunding Platform</h1>
        <p>Raise funds securely using blockchain technology.</p>

        <div style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}>
          <button
            onClick={() => navigate("/create-campaign")}
            style={{
              padding: "10px 18px",
              borderRadius: "25px",
              border: "none",
              backgroundColor: "#00c6ff",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer"
            }}
          >
            🚀 Start Fundraising
          </button>
        </div>
      </div>
      {/* Categories */}
      <div className="categories">
        <div className="category" onClick={() => navigate("/medical")}>🏥 Medical</div>
        <div className="category" onClick={() => navigate("/education")}>🎓 Education</div>
        <div className="category" onClick={() => navigate("/environment")}>🌱 Environment</div>
        <div className="category" onClick={() => navigate("/startups")}>🚀 Startups</div>
        <div className="category" onClick={() => navigate("/social")}>❤️ Social Causes</div>
      </div>

      {/* Campaigns */}
      <div className="campaign-section">
        <h2>🔥 Featured Campaigns</h2>

        <div className="cards">
          {campaigns.length === 0 ? (
            <p>No campaigns available</p>
          ) : (
            campaigns.map((campaign, index) => (
              <div className="card" key={index}>
                <h3>{campaign.title}</h3>

                <div className="progress-bar">
                  <div
                    className="progress"
                    style={{ width: campaign.progress || "40%" }}
                  ></div>
                </div>

                <p>
                  Raised: {campaign.raised || 0} ETH of {campaign.goal || 10} ETH
                </p>

                <button
                  className="fund-btn"
                  onClick={() => setSelectedCampaign(campaign)}
                >
                  Fund Now
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Modal */}
      {selectedCampaign && (
        <div className="modal">
          <div className="modal-content">
            <h3>Donate to {selectedCampaign.title}</h3>

            {!walletConnected && (
              <button onClick={connectWallet}>🔗 Connect Wallet</button>
            )}

            {error && <p className="error">{error}</p>}

            <input
              type="number"
              placeholder="Enter ETH"
              value={donationAmount}
              onChange={(e) => setDonationAmount(e.target.value)}
            />

            <br /><br />
            <button onClick={handleDonate}>Confirm Donation</button>
            <br /><br />
            <button onClick={() => setSelectedCampaign(null)}>Cancel</button>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="footer">
        © 2026 TokenCare
      </div>
    </>
  );
}

export default App;