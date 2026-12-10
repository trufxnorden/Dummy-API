const typeDefs = `
  extend type Query {
    dronetraces(from: Int!, to: Int!): [DroneTrace!]!
  }
`;

function dronetraces({ from, to }) {
    const trace = {
      binding_id: 1,
      center_lat: null,
      center_lng: null,
      created_time: '2024-09-18T08:12:35Z',
      drone_type: 'Simulasi',
      frequence: null,
      id: 'demo-drone-001',
      points: '[]',
      zoom: 13,
    };
    return from <= trace.binding_id && trace.binding_id <= to ? [trace] : [];
  }

module.exports = { typeDefs, dronetraces };
