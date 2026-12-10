const { state } = require('../services/state');

const typeDefs = `
  extend type Query {
    whitelist: [Whitelist!]!
  }

  type Whitelist {
    alias: String!
    description: String!
    dronetype: String!
    id: String!
  }
`;

function whitelist() {
  return state.whitelist;
}

module.exports = { typeDefs, whitelist };
