const { widebandJammer } = require('./43-widebandJammer');

// The WidebandStatus type is declared in widebandJammer.js.
const typeDefs = `
  extend type Query {
    widebandJammer2(directional: Boolean): WidebandStatus!
  }
`;

module.exports = { typeDefs, widebandJammer2: widebandJammer };
