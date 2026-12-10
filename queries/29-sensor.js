const typeDefs = `
  extend type Query {
    sensor(id: String): [Sensor!]!
  }

  type Sensor {
    config: String!
    faults: String!
    id: String!
    mac: String!
    name: String!
    node: String!
    sensor_status: SensorStatus!
    state: String!
    ttl: Int!
  }

  type SensorStatus {
    built_time: String!
    component_type: String
    first_seen: String!
    git_hash: String!
    ip_address: String!
    last_seen: String!
    temperature: Int
    version: String!
  }
`;

function sensor({ id }) {
  const fixture = {
    config: JSON.stringify({
      version: 'demo',
      build_time: '',
      git_hash: '',
      device_type: 'Simulasi',
      mqtts_ip: '192.0.2.10',
      mqtts_hostname: 'sensor.demo',
      id: '1',
      group: 'demo',
      mac: '00:00:00:00:00:00',
      sn: 'DEMO-001',
      pid: 'DEMO',
      hardware_version: '1',
      rfchain_master: false,
      ttl: 15,
      geo_location: { lat: 0, lng: 0 },
      location_locked: false,
      range: 0,
      mimo_num: 0,
      eng_port: '',
      eng_ip: '192.0.2.10',
      n_eng: 0,
      listen_wifi: '',
      watchdog_enable: false,
      compass_enable: false,
      dfant_id: '',
      crif_califile: '',
      is_sdexist: false,
      cps_offset: 0,
      bands: [],
      with_spf: false,
    }),
    faults: '',
    id: '1',
    mac: '00:00:00:00:00:00',
    name: 'Sensor Demo',
    node: 'demo',
    sensor_status: {
      built_time: '',
      component_type: null,
      first_seen: '',
      git_hash: '',
      ip_address: '192.0.2.10',
      last_seen: '',
      temperature: null,
      version: 'demo',
    },
    state: 'offline',
    ttl: 0,
  };
  return id == null || id === '' || id === fixture.id ? [fixture] : [];
}

module.exports = { typeDefs, sensor };
