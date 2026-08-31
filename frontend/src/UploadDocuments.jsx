import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function UploadDocuments() {
  const navigate = useNavigate();

  const [documents, setDocuments] = useState({
    idProof: null,
    campaignImage: null,
  });

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setDocuments({
      ...documents,
      [name]: files[0],
    });
  };

  const handleNext = (e) => {
    e.preventDefault();
    alert("Documents uploaded successfully!");
    navigate("/review-campaign");
  };

  return (
    <div style={{ padding: "40px", maxWidth: "500px", margin: "auto" }}>
      <h2>Upload Campaign Documents</h2>

      <form onSubmit={handleNext}>
        <div style={{ marginBottom: "15px" }}>
          <label>ID Proof:</label>
          <br />
          <input
            type="file"
            name="idProof"
            onChange={handleFileChange}
            required
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Campaign Image:</label>
          <br />
          <input
            type="file"
            name="campaignImage"
            onChange={handleFileChange}
            required
          />
        </div>

        <button
          type="submit"
          style={{
            padding: "10px 20px",
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Next
        </button>
      </form>
    </div>
  );
}

export default UploadDocuments;