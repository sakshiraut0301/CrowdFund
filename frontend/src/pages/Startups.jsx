import React, { useState } from "react";

function Startups() {
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [donationAmount, setDonationAmount] = useState("");
  const [walletConnected, setWalletConnected] = useState(false);
  const [error, setError] = useState("");

  const [campaigns, setCampaigns] = useState([
    {
      id: 1,
      title: "AI Health Assistant",
      founder: "Rahul Sharma",
      category: "HealthTech",
      desc: "AI-powered assistant for early disease detection.",
      raised: 12,
      goal: 25,
      investors: 45
    },
    {
      id: 2,
      title: "Eco Packaging Startup",
      founder: "Priya Mehta",
      category: "Sustainability",
      desc: "Biodegradable packaging to reduce plastic waste.",
      raised: 8,
      goal: 20,
      investors: 30
    },
    {
      id: 3,
      title: "EdTech Learning App",
      founder: "Aman Verma",
      category: "Education",
      desc: "Interactive platform for skill-based learning.",
      raised: 15,
      goal: 30,
      investors: 60
    },
    {
      id: 4,
      title: "Blockchain Voting System",
      founder: "Neha Singh",
      category: "Blockchain",
      desc: "Secure decentralized voting platform.",
      raised: 10,
      goal: 22,
      investors: 40
    },
    {
      id: 5,
      title: "Smart Farming IoT",
      founder: "Karan Patel",
      category: "AgriTech",
      desc: "IoT devices for efficient farming solutions.",
      raised: 6,
      goal: 18,
      investors: 25
    }
  ]);

  // 🔗 Connect Wallet
  const connectWallet = () => {
    setWalletConnected(true);
    setError("");
    alert("Wallet Connected ✅");
  };

  // 💰 Donate
  const handleDonate = () => {
    if (!walletConnected) {
      setError("❌ Please connect wallet first!");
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
          raised: c.raised + parseFloat(donationAmount),
          investors: c.investors + 1
        };
      }
      return c;
    });

    setCampaigns(updated);
    setSelectedCampaign(null);
    setDonationAmount("");
    setError("");
    alert("🚀 Investment Successful!");
  };

  return (
    <div className="startup-container">

      {/* HEADER */}
      <div className="header">
        <h1>🚀 Startup Crowdfunding</h1>
        <button onClick={connectWallet}>
          {walletConnected ? "✅ Connected" : "🔗 Connect Wallet"}
        </button>
      </div>

      {/* HERO */}
      <div className="hero">
        <h2>Invest in the Future 💡</h2>
        <p>Support innovative startups and become an early investor.</p>
      </div>

      {/* CARDS */}
      <div className="cards">
        {campaigns.map((c) => {
          const percent = (c.raised / c.goal) * 100;

          return (
            <div className="card" key={c.id}>
              <h3>{c.title}</h3>

              <p><strong>Founder:</strong> {c.founder}</p>
              <p><strong>Category:</strong> {c.category}</p>
              <p>{c.desc}</p>

              <div className="progress-bar">
                <div
                  className="progress"
                  style={{ width: `${percent}%` }}
                ></div>
              </div>

              <p><strong>{c.raised} ETH</strong> / {c.goal} ETH</p>
              <p>👥 {c.investors} investors</p>

              <button onClick={() => setSelectedCampaign(c)}>
                Invest Now
              </button>
            </div>
          );
        })}
      </div>

      {/* MODAL */}
      {selectedCampaign && (
        <div className="modal">
          <div className="modal-content">
            <h2>Invest in {selectedCampaign.title}</h2>

            {error && <p className="error">{error}</p>}

            <input
              type="number"
              placeholder="Enter ETH amount"
              value={donationAmount}
              onChange={(e) => setDonationAmount(e.target.value)}
            />

            <button onClick={handleDonate}>Confirm Investment</button>
            <button onClick={() => setSelectedCampaign(null)}>Cancel</button>
          </div>
        </div>
      )}

      {/* INFO */}
      <div className="info">
        <h2>Why Invest?</h2>
        <p>✔ Early access to innovative startups</p>
        <p>✔ Transparent blockchain investments</p>
        <p>✔ High growth potential</p>
      </div>

      {/* FOOTER */}
      <div className="footer">
        <h2>Startup Funding Platform</h2>
        <p>Empowering entrepreneurs through decentralized funding.</p>

        <div className="footer-grid">
          <div>
            <h4>Categories</h4>
            <p>Medical</p>
            <p>Education</p>
            <p>Startups</p>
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

        .hero {
          text-align: center;
          padding: 50px;
          background: linear-gradient(135deg, #ff7e5f, #feb47b);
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
          width: 300px;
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
          background: #ff7e5f;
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
        }
      `}</style>
    </div>
  );
}

export default Startups;