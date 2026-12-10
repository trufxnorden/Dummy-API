const { state } = require('../services/state');

const typeDefs = `
  type WifiInfo {
    mac: String!
    reliability: String!
    ssid: String!
    status: Int!
  }

  extend type Query {
    wifilist(type: String!): [WifiInfo!]!
  }
`;

function wifilist({ type }) {
  if (!Object.hasOwn(state.wifi, type)) {
    throw new Error(`type must be one of ${Object.keys(state.wifi).join(', ')}.`);
  }
  return state.wifi[type];
}

module.exports = { typeDefs, wifilist };
