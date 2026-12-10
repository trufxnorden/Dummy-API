const typeDefs = `
  extend type Query {
    spdReport(freq_start: Int!, freq_stop: Int!): [spdReport!]!
  }

  type spdReport {
    bandwidth: Int!
    description: String!
    frequence: Int!
  }
`;

function spdReport({ freq_start, freq_stop }) {
  if (freq_start > freq_stop) {
    throw new Error('freq_start must be less than or equal to freq_stop.');
  }

  const fixtures = [
    { bandwidth: 0, description: 'Data simulasi', frequence: 2425 },
    { bandwidth: 0, description: 'Data simulasi', frequence: 2475 },
  ];
  return fixtures.filter(item => item.frequence >= freq_start && item.frequence <= freq_stop);
}

module.exports = { typeDefs, spdReport };
