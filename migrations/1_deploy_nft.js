const UMYNFT = artifacts.require("UMYNFT");

module.exports = function (deployer) {
  deployer.deploy(UMYNFT);
};
