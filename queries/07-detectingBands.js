const typeDefs = `
  extend type Query {
    detectingBands: DetectingBands!
  }
`;

function detectingBands() {
  return {
    Boost24: 0,
    band12: 0,
    band14: 0,
    band18: 0,
    band24: 0,
    band4: 0,
    band58: 0,
    band9: 0,
  };
}

module.exports = { typeDefs, detectingBands };
