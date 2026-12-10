const { demoNode } = require('../services/nodeService');

const typeDefs = `
  extend type Query {
    linkNodeList: [Node!]!
  }
`;

function linkNodeList() {
  return [demoNode];
}

module.exports = { typeDefs, linkNodeList };
