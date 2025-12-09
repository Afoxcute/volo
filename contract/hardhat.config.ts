require('dotenv').config();
require("@nomicfoundation/hardhat-toolbox");

module.exports = {
  solidity: {
    version: "0.8.26",
    settings: {
      evmVersion: "london"
    }
  },
  networks: {
    arbitrumSepolia: {
      url: "https://sepolia-rollup.arbitrum.io/rpc",
      accounts: [process.env.YOUR_PRIVATE_KEY],
      chainId: 421614,
      gasPrice: 1000000000, // 1 gwei
      gas: 2100000,
      timeout: 60000
    }
  },
};
