// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Donation {
    // Variabel state untuk menyimpan total donasi
    uint256 public totalDonations;

    // Fungsi untuk menambah donasi (simulasi write)
    function donate() public payable {
        totalDonations += msg.value;
    }

    // Fungsi untuk membaca total donasi (simulasi read)
    function getTotalDonations() public view returns (uint256) {
        return totalDonations;
    }
}