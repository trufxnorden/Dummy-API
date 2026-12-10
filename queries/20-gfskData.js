const typeDefs = `
  extend type Query {
    gfskData: [GFSK!]!
  }
`;

function gfskData() {
  return [{
    bandwidth: 0,
    bitrate: 0,
    chan_lis: '',
    created_time: '2024-01-01T00:00:00Z',
    options: '{}',
    protocol: 'DEMO',
    uid: 1,
  }];
}

module.exports = { typeDefs, gfskData };
