// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract RewardToken is ERC20 {
    address public owner;

    constructor() ERC20("CrowdToken", "CTK") {
        owner = msg.sender;
        _mint(msg.sender, 100000 * 10 ** decimals());
    }

    function mint(address to, uint amount) external {
        require(msg.sender == owner, "Not authorized");
        _mint(to, amount);
    }
}
