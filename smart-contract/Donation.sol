// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Donation {
    struct Transaction {
        address donor;
        uint256 amount;
        uint256 timestamp;
    }

    Transaction[] public transactions;
    address public owner;
    uint256 public totalDonations;

    constructor() {
        owner = msg.sender;
    }

    function donate() public payable {
        require(msg.value > 0, "Donasi minimal 1 wei");
        totalDonations += msg.value;
        transactions.push(Transaction(msg.sender, msg.value, block.timestamp));
    }

    function getAllTransactions() external view returns (Transaction[] memory) {
        return transactions;
    }

    function getTotalDonations() external view returns (uint256) {
        return totalDonations;
    }

    receive() external payable {
        donate();
    }
}