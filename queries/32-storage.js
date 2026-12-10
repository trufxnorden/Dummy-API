const typeDefs = `
  extend type Query {
    storage: storage!
  }

  type storage {
    externalSize: Float!
    internalSize: Float!
  }
`;

function storage() {
  return { externalSize: 80961.80859375, internalSize: 0 };
}

module.exports = { typeDefs, storage };
