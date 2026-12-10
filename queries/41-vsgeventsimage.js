const { vsgEvents } = require('./39-vsgeventSingle');

const typeDefs = `
  extend type Query {
    vsgeventsimage(uuid: String!, history: Boolean): String!
  }
`;

function vsgeventsimage({ uuid }) {
  return vsgEvents.find(event => event.id === uuid)?.image ?? '';
}

module.exports = { typeDefs, vsgeventsimage };
