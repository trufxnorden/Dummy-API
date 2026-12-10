const typeDefs = `
  extend type Query {
    dronetypes(
      limit: Int! = 10
      begin_time: String = "2024-03-18T23:15:14.565626Z"
      end_time: String = "2024-03-19T09:47:09.590479Z"
      pattern: String! = ""
      all: Boolean! = false
    ): [String!]!
  }
`;

function dronetypes({ limit, begin_time, end_time, pattern, all }) {
    if (limit < 0) throw new Error('limit must be nonnegative.');

    const begin = all ? -Infinity : Date.parse(begin_time);
    const end = all ? Infinity : Date.parse(end_time);
    if (!all && (!Number.isFinite(begin) || !Number.isFinite(end) || begin > end)) {
      throw new Error('Provide valid begin_time and end_time in chronological order when all is false.');
    }

    const fixture = [
      { type: 'WFLY Wft09sii', time: '2024-03-19T01:00:00Z' },
      { type: '3DR Solo', time: '2024-03-19T01:15:00Z' },
      { type: 'ARDUPILOT General', time: '2024-03-19T01:30:00Z' },
      { type: 'AUTEL EVO-Nano+', time: '2024-03-19T01:45:00Z' },
      { type: 'AUTEL EVO(skylink2)', time: '2024-03-19T02:00:00Z' },
      { type: 'CYRF6936 General', time: '2024-03-19T02:15:00Z' },
      { type: 'DJI Air2S', time: '2024-03-19T02:30:00Z' },
      { type: 'DJI Mavic3', time: '2024-03-19T02:45:00Z' },
      { type: 'DJI MavicAir2', time: '2024-03-19T03:00:00Z' },
      { type: 'FEIPAI 6KPro', time: '2024-03-19T03:15:00Z' },
    ];
    const search = pattern.toLowerCase();
    const types = fixture.filter(({ type, time }) => {
      const timestamp = Date.parse(time);
      return timestamp >= begin && timestamp <= end && type.toLowerCase().includes(search);
    }).map(({ type }) => type);
    return [...new Set(types)].slice(0, limit);
  }

module.exports = { typeDefs, dronetypes };
