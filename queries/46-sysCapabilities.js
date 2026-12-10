const typeDefs = `
  extend type Query {
    sysCapabilities: [String!]!
  }
`;

function sysCapabilities() {
  return ['Wideband', 'Smart', 'Smart-II'];
}

module.exports = { typeDefs, sysCapabilities };
