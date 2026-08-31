import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useWallet } from "./hooks/useWallet";

function App() {
  const navigate = useNavigate();

  // ✅ New wallet hook from new App.jsx
  const { account, error: walletError, connectWallet } = useWallet();

  // ✅ Old donation states
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [donationAmount, setDonationAmount] = useState("");
  const [txError, setTxError] = useState("");
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(false);

  // ✅ Load Featured Campaigns from localStorage like old App.jsx
  useEffect(() => {
    const storedCampaigns =
      JSON.parse(localStorage.getItem("campaigns")) || [];

    setCampaigns(storedCampaigns);
  }, []);

  // ✅ Short wallet address
  const shortAddress = account
    ? `${account.slice(0, 6)}...${account.slice(-4)}`
    : null;

  // ✅ Old donation process, but wallet connection uses new useWallet account
  const handleDonate = () => {
    if (!account) {
      setTxError("❌ Please connect wallet first!");
      return;
    }

    if (!donationAmount || Number(donationAmount) <= 0) {
      setTxError("❌ Enter a valid amount");
      return;
    }

    setLoading(true);
    setTxError("");

    alert("⏳ Processing Transaction...");

    setTimeout(() => {
      const updatedCampaigns = campaigns.map((campaign) => {
        if (campaign.title === selectedCampaign.title) {
          const newRaised =
            Number(campaign.raised || 0) + Number(donationAmount);

          const goal = Number(campaign.goal || 10);

          const progress =
            goal > 0
              ? Math.min((newRaised / goal) * 100, 100).toFixed(0) + "%"
              : "0%";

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
      setTxError("");
      setLoading(false);
    }, 1500);
  };

  return (
    <>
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
          font-weight: 500;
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
          transition: 0.3s;
        }

        .category:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.15);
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
          text-align: left;
        }

        .card h3 {
          color: #1a1f36;
          margin-bottom: 10px;
        }

        .card p {
          color: #555;
          font-size: 14px;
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
          transition: width 0.4s ease;
        }

        .fund-btn {
          margin-top: 10px;
          padding: 8px 15px;
          border-radius: 20px;
          border: none;
          background: #1a1f36;
          color: white;
          cursor: pointer;
          font-weight: 500;
        }

        .fund-btn:disabled {
          background: #888;
          cursor: not-allowed;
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
          z-index: 999;
        }

        .modal-content {
          background: white;
          padding: 25px;
          border-radius: 12px;
          text-align: center;
          min-width: 320px;
          box-shadow: 0 8px 25px rgba(0,0,0,0.2);
        }

        .modal-content h3 {
          color: #1a1f36;
          margin-bottom: 15px;
        }

        .modal-content input {
          width: 90%;
          padding: 10px;
          border-radius: 8px;
          border: 1px solid #ccc;
          margin-top: 12px;
        }

        .error {
          color: red;
          margin-top: 10px;
          font-size: 14px;
        }

        .success-wallet {
          color: green;
          font-size: 14px;
          margin-top: 10px;
        }
      `}</style>

      {/* Navbar */}
      <div className="navbar">
        <div className="logo">CrowdFund</div>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/ExploreCampaign">Explore</Link>
          <Link to="/how-it-works">How It Works</Link>
          <Link to="/about">About</Link>
        </div>

        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          {/* Login Button */}
          <Link to="/login">
            <button className="wallet-btn">Login</button>
          </Link>

          {/* Wallet Button */}
          {account ? (
            <span className="wallet-btn">{shortAddress}</span>
          ) : (
            <button className="wallet-btn" onClick={connectWallet}>
              Connect Wallet
            </button>
          )}
        </div>
      </div>

      {/* Hero */}
      <div className="hero">
        <h1>Secure and Transparent Crowdfunding Platform</h1>
        <p>Raise funds securely using blockchain technology.</p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "20px",
          }}
        >
          <button
            onClick={() => navigate("/create-campaign")}
            style={{
              padding: "10px 18px",
              borderRadius: "25px",
              border: "none",
              backgroundColor: "#00c6ff",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            🚀 Start Fundraising
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="categories">
        <div className="category" onClick={() => navigate("/medical")}>
          🏥 Medical
        </div>
        <div className="category" onClick={() => navigate("/education")}>
          🎓 Education
        </div>
        <div className="category" onClick={() => navigate("/environment")}>
          🌱 Environment
        </div>
        <div className="category" onClick={() => navigate("/startups")}>
          🚀 Startups
        </div>
        <div className="category" onClick={() => navigate("/social")}>
          ❤️ Social Causes
        </div>
      </div>

      {/* Featured Campaigns from old App.jsx */}
      <div className="campaign-section">
        <h2>🔥 Featured Campaigns</h2>

        {walletError && <p className="error">{walletError}</p>}
        {txError && <p className="error">{txError}</p>}

        <div className="cards">
          {campaigns.length === 0 ? (
            <p>No campaigns available</p>
          ) : (
            campaigns.map((campaign, index) => (
              <div className="card" key={index}>
                <h3>{campaign.title}</h3>

                {campaign.description && <p>{campaign.description}</p>}

                <div className="progress-bar">
                  <div
                    className="progress"
                    style={{
                      width: campaign.progress || "40%",
                    }}
                  ></div>
                </div>

                <p>
                  Raised: {campaign.raised || 0} ETH of{" "}
                  {campaign.goal || 10} ETH
                </p>

                <button
                  className="fund-btn"
                  onClick={() => {
                    setSelectedCampaign(campaign);
                    setTxError("");
                    setDonationAmount("");
                  }}
                >
                  Fund Now
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Old Donation Modal Process */}
      {selectedCampaign && (
        <div className="modal">
          <div className="modal-content">
            <h3>Donate to {selectedCampaign.title}</h3>

            {!account ? (
              <>
                <p className="error">
                  Please connect your wallet before donation.
                </p>

                <button className="wallet-btn" onClick={connectWallet}>
                  🔗 Connect Wallet
                </button>
              </>
            ) : (
              <p className="success-wallet">
                Wallet Connected: {shortAddress}
              </p>
            )}

            {txError && <p className="error">{txError}</p>}

            <input
              type="number"
              placeholder="Enter ETH"
              value={donationAmount}
              onChange={(e) => setDonationAmount(e.target.value)}
            />

            <br />
            <br />

            <button
              className="fund-btn"
              onClick={handleDonate}
              disabled={loading}
            >
              {loading ? "Processing..." : "Confirm Donation"}
            </button>

            <br />
            <br />

            <button
              className="fund-btn"
              onClick={() => {
                setSelectedCampaign(null);
                setDonationAmount("");
                setTxError("");
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="footer">© 2026 TokenCare</div>
    </>
  );
}

export default App;