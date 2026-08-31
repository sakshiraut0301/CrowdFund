import React, { useState } from "react";

function Medical() {
  const [filter, setFilter] = useState("all");
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [donationAmount, setDonationAmount] = useState("");
  const [walletConnected, setWalletConnected] = useState(false);
  const [error, setError] = useState("");

  const [campaigns, setCampaigns] = useState([
    {
      id: 1,
      title: "Help Riya Fight Cancer",
      desc: "Urgent chemotherapy needed.",
      raised: 6.5,
      goal: 10,
      donors: 120,
      urgent: true
    },
    {
      id: 2,
      title: "Heart Surgery for Rahul",
      desc: "Immediate surgery required.",
      raised: 4,
      goal: 10,
      donors: 80,
      urgent: false
    }
  ]);

  const filtered =
    filter === "all"
      ? campaigns
      : campaigns.filter(c => (filter === "urgent" ? c.urgent : !c.urgent));

  // 🔗 Simulate Wallet Connection
  const connectWallet = () => {
    setWalletConnected(true);
    setError("");
    alert("Wallet Connected Successfully ✅");
  };

  // 💰 Handle Donation
  const handleDonate = () => {
    if (!walletConnected) {
      setError("❌ Please connect your wallet first!");
      return;
    }

    if (!donationAmount || donationAmount <= 0) {
      setError("❌ Enter valid amount");
      return;
    }

    const updated = campaigns.map(c => {
      if (c.id === selectedCampaign.id) {
        return {
          ...c,
          raised: parseFloat(c.raised) + parseFloat(donationAmount),
          donors: c.donors + 1
        };
      }
      return c;
    });

    setCampaigns(updated);
    setSelectedCampaign(null);
    setDonationAmount("");
    setError("");
    alert("🎉 Donation Successful!");
  };

  return (
    <div className="medical-container">

      {/* HEADER */}
      <div className="header">
        <h1>🏥 Medical Crowdfunding</h1>
        <button onClick={connectWallet}>
          {walletConnected ? "✅ Wallet Connected" : "🔗 Connect Wallet"}
        </button>
      </div>

      {/* HERO */}
      <div className="hero">
        <h2>Save Lives with Your Contribution ❤️</h2>
        <p>
          Support verified medical campaigns using secure blockchain-based donations.
        </p>
      </div>

      {/* FILTER */}
      <div className="filters">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("urgent")}>🚨 Urgent</button>
        <button onClick={() => setFilter("normal")}>Normal</button>
      </div>

      {/* CAMPAIGNS */}
      <div className="cards">
        {filtered.map((c) => {
          const percent = (c.raised / c.goal) * 100;

          return (
            <div className="card" key={c.id}>
              {c.urgent && <span className="badge">Urgent</span>}

              <h3>{c.title}</h3>
              <p>{c.desc}</p>

              <div className="progress-bar">
                <div
                  className="progress"
                  style={{ width: `${percent}%` }}
                ></div>
              </div>

              <p><strong>{c.raised} ETH</strong> / {c.goal} ETH</p>
              <p>👥 {c.donors} donors</p>

              <button onClick={() => setSelectedCampaign(c)}>
                Donate Now
              </button>
            </div>
          );
        })}
      </div>

      {/* MODAL */}
      {selectedCampaign && (
        <div className="modal">
          <div className="modal-content">
            <h2>Donate to {selectedCampaign.title}</h2>

            {error && <p className="error">{error}</p>}

            <input
              type="number"
              placeholder="Enter ETH amount"
              value={donationAmount}
              onChange={(e) => setDonationAmount(e.target.value)}
            />

            <button onClick={handleDonate}>Confirm Donation</button>
            <button onClick={() => setSelectedCampaign(null)}>Cancel</button>
          </div>
        </div>
      )}

      {/* EXTRA INFO SECTION */}
      <div className="info">
        <h2>How It Works</h2>
        <p>1. Connect your crypto wallet</p>
        <p>2. Choose a campaign</p>
        <p>3. Donate securely using blockchain</p>
        <p>4. Track impact in real-time</p>
      </div>

      {/* FOOTER */}
      <div className="footer">
        <h2>About Our Platform</h2>
        <p>
          We provide a decentralized crowdfunding platform where donors can
          contribute transparently using blockchain technology.
        </p>

        <div className="footer-grid">
          <div>
            <h4>Categories</h4>
            <p>Medical</p>
            <p>Education</p>
            <p>Environment</p>
          </div>

          <div>
            <h4>Contact</h4>
            <p>Email: support@crowdfund.com</p>
            <p>Phone: +91 9876543210</p>
          </div>

          <div>
            <h4>Follow Us</h4>
            <p>Instagram</p>
            <p>LinkedIn</p>
          </div>
        </div>

        <p className="copyright">
          © 2026 Crowdfunding DApp | All Rights Reserved
        </p>
      </div>

      {/* CSS */}
      <style>{`
        .header {
          display: flex;
          justify-content: space-between;
          padding: 20px;
          background: #1a1f36;
          color: white;
        }

        .header button {
          padding: 10px;
          border-radius: 10px;
          border: none;
          cursor: pointer;
        }

        .hero {
          text-align: center;
          padding: 50px;
          background: linear-gradient(135deg, #2d3561, #1a1f36);
          color: white;
        }

        .filters {
          text-align: center;
          margin: 20px;
        }

        .filters button {
          margin: 5px;
          padding: 8px 15px;
          border-radius: 20px;
          border: none;
          background: #1a1f36;
          color: white;
        }

        .cards {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 20px;
          padding: 20px;
        }

        .card {
          width: 280px;
          background: white;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
        }

        .progress-bar {
          height: 10px;
          background: #ddd;
          border-radius: 10px;
        }

        .progress {
          height: 100%;
          background: #00c6ff;
          border-radius: 10px;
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
          padding: 30px;
          border-radius: 10px;
          text-align: center;
        }

        .error {
          color: red;
        }

        .info {
          text-align: center;
          padding: 40px;
          background: #f4f6fb;
        }

        .footer {
          background: #1a1f36;
          color: white;
          padding: 40px;
        }

        .footer-grid {
          display: flex;
          justify-content: space-around;
          margin-top: 20px;
        }

        .footer p {
          margin: 5px 0;
        }

        .copyright {
          text-align: center;
          margin-top: 20px;
          font-size: 14px;
        }
      `}</style>
    </div>
  );
}

export default Medical;