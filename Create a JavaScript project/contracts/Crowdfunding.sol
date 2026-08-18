// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

interface IRewardToken {
    function mint(address to, uint amount) external;
}

contract Crowdfunding {
    struct Campaign {
        address creator;
        uint goal;
        uint deadline;
        uint raised;
        bool completed;
    }

    uint public campaignCount;
    mapping(uint => Campaign) public campaigns;
    mapping(uint => mapping(address => uint)) public contributions;

    IRewardToken public token;

    constructor(address tokenAddress) {
        token = IRewardToken(tokenAddress);
    }

    function createCampaign(uint _goal, uint _duration) public {
        campaignCount++;
        campaigns[campaignCount] = Campaign(
            msg.sender,
            _goal,
            block.timestamp + _duration,
            0,
            false
        );
    }

    function contribute(uint _id) public payable {
        Campaign storage campaign = campaigns[_id];
        require(block.timestamp < campaign.deadline, "Campaign ended");

        campaign.raised += msg.value;
        contributions[_id][msg.sender] += msg.value;

        token.mint(msg.sender, msg.value / 1e15);
    }

    function withdraw(uint _id) public {
        Campaign storage campaign = campaigns[_id];
        require(msg.sender == campaign.creator, "Not creator");
        require(campaign.raised >= campaign.goal, "Goal not met");

        campaign.completed = true;
        payable(msg.sender).transfer(campaign.raised);
    }

    function refund(uint _id) public {
        Campaign storage campaign = campaigns[_id];
        require(block.timestamp > campaign.deadline, "Campaign ongoing");
        require(campaign.raised < campaign.goal, "Goal met");

        uint amount = contributions[_id][msg.sender];
        contributions[_id][msg.sender] = 0;
        payable(msg.sender).transfer(amount);
    }
}
