const { pagingEvents, pagingSort } = require('../services/eventService');

const typeDefs = `
  extend type Query {
    events_by_paging(
      offset: Int! = 0
      limit: Int! = 10
      drone_type: String
      drone_id: String
      is_false_alarm: Boolean
      begin_time: String
      end_time: String
      order: String! = "desc"
      order_by: String! = "created_time"
    ): EventPagingResult!
  }
`;

function events_by_paging({ offset, limit, drone_type, drone_id, is_false_alarm, begin_time, end_time, order, order_by }) {
    if (offset < 0 || limit < 0) throw new Error('offset and limit must be nonnegative.');
    if (!['asc', 'desc'].includes(order) || !Object.hasOwn(pagingSort, order_by)) {
      throw new Error('Invalid paging sort or order.');
    }

    const begin = begin_time == null ? -Infinity : Date.parse(begin_time);
    const end = end_time == null ? Infinity : Date.parse(end_time);
    if (Number.isNaN(begin) || Number.isNaN(end) || begin > end) {
      throw new Error('Provide valid begin_time and end_time in chronological order.');
    }

    const filtered = pagingEvents.filter((event) => {
      const timestamp = Date.parse(event.created_time);
      if (timestamp < begin || timestamp > end) return false;
      if (drone_id != null && event.id !== drone_id) return false;
      if (drone_type != null && event.drone_type !== drone_type) return false;
      if (is_false_alarm != null && event.is_false_alarm !== is_false_alarm) return false;
      return true;
    });

    const direction = order === 'asc' ? 1 : -1;
    const sortValue = pagingSort[order_by];
    const sorted = [...filtered].sort((left, right) => {
      const a = sortValue(left);
      const b = sortValue(right);
      return a === b ? 0 : direction * (a < b ? -1 : 1);
    });

    return {
      count: sorted.length,
      data: sorted.slice(offset, offset + limit),
    };
  }

module.exports = { typeDefs, events_by_paging };
