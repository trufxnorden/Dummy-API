const typeDefs = `
  extend type Query {
    blacklist: [blacklist!]!
  }
`;

function blacklist() {
  return [
    { alias: 'Demo A', description: 'Data uji', dronetype: 'Simulasi', id: 'demo-001' },
    { alias: 'Demo B', description: 'Data uji', dronetype: 'Simulasi', id: 'demo-002' },
  ];
}

module.exports = { typeDefs, blacklist };
