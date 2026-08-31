export const CONTRACT_ABI = [
  "function createCampaign(string,string,uint256) external",
  "function donate(uint256) external payable",
  "function getCampaign(uint256) external view returns (tuple(address owner,string title,string description,uint256 goal,uint256 raised,bool active))",
  "function getCampaignCount() external view returns (uint256)",
  "function withdraw(uint256) external"
];
