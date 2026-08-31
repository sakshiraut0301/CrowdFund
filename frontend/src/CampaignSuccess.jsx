import React from "react";
import { Link } from "react-router-dom";

function CampaignSuccess(){

return(

<div style={{textAlign:"center",padding:"80px"}}>

<h1>🎉 Campaign Created Successfully</h1>

<p>Your fundraising campaign is now live.</p>

<Link to="/explore">
<button>View Campaigns</button>
</Link>

</div>

)

}

export default CampaignSuccess