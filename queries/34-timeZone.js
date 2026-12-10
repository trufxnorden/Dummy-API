const { state } = require('../services/state');

const allTimeZone = [...new Set([...Intl.supportedValuesOf('timeZone'), 'UTC'])];

const typeDefs = `
  type TimeZoneInfo {
    allTimeZone: [String!]!
    sysTimeZone: String!
  }

  extend type Query {
    timeZone: TimeZoneInfo!
  }
`;

function timeZone() {
  return { allTimeZone, sysTimeZone: state.sysTimeZone };
}

module.exports = { typeDefs, timeZone, allTimeZone };
