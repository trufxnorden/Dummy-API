const { aggregationEvents, pagingEvents } = require('./eventService');
const { demoNodes } = require('./nodeService');

const WIDEBAND_BANDS = ['band12', 'band14', 'band15', 'band18', 'band24', 'band4', 'band58', 'band9'];
const idleBands = () => Object.fromEntries(WIDEBAND_BANDS.map(band => [band, 1]));

// All data that mutations can change. Kept in memory: a restart restores these values.
const state = {
  // Offset from the server clock in milliseconds, set by the `time` mutation.
  timeOffsetMs: 0,
  sysTimeZone: 'Asia/Shanghai',
  upgrade: {
    free_space: 0,
    has_enough_space: false,
    local_versions: [
      { version_id: 'v2024.03.11', version_publish_time: '2024-03-11T00:00:00Z', version_status: 'Valid' },
      { version_id: 'v2024.09.09', version_publish_time: '2024-09-09T01:03:01Z', version_status: 'Valid' },
      { version_id: 'v3.14.0', version_publish_time: '2024-10-12T10:21:05Z', version_status: 'Valid' },
    ],
    prepare_status: '',
    upgrade_status: 'updated',
  },
  whitelist: [
    { alias: 'DJI Mavic3', description: 'permanent,permanent', dronetype: '', id: 'F45TB22BF00E021U' },
  ],
  blacklist: [
    { alias: 'Demo A', description: 'Data uji', dronetype: 'Simulasi', id: 'demo-001' },
    { alias: 'Demo B', description: 'Data uji', dronetype: 'Simulasi', id: 'demo-002' },
  ],
  profiles: [{
    description: 'Profil simulasi untuk pengujian GraphQL',
    drone_id: 'demo-drone-001',
    drone_link_id: 'demo-link-001',
    drone_type: 'Simulasi',
    visible: true,
  }],
  // The three event sources: `events`, `events_aggregation` and `events_by_paging`.
  events: [
    {
      attacked: false,
      blacklisted: false,
      created_time: '2024-10-15T10:16:33.431955z',
      deleted_time: '2024-10-15T10:17:12.23958z',
      drone_type: 'DJI Mavic3',
      first_pos: '',
      frequence: '5736.5Mhz',
      id: 'F45TB22BF00E021U',
      image: 'dimages/dji_mavic3.png',
      is_false_alarm: false,
      last_pos: '',
      rc_pos: '',
      seen_sensors: '2',
      sequence: 39745,
      severity: '1',
      whitelisted: false,
    },
  ],
  aggregationEvents,
  pagingEvents,
  wideband: { omni: idleBands(), directional: idleBands() },
  autoAttack: {
    dirWbEnabled: true,
    on: false,
    protectWhite: false,
    saEnabled: true,
    spfEnabled: false,
    wbEnabled: true,
  },
  // JSON strings, as `airDefenceArea` returns them.
  airDefenceAreas: [JSON.stringify({
    type: 1,
    areatype: 0,
    locations: [[0, 0]],
    distance: 0,
    hash: '0000000000',
  })],
  detectingBands: {
    Boost24: 0,
    band12: 0,
    band14: 0,
    band18: 0,
    band24: 0,
    band4: 0,
    band58: 0,
    band9: 0,
  },
  droneAdsBSwitch: false,
  // Linked nodes. `linkedNodeIds` selects the ones `linkNodeList` returns.
  nodes: demoNodes.map(node => ({ ...node })),
  linkedNodeIds: new Set([demoNodes[0].id]),
  unlinkedNodes: [
    { conn_type: 'register', id: 'LZAf7a94b8c-1438-4178-b20a-601c9ab73486', info: '', name: '940' },
  ],
  devices: [{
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
  }],
  // The `data` strings stored by the `gfsk` mutation, per protocol.
  gfsk: { A7106: [], BK5811: [], CC2500: [], CYRF6936: [], GFSK_Customized: [], options: [] },
  // Configurations stored by `set_gvs_conf`, by device ID.
  gvsConfs: new Map(),
  wifi: {
    active: [{ mac: '60601f5fb31f', reliability: '90', ssid: 'Demo Active', status: 1 }],
    inactive: [{ mac: '2c:16:db:a3:1e:8c', reliability: '60', ssid: 'Demo Inactive', status: 0 }],
    background: [{ mac: '00:00:5e:00:53:01', reliability: '30', ssid: 'Demo Background', status: 0 }],
  },
};

module.exports = { state, WIDEBAND_BANDS };
