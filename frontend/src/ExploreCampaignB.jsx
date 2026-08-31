import React, { useEffect, useState } from "react";

function ExploreCampaignB() {
  const [campaigns, setCampaigns] = useState([]);

  useEffect(() => {
    try {
      const storedCampaigns = localStorage.getItem("campaigns");

      // ✅ Check if data exists
      if (!storedCampaigns) {
        setCampaigns([]);
        return;
      }

      const parsedData = JSON.parse(storedCampaigns);

      // ✅ Ensure it's an array
      if (Array.isArray(parsedData)) {
        setCampaigns(parsedData);
      } else {
        setCampaigns([]);
      }

    } catch (error) {
      console.error("Error reading campaigns:", error);

      // ✅ Remove corrupted data (IMPORTANT)
      localStorage.removeItem("campaigns");

      setCampaigns([]);
    }
  }, []);

  const deleteCampaign = (index) => {
    const updatedCampaigns = campaigns.filter((_, i) => i !== index);
    setCampaigns(updatedCampaigns);
    localStorage.setItem("campaigns", JSON.stringify(updatedCampaigns));
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Explore Campaigns</h1>

      {/* ✅ Fallback UI */}
      {campaigns.length === 0 ? (
        <p style={{ textAlign: "center" }}>No campaigns found 🚫</p>
      ) : (
        <div style={styles.grid}>
          {campaigns.map((camp, index) => (
            <div key={index} style={styles.card}>
              <h2 style={styles.cardTitle}>{camp?.title || "No Title"}</h2>

              <p style={styles.desc}>
                {camp?.description || "No Description"}
              </p>

              <p><b>Category:</b> {camp?.category || "N/A"}</p>
              <p><b>Creator:</b> {camp?.creator || "Unknown"}</p>
              <p><b>Goal:</b> {"₹"}{camp?.goal || 0}</p>
              <p><b>Deadline:</b> {camp?.deadline || "N/A"}</p>

              <div style={styles.buttonGroup}>
                <button style={styles.viewBtn}>View</button>

                <button
                  style={styles.deleteBtn}
                  onClick={() => deleteCampaign(index)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  page: {
    padding: "40px",
    background: "#f5f7fb",
    minHeight: "100vh"
  },
  title: {
    textAlign: "center",
    fontSize: "35px",
    marginBottom: "30px"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))",
    gap: "20px"
  },
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
  },
  cardTitle: {
    fontSize: "22px",
    marginBottom: "10px"
  },
  desc: {
    marginBottom: "10px",
    color: "#555"
  },
  buttonGroup: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "15px"
  },
  viewBtn: {
    padding: "8px 14px",
    border: "none",
    borderRadius: "6px",
    background: "#4CAF50",
    color: "white",
    cursor: "pointer"
  },
  deleteBtn: {
    padding: "8px 14px",
    border: "none",
    borderRadius: "6px",
    background: "#ff4d4d",
    color: "white",
    cursor: "pointer"
  }
};

export default ExploreCampaignB;