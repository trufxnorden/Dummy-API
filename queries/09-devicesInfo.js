const typeDefs = `
  extend type Query {
    devicesInfo(id: String): [Devices!]!
    devices(id: String): [Devices!]!
  }
`;

function devicesInfo({ id }) {
    const demoDevice = {
      class: 'sensor',
      config: JSON.stringify({ version: '0.0.0-demo', id: '1' }),
      faults: '',
      gps_fixed: false,
      history: null,
      id: '1',
      node: 'demo',
      rec_status: '',
      scv_status: JSON.stringify({ tot_pkts: [0], pkts_rate: [0] }),
      sigCap_status: '',
      state: 'stop',
      status: JSON.stringify({ version: '0.0.0-demo' }),
      test_status: JSON.stringify({ result: 0, test_cases: null, time: null }),
      toc: '0',
    };
    return id == null || id === '0' || id === demoDevice.id ? [demoDevice] : [];
  }

module.exports = { typeDefs, devicesInfo };
