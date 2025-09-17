// generateKey.js
const { Wallet } = require("ethers");

// Generate a random wallet
const wallet = Wallet.createRandom();
console.log("Private Key:", wallet.privateKey); // Includes 0x prefix
console.log("Address:", wallet.address);