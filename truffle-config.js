require("dotenv").config();
const HDWalletProvider = require("@truffle/hdwallet-provider");

const { MNEMONIC, INFURA_PROJECT_ID } = process.env;

module.exports = {
  networks: {
    sepolia: {
      provider: () =>
        new HDWalletProvider(
          MNEMONIC,
          `https://eth-sepolia.g.alchemy.com/v2/${INFURA_PROJECT_ID}`
        ),
      network_id: 11155111,
      gas: 4000000, // Batas gas untuk deploy
      gasPrice: 10000000000, // Set manual ke 10 Gwei agar tidak polling terus
      confirmations: 1, // Cukup 1 konfirmasi agar lebih cepat
      timeoutBlocks: 500,
      skipDryRun: true,
      networkCheckTimeout: 1000000,
    },
  },
  compilers: {
    solc: {
      version: "0.8.21",
    },
  },
};
