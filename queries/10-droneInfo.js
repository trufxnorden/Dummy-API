const typeDefs = `
  extend type Query {
    droneInfo(id: String!): [Drone!]!
    drone(id: String!): [Drone!]!
  }
`;

function droneInfo({ id }) {
    const profile = {
      id: 'demo-drone-001',
      name: 'Drone Demo',
      description: 'Profil simulasi untuk pengujian GraphQL',
    };
    return id === profile.id ? [profile] : [];
  }

module.exports = { typeDefs, droneInfo };
