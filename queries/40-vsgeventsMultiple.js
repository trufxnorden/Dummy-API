const { vsgEvents } = require('./39-vsgeventSingle');

// The VsgEvent type is declared in vsgevent.js.
const typeDefs = `
  extend type Query {
    vsgevents(from: Int, to: Int): [VsgEvent!]!
    vsgeventsMultiple(from: Int, to: Int): [VsgEvent!]!
  }
`;

// `from` and `to` are 1-based positions, both inclusive.
function vsgevents({ from, to }) {
  return vsgEvents.slice(Math.max((from ?? 1) - 1, 0), Math.max(to ?? vsgEvents.length, 0));
}

module.exports = { typeDefs, vsgevents };
