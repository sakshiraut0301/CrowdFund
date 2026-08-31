import React, { useEffect, useState } from "react";

function ExploreCampaign() {
  const [campaigns, setCampaigns] = useState([]);
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [donationAmount, setDonationAmount] = useState("");
  const [message, setMessage] = useState("");
  const [walletAddress, setWalletAddress] = useState(null);
  const [loading, setLoading] = useState(false);

  // Load campaigns from localStorage
  useEffect(() => {
    const storedCampaigns =
      JSON.parse(localStorage.getItem("campaigns")) || [];

    const updatedCampaigns = storedCampaigns.map((camp) => {
      const raised = Number(camp.raised || 0);
      const goal = Number(camp.goal || 1);
      const progress =
        goal > 0 ? Math.min((raised / goal) * 100, 100).toFixed(0) + "%" : "0%";

      return {
        ...camp,
        raised: raised,
        donors: camp.donors || [],
        progress: progress,
      };
    });

    setCampaigns(updatedCampaigns);
    localStorage.setItem("campaigns", JSON.stringify(updatedCampaigns));
  }, []);

  // Connect MetaMask wallet
  const connectWallet = async () => {
    if (!window.ethereum) {
      alert("Please install MetaMask first!");
      return;
    }

    try {
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      setWalletAddress(accounts[0]);
      setMessage("");
      alert("✅ Wallet Connected Successfully!");
    } catch (error) {
      console.log(error);
      alert("❌ Wallet connection failed!");
    }
  };

  // Open donation modal
  const openDonateBox = (campaign, index) => {
    setSelectedCampaign({ ...campaign, index });
    setDonationAmount("");
    setMessage("");

    if (!walletAddress) {
      setMessage("❌ Please connect your wallet first!");
    }
  };

  // Close donation modal
  const closeDonateBox = () => {
    setSelectedCampaign(null);
    setDonationAmount("");
    setMessage("");
    setLoading(false);
  };

  // Donation process
  const handleDonate = () => {
    if (!walletAddress) {
      setMessage("❌ Please connect wallet first!");
      return;
    }

    if (!donationAmount || Number(donationAmount) <= 0) {
      setMessage("❌ Please enter a valid donation amount.");
      return;
    }

    setLoading(true);
    setMessage("");

    alert("⏳ Processing Transaction...");

    setTimeout(() => {
      const updatedCampaigns = campaigns.map((campaign, index) => {
        if (index === selectedCampaign.index) {
          const newRaised =
            Number(campaign.raised || 0) + Number(donationAmount);

          const goal = Number(campaign.goal || 1);

          const progress =
            goal > 0
              ? Math.min((newRaised / goal) * 100, 100).toFixed(0) + "%"
              : "0%";

          const updatedDonors = [
            ...(campaign.donors || []),
            {
              walletAddress: walletAddress,
              amount: donationAmount,
              date: new Date().toLocaleString(),
            },
          ];

          return {
            ...campaign,
            raised: newRaised,
            progress: progress,
            donors: updatedDonors,
          };
        }

        return campaign;
      });

      setCampaigns(updatedCampaigns);
      localStorage.setItem("campaigns", JSON.stringify(updatedCampaigns));

      alert("✅ Transaction Successful!");
      alert("❤️ Thank you for donating!");

      setSelectedCampaign(null);
      setDonationAmount("");
      setMessage("");
      setLoading(false);
    }, 1500);
  };

  const shortWallet = walletAddress
    ? `${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}`
    : null;

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Explore Campaigns</h1>

      <div style={styles.walletBox}>
        {walletAddress ? (
          <p style={styles.connectedWallet}>Wallet Connected: {shortWallet}</p>
        ) : (
          <button style={styles.walletBtn} onClick={connectWallet}>
            🔗 Connect Wallet
          </button>
        )}
      </div>

      <div style={styles.grid}>
        {campaigns.length === 0 ? (
          <p style={styles.noCampaign}>No campaigns available</p>
        ) : (
          campaigns.map((camp, index) => {
            const raised = Number(camp.raised || 0);
            const goal = Number(camp.goal || 1);
            const progress = Math.min((raised / goal) * 100, 100);

            return (
              <div key={index} style={styles.card}>
                <h2 style={styles.cardTitle}>{camp.title}</h2>

                <p style={styles.desc}>{camp.description}</p>

                <div style={styles.info}>
                  <p>
                    <b>Category:</b> {camp.category}
                  </p>
                  <p>
                    <b>Creator:</b> {camp.creator}
                  </p>
                </div>

                <div style={styles.info}>
                  <p>
                    <b>Goal:</b> ₹{camp.goal}
                  </p>
                  <p>
                    <b>Deadline:</b> {camp.deadline}
                  </p>
                </div>

                <p>
                  <b>Raised:</b> ₹{raised}
                </p>

                <div style={styles.progressBox}>
                  <div
                    style={{
                      ...styles.progressBar,
                      width: `${progress}%`,
                    }}
                  ></div>
                </div>

                <p style={styles.progressText}>{progress.toFixed(1)}% funded</p>

                <button
                  style={styles.button}
                  onClick={() => openDonateBox(camp, index)}
                >
                  Donate Now
                </button>
              </div>
            );
          })
        )}
      </div>

      {selectedCampaign && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h2 style={styles.modalTitle}>Donate to Campaign</h2>

            <h3>{selectedCampaign.title}</h3>
            <p>{selectedCampaign.description}</p>

            {!walletAddress ? (
              <>
                <p style={styles.error}>Please connect wallet first.</p>

                <button style={styles.walletBtn} onClick={connectWallet}>
                  🔗 Connect Wallet
                </button>
              </>
            ) : (
              <p style={styles.connectedWallet}>
                <b>Wallet:</b> {shortWallet}
              </p>
            )}

            <p>
              <b>Goal:</b> ₹{selectedCampaign.goal}
            </p>

            <p>
              <b>Raised:</b> ₹{campaigns[selectedCampaign.index].raised || 0}
            </p>

            <input
              type="number"
              placeholder="Enter donation amount"
              value={donationAmount}
              onChange={(e) => setDonationAmount(e.target.value)}
              style={styles.input}
            />

            {message && (
              <p
                style={
                  message.includes("❌") ? styles.error : styles.message
                }
              >
                {message}
              </p>
            )}

            <button
              style={styles.donateButton}
              onClick={handleDonate}
              disabled={loading}
            >
              {loading ? "Processing..." : "Confirm Donation"}
            </button>

            <button style={styles.closeButton} onClick={closeDonateBox}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  page: {
    padding: "40px",
    background: "#f5f7fb",
    minHeight: "100vh",
  },

  title: {
    textAlign: "center",
    fontSize: "38px",
    marginBottom: "20px",
    color: "#333",
  },

  walletBox: {
    textAlign: "center",
    marginBottom: "30px",
  },

  walletBtn: {
    padding: "12px 24px",
    background: "#6c63ff",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
  },

  connectedWallet: {
    color: "green",
    fontWeight: "bold",
    fontSize: "16px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))",
    gap: "25px",
  },

  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "15px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
    transition: "0.3s",
  },

  cardTitle: {
    fontSize: "22px",
    marginBottom: "10px",
    color: "#222",
  },

  desc: {
    color: "#555",
    marginBottom: "15px",
  },

  info: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "14px",
    marginBottom: "10px",
    gap: "10px",
  },

  button: {
    width: "100%",
    padding: "10px",
    border: "none",
    borderRadius: "8px",
    background: "#4CAF50",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
    marginTop: "10px",
  },

  noCampaign: {
    textAlign: "center",
    gridColumn: "1 / -1",
    fontSize: "18px",
    color: "#777",
  },

  progressBox: {
    width: "100%",
    height: "10px",
    background: "#ddd",
    borderRadius: "10px",
    overflow: "hidden",
    marginTop: "10px",
  },

  progressBar: {
    height: "100%",
    background: "#4CAF50",
    borderRadius: "10px",
  },

  progressText: {
    fontSize: "13px",
    color: "#555",
    marginTop: "5px",
  },

  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  },

  modal: {
    background: "#fff",
    padding: "30px",
    borderRadius: "15px",
    width: "400px",
    maxWidth: "90%",
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
  },

  modalTitle: {
    textAlign: "center",
    marginBottom: "20px",
  },

  input: {
    width: "100%",
    padding: "12px",
    marginTop: "15px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "16px",
    boxSizing: "border-box",
  },

  donateButton: {
    width: "100%",
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    background: "#4CAF50",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
    marginTop: "15px",
  },

  closeButton: {
    width: "100%",
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    background: "#777",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
    marginTop: "10px",
  },

  message: {
    color: "#2e7d32",
    fontWeight: "bold",
    marginTop: "10px",
  },

  error: {
    color: "red",
    fontWeight: "bold",
    marginTop: "10px",
  },
};

export default ExploreCampaign;