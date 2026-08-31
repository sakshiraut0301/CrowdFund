import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateCampaign() {

  const navigate = useNavigate();

  const [campaign, setCampaign] = useState({
    title: "",
    description: "",
    goal: "",
    category: "",
    deadline: "",
    image: "",
    creator: ""
  });

  const handleChange = (e) => {
    setCampaign({
      ...campaign,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newCampaign = {
      ...campaign,
      id: Date.now(),
      raised: 0
    };

    const existingCampaigns =
      JSON.parse(localStorage.getItem("campaigns")) || [];

    existingCampaigns.push(newCampaign);

    localStorage.setItem("campaigns", JSON.stringify(existingCampaigns));

    alert("Campaign Created Successfully!");

    navigate("/ExploreCampaign");
  };

  return (
    <div style={styles.page}>

      <div style={styles.card}>

        <h2 style={styles.heading}>Start Your Fundraising Campaign</h2>

        <form onSubmit={handleSubmit} style={styles.form}>

          <input
            style={styles.input}
            type="text"
            name="title"
            placeholder="Campaign Title"
            onChange={handleChange}
            required
          />

          <textarea
            style={styles.textarea}
            name="description"
            placeholder="Campaign Description"
            onChange={handleChange}
            required
          />

          <input
            style={styles.input}
            type="number"
            name="goal"
            placeholder="Funding Goal (₹)"
            onChange={handleChange}
            required
          />

          <input
            style={styles.input}
            type="text"
            name="creator"
            placeholder="Creator Name"
            onChange={handleChange}
            required
          />

          <select
            style={styles.input}
            name="category"
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option>Medical</option>
            <option>Education</option>
            <option>Startup</option>
            <option>Charity</option>
            <option>Emergency</option>
          </select>

          <input
            style={styles.input}
            type="date"
            name="deadline"
            onChange={handleChange}
            required
          />

          <input
            style={styles.input}
            type="text"
            name="image"
            placeholder="Campaign Image URL"
            onChange={handleChange}
          />

          <button style={styles.button}>
            Launch Campaign 🚀
          </button>

        </form>

      </div>
    </div>
  );
}

export default CreateCampaign;



const styles = {

  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#192661"
  },

  card: {
    width: "420px",
    padding: "30px",
    borderRadius: "15px",
    background: "white",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
  },

  heading: {
    textAlign: "center",
    marginBottom: "20px"
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },

  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc"
  },

  textarea: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    height: "80px"
  },

  button: {
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    background: "#0742f3",
    color: "white",
    fontSize: "16px",
    cursor: "pointer"
  }

};