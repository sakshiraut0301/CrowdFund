import React, { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

function App2() {
  const location = useLocation();
  const navigate = useNavigate();
  const user = location.state?.user;

  useEffect(() => {
    if (!user) {
      navigate("/");
    }
  }, [user, navigate]);

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="app-container">
      <style>{`
        body {
          margin: 0;
          font-family: 'Segoe UI', sans-serif;
          background: linear-gradient(135deg, #eef2ff, #f8fafc);
        }

        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px 40px;
          background: #1a1f36;
          color: white;
          box-shadow: 0 4px 10px rgba(0,0,0,0.2);
        }

        .logo {
          font-size: 24px;
          font-weight: bold;
          color: #00c6ff;
        }

        .nav-links a {
          margin: 0 12px;
          text-decoration: none;
          color: #d1d5db;
          transition: 0.3s;
        }

        .nav-links a:hover {
          color: #00c6ff;
        }

        .user-section {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .logout-btn {
          padding: 6px 14px;
          border-radius: 20px;
          border: none;
          background: linear-gradient(45deg, #ff4d4d, #ff1a1a);
          color: white;
          cursor: pointer;
          transition: 0.3s;
        }

        .logout-btn:hover {
          transform: scale(1.05);
        }

        .hero {
          text-align: center;
          padding: 60px 20px;
        }

        .hero h1 {
          font-size: 36px;
          color: #1a1f36;
        }

        .hero p {
          color: #6b7280;
          margin-top: 10px;
        }

        .cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
          padding: 40px;
        }

        .card {
          background: white;
          padding: 20px;
          border-radius: 16px;
          box-shadow: 0 6px 15px rgba(0,0,0,0.1);
          transition: 0.3s;
        }

        .card:hover {
          transform: translateY(-5px);
        }

        .card h3 {
          margin-bottom: 10px;
          color: #1a1f36;
        }

        .card p {
          color: #6b7280;
        }

        .footer {
          background: #1a1f36;
          color: white;
          text-align: center;
          padding: 20px;
          margin-top: 40px;
        }
      `}</style>

      {/* Navbar */}
      <div className="navbar">
        <div className="logo">CrowdFund</div>

        <div className="nav-links">
          {/* <Link to="/dashboard">Home</Link> */}
          <Link to="/explore">Explore</Link>
          <Link to="/create-campaign">Start Campaign</Link>
          <Link to="/how-it-works">How It Works</Link>
          <Link to="/about">About</Link>
        </div>

        <div className="user-section">
          <span style={{ color: "#00c6ff" }}>
            Welcome, {user || "User"}
          </span>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="hero">
        <h1>Empowering Crowdfunding</h1>
        <p>Secure, transparent and fast fundraising using digital escrow</p>
      </div>
      <div
  style={{
    display: "flex",
    justifyContent: "center",
    marginTop: "20px"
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
      cursor: "pointer"
    }}
  >
    🚀 Start Fundraising
  </button>
</div>

      {/* Feature Cards */}
      <div className="cards">
        <div className="card">
          <h3>🔐 Secure Payments</h3>
          <p>Funds are protected using blockchain escrow system.</p>
        </div>

        <div className="card">
          <h3>🌍 Global Access</h3>
          <p>Anyone can contribute from anywhere in the world.</p>
        </div>

        <div className="card">
          <h3>⚡ Fast Transactions</h3>
          <p>Quick and efficient fund transfers using smart contracts.</p>
        </div>

        <div className="card">
          <h3>📊 Transparent</h3>
          <p>Track every transaction publicly on blockchain.</p>
        </div>
      </div>

      {/* Footer */}
      <div className="footer">
        © 2026 TokenCare | Logged In as {user || "User"}
      </div>
    </div>
  );
}

export default App2;
