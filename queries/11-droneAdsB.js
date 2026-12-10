const typeDefs = `
  extend type Query {
    droneAdsB: DroneAdsBInfo!
  }
`;

function droneAdsB() {
  return {
    drone: [{
      confirmed: false,
      id: 'demo-flight-001',
      manufacturer: 'Simulasi',
      model: 'Demo',
      owner: '',
      registration: '',
      typecode: '',
    }],
    support: false,
    switch: false,
  };
}

module.exports = { typeDefs, droneAdsB };
