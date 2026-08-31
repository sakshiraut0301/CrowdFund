import React, { useState } from "react";

function Donate(){

const [amount,setAmount] = useState("");

const donate = ()=>{

alert(`Donation Successful: ${amount} ETH`);

}

return(

<div style={{padding:"40px"}}>

<h1>Donate to Campaign</h1>

<input
type="number"
placeholder="Enter ETH"
value={amount}
onChange={(e)=>setAmount(e.target.value)}
/>

<br/><br/>

<button onClick={donate}>
Donate
</button>

</div>

)

}

export default Donate