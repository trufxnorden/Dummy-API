const { state } = require('../services/state');

// UpgradeType is declared in index.js.
const typeDefs = `
  extend type Query {
    upgrade: UpgradeType!
  }
`;

function upgrade() {
  return state.upgrade;
}

module.exports = { typeDefs, upgrade };
