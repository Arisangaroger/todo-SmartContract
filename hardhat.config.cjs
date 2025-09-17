
require('dotenv').config();
require("@nomicfoundation/hardhat-toolbox");




module.exports = {
  solidity: "0.8.28",
  networks: {
    hardhat:{},
    sepolia: {
      url: "https://ethereum-sepolia-rpc.publicnode.com",  // Or use Alchemy/Infura RPC URL
      accounts: [process.env.PRIVATE_KEY],
       timeout: 60000,
      
    }
  }
};
