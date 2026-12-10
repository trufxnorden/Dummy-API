const { state } = require('../services/state');

const typeDefs = `
  type UnlinkNode {
    conn_type: String!
    id: String!
    info: String!
    name: String!
  }

  extend type Query {
    unlinkNodeList: [UnlinkNode!]!
  }
`;

function unlinkNodeList() {
  return state.unlinkedNodes;
}

module.exports = { typeDefs, unlinkNodeList };
