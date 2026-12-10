const typeDefs = `
  extend type Query {
    get_gvs_conf(id: String!): String!
  }
`;

function get_gvs_conf({ id }) {
    if (id !== '1') return '';

    return [
      'LogMode: info',
      'SaveNarrowObjsMode: 1',
      'PeriodicSaveBg: true',
      'PeriodicSaveBgInterval: 30',
      'SavePlanesMode: 2',
      'SaveBirdsMode: 1',
      'SaveDronesMode: 2',
      'DeviceId: "1"',
      'DeviceLocationLat: 30.123',
      'DeviceLocationLng: 116.116',
      'DetectDroneMinDistance: 50',
      'TorchVersion: libtorch2.0',
      'TrackServiceIP: 127.0.0.1',
      'TrackServicePort: 9999',
      'AutoTrackEnable: true',
      'RotateStopTime: 0',
      'PushStreamEnable: true',
      'WideVideoKeepAlive: false',
      'MaxAutoTrackTime: 30',
      'TrackVideoSaveRate: 1',
      'TrackMainTargetColor: Red',
      'TrackOthreTargetColor: Blue',
      'ExcludePostList:',
      '- p120_t0_z6_wide1',
      '- p0_t0_z2_wide0',
      '- p0_t345_z2_wide0',
      '- p210_t0_z2_wide0',
      '- p180_t0_z2_wide0',
      '- p150_t0_z2_wide0',
      '- p120_t0_z2_wide0',
      '- p90_t0_z2_wide0',
      '- p60_t0_z2_wide0',
      '- p30_t0_z2_wide0',
      '',
    ].join('\n');
  }

module.exports = { typeDefs, get_gvs_conf };
