const typeDefs = `
  extend type Query {
    autoAttack: String!
  }
`;

function autoAttack() {
  return 'false';
}

module.exports = { typeDefs, autoAttack };
