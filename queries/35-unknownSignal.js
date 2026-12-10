const typeDefs = `
  type UnknownSignal {
    bw: String!
    freq: String!
    mod: String!
    seen_sensors: String!
    time: String!
  }

  extend type Query {
    unknownSignal: [UnknownSignal!]!
  }
`;

function unknownSignal() {
  return [];
}

module.exports = { typeDefs, unknownSignal };
