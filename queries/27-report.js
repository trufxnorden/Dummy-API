const typeDefs = `
  extend type Query {
    report(from: String!, to: String!): reportType!
  }
`;

function report({ from, to }) {
    const begin = Date.parse(from);
    const end = Date.parse(to);
    if (!Number.isFinite(begin) || !Number.isFinite(end) || begin > end) {
      throw new Error('Provide valid from and to dates in chronological order.');
    }

    return {
      avg_duration: 0,
      avg_per_day: 0,
      avgdrn_per_day: 0,
      daily_data: [['Time', 'Number of Incidents', 'Total duration of the day', 'Number of Drones']],
      hourly_data: [['Time', 'Number of Incidents', 'Total duration of the hour', 'Number of Drones']],
      longest_duration: 0,
      moments: [],
      most_per_day: 0,
      most_per_hour: 0,
      mostdrn_per_day: 0,
      mostdrn_per_hour: 0,
      top_drone_type: [['Drone Type', 'Number of Incidents']],
      top_drones: [['Drone Type', 'ID', 'Number of Incidents']],
      total_drones: 0,
      total_duration: 0,
      total_incidents: 0,
      total_mitigation: 0,
      totaldrn_mitigation: 0,
    };
  }

module.exports = { typeDefs, report };
