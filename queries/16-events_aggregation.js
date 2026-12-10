const { aggregationEvents, aggregationSort } = require('../services/eventService');

const typeDefs = `
  extend type Query {
    events_aggregation(
      offset: Int! = 0
      limit: Int! = 10
      drone_type: String
      drone_id: String
      begin_time: String
      end_time: String
      order: String! = "desc"
      order_by: String! = "created_time"
      data_num_limit: Boolean! = false
    ): EventAggregationResult!
  }
`;

function events_aggregation({ offset, limit, drone_type, drone_id, begin_time, end_time, order, order_by, data_num_limit }) {
    if (offset < 0 || limit < 0) throw new Error('offset and limit must be nonnegative.');
    if (!['asc', 'desc'].includes(order) || !Object.hasOwn(aggregationSort, order_by)) {
      throw new Error('Invalid aggregation sort or order.');
    }

    const begin = begin_time == null ? -Infinity : Date.parse(begin_time);
    const end = end_time == null ? Infinity : Date.parse(end_time);
    if (Number.isNaN(begin) || Number.isNaN(end) || begin > end) {
      throw new Error('Provide valid begin_time and end_time in chronological order.');
    }

    const groups = new Map();
    for (const event of aggregationEvents) {
      const timestamp = Date.parse(event.created_time);
      if (timestamp < begin || timestamp > end
        || (drone_id != null && event.id !== drone_id)
        || (drone_type != null && event.drone_type !== drone_type)) continue;

      if (!groups.has(event.id)) groups.set(event.id, { count: 0, data: [], latestTime: timestamp });
      const group = groups.get(event.id);
      group.count++;
      group.data.push(event);
      group.latestTime = Math.max(group.latestTime, timestamp);
    }

    const direction = order === 'asc' ? 1 : -1;
    const sortValue = aggregationSort[order_by];
    const page = [...groups.values()].sort((left, right) => {
      const a = sortValue(left);
      const b = sortValue(right);
      return a === b ? 0 : direction * (a < b ? -1 : 1);
    }).slice(offset, offset + limit);

    return {
      count: groups.size,
      data: page.map(group => {
        const data = group.data.sort((a, b) => direction * a.created_time.localeCompare(b.created_time));
        return { count: group.count, data: data_num_limit ? data.slice(0, limit) : data };
      }),
    };
  }

module.exports = { typeDefs, events_aggregation };
