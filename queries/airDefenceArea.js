const mockAreaData = JSON.stringify({
  type: 1,
  areatype: 0,
  locations: [[0, 0]],
  distance: 0,
  hash: '0000000000',
});

const typeDefs = `
  extend type Query {
    airDefenceArea: [AreaDefenceType!]!
  }
`;

function airDefenceArea() {
  return [{ data: mockAreaData }];
}

module.exports = { typeDefs, airDefenceArea };
