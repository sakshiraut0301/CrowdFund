import React from "react";
import { useParams, Link } from "react-router-dom";

function CampaignDetails(){

const {id} = useParams();

return(

<div style={{padding:"40px"}}>

<h1>Campaign #{id}</h1>

<h2>Help Riya Fight Cancer</h2>

<p>
Riya is suffering from cancer and needs urgent chemotherapy treatment.
Your donation can save her life.
</p>

<p>Goal: 10 ETH</p>
<p>Raised: 6.5 ETH</p>

<Link to="/donate">
<button>Donate Now</button>
</Link>

</div>

)

}

export default CampaignDetails