const typeDefs = `
  extend type Query {
    getSigParseImage(sensorId: String): [String!]!
  }
`;

function getSigParseImage({ sensorId }) {
    return sensorId === '1' ? ['demo-2380.jpg', 'demo-2442.jpg', 'demo-5925.jpg'] : [];
  }

module.exports = { typeDefs, getSigParseImage };
