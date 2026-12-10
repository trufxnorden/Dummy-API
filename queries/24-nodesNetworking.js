const { demoNodes } = require('../services/nodeService');

const typeDefs = `
  extend type Query {
    nodesNetworking(id: String): [Node!]!
    nodes(id: String): [Node!]!
  }
`;

function nodesNetworking({ id }) {
    return id ? demoNodes.filter(node => node.id === id) : demoNodes;
  }

module.exports = { typeDefs, nodesNetworking };
