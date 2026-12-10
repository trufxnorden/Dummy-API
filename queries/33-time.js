const { state } = require('../services/state');

const typeDefs = `
  type TimeInfo {
    sysTime: String!
  }

  extend type Query {
    time: TimeInfo!
  }
`;

function time() {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
    timeZone: state.sysTimeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).formatToParts(Date.now() + state.timeOffsetMs).map(part => [part.type, part.value]));
  return { sysTime: `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute}` };
}

module.exports = { typeDefs, time };
