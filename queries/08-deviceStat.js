const typeDefs = `
  extend type Query {
    deviceStat(id: String!): [DeviceStat!]!
  }
`;

function deviceStat({ id }) {
    const emptyCounters = { alert_rate: 0, pkt_rate: 0, tot_alerts: 0, tot_pkts: 0 };
    const detection = {
      DETECT: {
        '1.4G': emptyCounters,
        '2.4G': emptyCounters,
        '5G': emptyCounters,
        'Sub-1G': emptyCounters,
        Unknown: emptyCounters,
        all: emptyCounters,
      },
    };
    const demoEngine = {
      id: 'demo-engine-001',
      class: 'engine',
      pkt_stat: JSON.stringify({
        1: detection,
        2: detection,
      }),
      run_stat: JSON.stringify({
        cpu_usage: 0,
        cpu_freq: 0,
        cpu_temp: 0,
        cpu_ram_used: 0,
        cpu_ram_total: 0,
        gpu_usage: 0,
        gpu_temp: 0,
        gpu_ram_used: 0,
        gpu_ram_total: 0,
        swap_used: 0,
        swap_total: 0,
      }),
    };
    return id === '0' || id === demoEngine.id ? [demoEngine] : [];
  }

module.exports = { typeDefs, deviceStat };
