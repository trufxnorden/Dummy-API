const typeDefs = `
  extend type Query {
    version: String!
  }
`;

function version() {
  return 'controller\n\tversion: 2024.10.15, built at 2024-10-15T01:01:25Z\n\n'
    + 'cm\n\tversion: 2024.10.15, built at 2024-10-15T01:01:51Z\n';
}

module.exports = { typeDefs, version };
