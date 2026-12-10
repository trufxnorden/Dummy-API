const typeDefs = `
  extend type Query {
    screenshot(offset: Int! = 0, order: String! = "desc", seq: Int, limit: Int! = 10): ScreenshotResult!
  }

  type ScreenshotResult {
    count: Int!
    data: [ScreenshotItem!]!
  }

  type ScreenshotItem {
    create_time: String!
    data: String!
    drone_id: String!
    drone_type: String!
    event_sequence: String!
    file_path: String!
    id: String!
  }
`;

function screenshot({ offset, order, seq, limit }) {
  if (offset < 0 || limit < 0) throw new Error('offset and limit must be nonnegative.');
  if (!['asc', 'desc'].includes(order)) throw new Error('order must be asc or desc.');

  const fixtures = [1, 2].map(number => ({
    create_time: `2024-10-11T14:28:0${number}Z`,
    data: '',
    drone_id: 'demo-drone-001',
    drone_type: 'Simulasi',
    event_sequence: '949',
    file_path: `demo/screenshot-00${number}.jpg`,
    id: `demo-screenshot-00${number}`,
  }));
  const filtered = fixtures.filter(item => seq == null || item.event_sequence === String(seq));
  filtered.sort((a, b) => (order === 'asc' ? 1 : -1) * a.create_time.localeCompare(b.create_time));
  return { count: filtered.length, data: filtered.slice(offset, offset + limit) };
}

module.exports = { typeDefs, screenshot };
