const typeDefs = `
  extend type Query {
    events(
      drone_id: String
      drone_type: String
      begin_time: String
      end_time: String
      from: Int
    ): [Event!]!
  }
`;

function events({ drone_id, drone_type, begin_time, end_time, from }) {
    if (begin_time !== undefined && !Number.isFinite(Date.parse(begin_time))) {
      throw new Error('Provide a valid begin_time.');
    }
    if (end_time !== undefined && !Number.isFinite(Date.parse(end_time))) {
      throw new Error('Provide a valid end_time.');
    }
    if (begin_time !== undefined && end_time !== undefined && Date.parse(begin_time) > Date.parse(end_time)) {
      throw new Error('begin_time must not be later than end_time.');
    }
    if (from !== undefined && from < 0) {
      throw new Error('from must be nonnegative.');
    }

    const fixture = [
      {
        attacked: false,
        blacklisted: false,
        created_time: '2024-10-15T10:16:33.431955z',
        deleted_time: '2024-10-15T10:17:12.23958z',
        drone_type: 'DJI Mavic3',
        first_pos: '',
        frequence: '5736.5Mhz',
        id: 'F45TB22BF00E021U',
        image: 'dimages/dji_mavic3.png',
        is_false_alarm: false,
        last_pos: '',
        rc_pos: '',
        seen_sensors: '2',
        sequence: 39745,
        severity: '1',
        whitelisted: false,
      },
    ];

    return fixture.filter((event) => {
      if (drone_id && event.id !== drone_id) return false;
      if (drone_type && event.drone_type !== drone_type) return false;
      if (from !== undefined && event.sequence < from) return false;
      return true;
    });
  }

module.exports = { typeDefs, events };
