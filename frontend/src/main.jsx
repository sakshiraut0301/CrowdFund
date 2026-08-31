import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "./App";
import Login from "./Login";
import App2 from "./App2";
import About from "./About";
import HowItWorks from "./HowItWorks";
import ExploreCampaign from "./ExploreCampaign";
import ExploreCampaignB from "./ExploreCampaignB";
import CreateCampaign from "./CreateCampaign";
import UploadDocuments from "./UploadDocuments";
import ReviewCampaign from "./ReviewCampaign";
import Medical from "./pages/Medical";
import Education from "./pages/Education";
import Environment from "./pages/Environment";
import Startups from "./pages/Startups";
import Social from "./pages/Social";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<App2 />} />

      <Route path="/about" element={<About />} />
      <Route path="/how-it-works" element={<HowItWorks />} />

      <Route path="/explorecampaign" element={<ExploreCampaign />} />
      <Route path="/explore" element={<ExploreCampaignB />} />

      <Route path="/create-campaign" element={<CreateCampaign />} />
      <Route path="/upload-documents" element={<UploadDocuments />} />
      <Route path="/review-campaign" element={<ReviewCampaign />} />

      <Route path="/Medical" element={<Medical />} />
      <Route path="/Education" element={<Education />} />
      <Route path="/Environment" element={<Environment />} />
      <Route path="/Startups" element={<Startups />} />
      <Route path="/social" element={<Social />} />
    </Routes>
  </BrowserRouter>
);