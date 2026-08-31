import React from "react";
import { Link } from "react-router-dom";

function Explore(){

const campaigns = [
{
id:1,
title:"Help Riya Fight Cancer",
raised:"6.5",
goal:"10"
},
{
id:2,
title:"Emergency Heart Surgery",
raised:"4",
goal:"10"
}
]

return(

<div style={{padding:"40px"}}>

<h1>Explore Campaigns</h1>

{campaigns.map((c)=>(
<div key={c.id} style={{
border:"1px solid #ddd",
padding:"20px",
margin:"20px",
borderRadius:"10px"
}}>

<h3>{c.title}</h3>

<p>Raised {c.raised} ETH of {c.goal} ETH</p>

<Link to={`/campaign/${c.id}`}>
<button>View Details</button>
</Link>

</div>
))}

</div>

)

}

export default Explore