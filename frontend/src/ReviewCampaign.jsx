import React from "react";
import { useNavigate } from "react-router-dom";

function ReviewCampaign() {
  const navigate = useNavigate();

  const handlePublish = () => {
    alert("Campaign submitted successfully!");
    navigate("/dashboard");
  };

  return (
    <div style={{ padding: "40px", maxWidth: "600px", margin: "auto" }}>
      <h2>Review Your Campaign</h2>

      <div style={{ marginTop: "20px" }}>
        <p><strong>Title:</strong> Sample Campaign</p>
        <p><strong>Description:</strong> This is a crowdfunding campaign.</p>
        <p><strong>Goal Amount:</strong> 10 ETH</p>
        <p><strong>Duration:</strong> 30 Days</p>
      </div>

      <div style={{ marginTop: "30px" }}>
        <button
          onClick={() => navigate(-1)}
          style={{
            padding: "10px 20px",
            marginRight: "10px",
            border: "none",
            backgroundColor: "#888",
            color: "white",
            cursor: "pointer",
          }}
        >
          Back
        </button>

        <button
          onClick={handlePublish}
          style={{
            padding: "10px 20px",
            border: "none",
            backgroundColor: "#4CAF50",
            color: "white",
            cursor: "pointer",
          }}
        >
          Publish Campaign
        </button>
      </div>
    </div>
  );
}

export default ReviewCampaign;