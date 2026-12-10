const typeDefs = `
  extend type Query {
    gfskProto: ProtolcolType!
  }
`;

function gfskProto() {
  return {
    A7106: [],
    BK5811: [],
    CC2500: [],
    CYRF6936: [],
    GFSK_Customized: [],
    options: [],
  };
}

module.exports = { typeDefs, gfskProto };
