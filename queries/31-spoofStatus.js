const typeDefs = `
  extend type Query {
    spoofStatus: spoofStatus!
  }

  type spoofStatus {
    switch: Int!
  }
`;

function spoofStatus() {
  return { switch: 0 };
}

module.exports = { typeDefs, spoofStatus };
