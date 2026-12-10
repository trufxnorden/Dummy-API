const typeDefs = `
  type VsgEvent {
    distance_between_obj_and_cam: Int!
    drone_type: String!
    firstseen_ptz: String!
    firstseen_size: String!
    firstseen_time: String!
    icon: String!
    id: String!
    image: String!
    lastseen_ptz: String!
    lastseen_size: String!
    lastseen_time: String!
    seen_sensors: String!
    video: String!
  }

  extend type Query {
    vsgevent(uuid: String!): [VsgEvent!]!
    vsgeventSingle(uuid: String!): [VsgEvent!]!
  }
`;

const firstEvent = {
  distance_between_obj_and_cam: 120,
  drone_type: 'Simulasi',
  firstseen_ptz: '0,0,1',
  firstseen_size: '32x24',
  firstseen_time: '2024-10-15T10:16:33Z',
  icon: 'demo-icon',
  id: 'eeb8ce4b-9633-4fdd-8ba3-5769057bbbc2',
  image: 'demo-image',
  lastseen_ptz: '10,5,2',
  lastseen_size: '48x36',
  lastseen_time: '2024-10-15T10:17:12Z',
  seen_sensors: '1',
  video: '',
};
// Also used by `vsgevents` and `vsgeventsimage`.
const vsgEvents = [firstEvent, { ...firstEvent, id: 'a96bb6c5-bcab-4547-8adf-3c2c4a7b7760' }];

function vsgevent({ uuid }) {
  return vsgEvents.filter(event => event.id === uuid);
}

module.exports = { typeDefs, vsgevent, vsgEvents };
