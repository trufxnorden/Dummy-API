const typeDefs = `
  extend type Query {
    droneIDs(begin_time: String!, end_time: String!, pattern: String = "", limit: Int = 5): [String!]!
  }
`;

function droneIDs({ begin_time, end_time, pattern, limit }) {
    const begin = Date.parse(begin_time);
    const end = Date.parse(end_time);
    if (!Number.isFinite(begin) || !Number.isFinite(end) || begin > end) {
      throw new Error('Provide valid begin_time and end_time in chronological order.');
    }
    const maxResults = limit ?? 5;
    if (maxResults < 0) throw new Error('limit must be nonnegative.');

    const search = (pattern ?? '').toLowerCase();
    const fixture = [
      { id: 'demo-drone-001', time: '2024-10-02T12:00:00Z' },
      { id: 'demo-drone-002', time: '2024-10-05T12:00:00Z' },
      { id: 'demo-drone-003', time: '2024-10-08T12:00:00Z' },
      { id: 'demo-drone-004', time: '2024-10-11T12:00:00Z' },
      { id: 'demo-drone-005', time: '2024-10-14T12:00:00Z' },
    ];
    return fixture.filter(({ id, time }) => {
      const timestamp = Date.parse(time);
      return timestamp >= begin && timestamp <= end && id.includes(search);
    }).slice(0, maxResults).map(({ id }) => id);
  }

module.exports = { typeDefs, droneIDs };
