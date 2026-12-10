const typeDefs = `
  extend type Query {
    profileList: [Profile!]!
  }

  type Profile {
    description: String!
    drone_id: String!
    drone_link_id: String!
    drone_type: String!
    visible: Boolean!
  }
`;

function profileList() {
  return [{
    description: 'Profil simulasi untuk pengujian GraphQL',
    drone_id: 'demo-drone-001',
    drone_link_id: 'demo-link-001',
    drone_type: 'Simulasi',
    visible: true,
  }];
}

module.exports = { typeDefs, profileList };
