const { state } = require('../services/state');

const typeDefs = `
  type WidebandStatus {
    band12: Int!
    band14: Int!
    band15: Int!
    band18: Int!
    band24: Int!
    band4: Int!
    band58: Int!
    band9: Int!
  }

  extend type Query {
    widebandJammer(directional: Boolean): WidebandStatus!
  }
`;

function widebandJammer({ directional }) {
  return state.wideband[directional ? 'directional' : 'omni'];
}

module.exports = { typeDefs, widebandJammer };
