const express = require('express');
const { buildSchema, execute, parse, validate, getOperationAST, GraphQLError } = require('graphql');
const profileListQuery = require('./queries/26-profileList');
const screenshotQuery = require('./queries/28-screenshot');
const sensorQuery = require('./queries/29-sensor');
const spdReportQuery = require('./queries/30-spdReport');
const spoofStatusQuery = require('./queries/31-spoofStatus');
const storageQuery = require('./queries/32-storage');
const sysCapabilitiesQuery = require('./queries/46-sysCapabilities');
const dronetypesQuery = require('./queries/14-dronetypes');
const timeQuery = require('./queries/33-time');
const timeZoneQuery = require('./queries/34-timeZone');
const unknownSignalQuery = require('./queries/35-unknownSignal');
const unlinkNodeListQuery = require('./queries/36-unlinkNodeList');
const upgradeQuery = require('./queries/37-upgrade');
const versionQuery = require('./queries/38-version');
const vsgeventQuery = require('./queries/39-vsgeventSingle');
const vsgeventsQuery = require('./queries/40-vsgeventsMultiple');
const vsgeventsimageQuery = require('./queries/41-vsgeventsimage');
const whitelistQuery = require('./queries/42-whitelist');
const widebandJammerQuery = require('./queries/43-widebandJammer');
const widebandJammer2Query = require('./queries/44-widebandJammer2');
const wifilistQuery = require('./queries/45-wifilist');
const reportQuery = require('./queries/27-report');
const notifyQuery = require('./queries/25-notify');
const localPatchInfoQuery = require('./queries/23-localPatchInfo');
const linkNodeListQuery = require('./queries/22-linkNodeList');
const nodesNetworkingQuery = require('./queries/24-nodesNetworking');
const gfskDataQuery = require('./queries/20-gfskData');
const gfskProtoQuery = require('./queries/21-gfskProto');
const getSigParseImageQuery = require('./queries/18-getSigParseImage');
const events_aggregationQuery = require('./queries/16-events_aggregation');
const events_by_pagingQuery = require('./queries/17-events_by_paging');
const airDefenceAreaQuery = require('./queries/01-airDefenceArea');
const autoAttackQuery = require('./queries/02-autoAttack');
const autoAttackConfigQuery = require('./queries/03-autoAttackConfig');
const autocaliProgressQuery = require('./queries/04-autocaliProgress');
const blacklistQuery = require('./queries/05-blacklist');
const detectingBandsQuery = require('./queries/07-detectingBands');
const deviceStatQuery = require('./queries/08-deviceStat');
const devicesInfoQuery = require('./queries/09-devicesInfo');
const droneInfoQuery = require('./queries/10-droneInfo');
const droneAdsBQuery = require('./queries/11-droneAdsB');
const droneIDsQuery = require('./queries/12-droneIDs');
const dronetracesQuery = require('./queries/13-dronetraces');
const eventsQuery = require('./queries/15-events');
const checkQuery = require('./queries/06-check');
const get_gvs_confQuery = require('./queries/19-get_gvs_conf');
const { createToken, hasValidToken, user, EXPIRATION_MS } = require('./helpers/auth');

const LOGIN_PATH = '/rf/graphql';
const MAX_BODY_BYTES = 4096;


const schema = buildSchema(`
  type Query

  type Mutation { login(username: String!, password: String!): LoginResult! }
  type LoginResult { token: String!, expLen: Float!, user: LoginUser! }
  type LoginUser { id: String!, displayName: String!, imageUrl: String, role: String!, create_user_maxnum: Int, creator: String }

  type reportType {
    avg_duration: Int!
    avg_per_day: Int!
    avgdrn_per_day: Int!
    daily_data: [[String!]!]!
    hourly_data: [[String!]!]!
    longest_duration: Int!
    moments: [ReportMoment!]!
    most_per_day: Int!
    most_per_hour: Int!
    mostdrn_per_day: Int!
    mostdrn_per_hour: Int!
    top_drone_type: [[String!]!]!
    top_drones: [[String!]!]!
    total_drones: Int!
    total_duration: Int!
    total_incidents: Int!
    total_mitigation: Int!
    totaldrn_mitigation: Int!
  }

  type ReportMoment {
    seen_time: String
    lost_time: String
  }






















  type NotifyResult {
    regularNotify: [notifyType!]!
    reservedNotify: [notifyType!]!
  }

  type notifyType {
    extra: String!
    id: String!
    info: String!
    key: Int!
    source: String!
    status: String!
    time: String!
  }

  type Node {
    id: String!
    info: String!
    ip: String!
    latitude: Float!
    longitude: Float!
    name: String!
    type: String!
  }

  type ProtolcolType {
    A7106: [String!]!
    BK5811: [String!]!
    CC2500: [String!]!
    CYRF6936: [String!]!
    GFSK_Customized: [String!]!
    options: [String!]!
  }

  type GFSK {
    bandwidth: Int!
    bitrate: Int!
    chan_lis: String!
    created_time: String!
    options: String!
    protocol: String!
    uid: Int!
  }

  type AreaDefenceType {
    data: String!
  }

  type AutoAttackConfig {
    dirWbEnabled: Boolean!
    on: Boolean!
    protectWhite: Boolean!
    saEnabled: Boolean!
    spfEnabled: Boolean!
    wbEnabled: Boolean!
  }

  type ProgressMsgType {
    details: Int!
    errorCode: Int!
    percentage: Int!
  }

  type blacklist {
    alias: String!
    description: String!
    dronetype: String!
    id: String!
  }

  type DetectingBands {
    Boost24: Int!
    band12: Int!
    band14: Int!
    band18: Int!
    band24: Int!
    band4: Int!
    band58: Int!
    band9: Int!
  }

  type DeviceStat {
    id: String!
    class: String!
    pkt_stat: String!
    run_stat: String!
  }

  type Devices {
    class: String!
    config: String!
    faults: String!
    gps_fixed: Boolean!
    history: [DeviceHistory!]
    id: String!
    node: String!
    rec_status: String!
    scv_status: String!
    sigCap_status: String!
    state: String!
    status: String!
    test_status: String!
    toc: String!
  }

  type DeviceHistory {
    dev_id: String!
    dev_type: String!
    time_of_connection: String
    time_of_disconnection: String
  }

  type Drone {
    id: String!
    name: String!
    description: String!
  }

  type DroneTrace {
    binding_id: Int!
    center_lat: String
    center_lng: String
    created_time: String!
    drone_type: String!
    frequence: String
    id: String!
    points: String!
    zoom: Int!
  }

  type DroneAdsBInfo {
    drone: [DroneAdsB!]!
    support: Boolean!
    switch: Boolean!
  }

  type DroneAdsB {
    confirmed: Boolean!
    detected_freq_khz: Int
    height: Float
    id: String!
    latitude: Float
    longitude: Float
    manufacturer: String!
    model: String!
    owner: String!
    registration: String!
    speed: Float
    typecode: String!
    yaw_angle: Float
  }

  type Event {
    attacked: Boolean!
    blacklisted: Boolean!
    created_time: String!
    deleted_time: String!
    drone_type: String!
    first_pos: String!
    frequence: String!
    id: String!
    image: String!
    is_false_alarm: Boolean!
    last_pos: String!
    rc_pos: String!
    seen_sensors: String!
    sequence: Int!
    severity: String!
    whitelisted: Boolean!
  }

  type EventAggregationResult {
    count: Int!
    data: [EventAggregation!]!
  }

  type EventAggregation {
    count: Int!
    data: [AggregatedEvent!]!
  }

  type AggregatedEvent {
    attacked: Boolean!
    created_time: String!
    deleted_time: String
    drone_type: String!
    first_pos: String!
    frequence: String!
    has_screenshot: Boolean!
    id: String!
    image: String!
    is_false_alarm: Boolean!
    last_pos: String!
    rc_pos: String!
    seen_sensors: String!
    sequence: Int!
    severity: String!
    whitelisted: Boolean!
  }

  type EventPagingResult {
    count: Int!
    data: [PagingEvent!]!
  }

  type PagingEvent {
    attacked: Boolean!
    blacklisted: Boolean!
    created_time: String!
    deleted_time: String
    drone_type: String!
    first_pos: String!
    frequence: String!
    has_screenshot: Boolean!
    id: String!
    image: String!
    is_false_alarm: Boolean!
    last_pos: String!
    rc_pos: String!
    seen_sensors: String!
    sequence: Int!
    severity: String!
    whitelisted: Boolean!
  }

  type UpgradeType {
    free_space: Int!
    has_enough_space: Boolean!
    local_versions: [LocalVersion!]!
    prepare_status: String!
    upgrade_status: String!
  }

  type LocalPatchInfo {
    local_versions: [versions!]!
  }

  type versions {
    version_id: String!
    version_publish_time: String!
    version_status: String!
  }

  type LocalVersion {
    version_id: String!
    version_publish_time: String!
    version_status: String!
  }



























  ${airDefenceAreaQuery.typeDefs}
  ${autoAttackQuery.typeDefs}
  ${autoAttackConfigQuery.typeDefs}
  ${autocaliProgressQuery.typeDefs}
  ${blacklistQuery.typeDefs}
  ${checkQuery.typeDefs}
  ${detectingBandsQuery.typeDefs}
  ${deviceStatQuery.typeDefs}
  ${devicesInfoQuery.typeDefs}
  ${droneInfoQuery.typeDefs}
  ${droneAdsBQuery.typeDefs}
  ${droneIDsQuery.typeDefs}
  ${dronetracesQuery.typeDefs}
  ${dronetypesQuery.typeDefs}
  ${eventsQuery.typeDefs}
  ${events_aggregationQuery.typeDefs}
  ${events_by_pagingQuery.typeDefs}
  ${getSigParseImageQuery.typeDefs}
  ${get_gvs_confQuery.typeDefs}
  ${gfskDataQuery.typeDefs}
  ${gfskProtoQuery.typeDefs}
  ${linkNodeListQuery.typeDefs}
  ${localPatchInfoQuery.typeDefs}
  ${nodesNetworkingQuery.typeDefs}
  ${notifyQuery.typeDefs}
  ${profileListQuery.typeDefs}
  ${reportQuery.typeDefs}
  ${screenshotQuery.typeDefs}
  ${sensorQuery.typeDefs}
  ${spdReportQuery.typeDefs}
  ${spoofStatusQuery.typeDefs}
  ${storageQuery.typeDefs}
  ${sysCapabilitiesQuery.typeDefs}
  ${timeQuery.typeDefs}
  ${timeZoneQuery.typeDefs}
  ${unknownSignalQuery.typeDefs}
  ${unlinkNodeListQuery.typeDefs}
  ${upgradeQuery.typeDefs}
  ${versionQuery.typeDefs}
  ${vsgeventQuery.typeDefs}
  ${vsgeventsQuery.typeDefs}
  ${vsgeventsimageQuery.typeDefs}
  ${whitelistQuery.typeDefs}
  ${widebandJammerQuery.typeDefs}
  ${widebandJammer2Query.typeDefs}
  ${wifilistQuery.typeDefs}
`);

const rootValue = {
  login({ username, password }) {
    if (username !== 'user' || password !== 'password') {
      throw new GraphQLError('Unauthorized', { extensions: { code: 'UNAUTHENTICATED' } });
    }
    return { token: createToken(), expLen: EXPIRATION_MS, user };
  },
  devices: devicesInfoQuery.devicesInfo,
  drone: droneInfoQuery.droneInfo,
  nodes: nodesNetworkingQuery.nodesNetworking,
  time: timeQuery.time,
  timeZone: timeZoneQuery.timeZone,
  unknownSignal: unknownSignalQuery.unknownSignal,
  unlinkNodeList: unlinkNodeListQuery.unlinkNodeList,
  upgrade: upgradeQuery.upgrade,
  version: versionQuery.version,
  vsgevent: vsgeventQuery.vsgevent,
  vsgeventSingle: vsgeventQuery.vsgevent,
  vsgevents: vsgeventsQuery.vsgevents,
  vsgeventsMultiple: vsgeventsQuery.vsgevents,
  vsgeventsimage: vsgeventsimageQuery.vsgeventsimage,
  whitelist: whitelistQuery.whitelist,
  widebandJammer: widebandJammerQuery.widebandJammer,
  widebandJammer2: widebandJammer2Query.widebandJammer2,
  wifilist: wifilistQuery.wifilist,
  sysCapabilities: sysCapabilitiesQuery.sysCapabilities,
  storage: storageQuery.storage,
  spoofStatus: spoofStatusQuery.spoofStatus,
  spdReport: spdReportQuery.spdReport,
  sensor: sensorQuery.sensor,
  screenshot: screenshotQuery.screenshot,
  profileList: profileListQuery.profileList,
  dronetypes: dronetypesQuery.dronetypes,
  report: reportQuery.report,
  notify: notifyQuery.notify,
  localPatchInfo: localPatchInfoQuery.localPatchInfo,
  linkNodeList: linkNodeListQuery.linkNodeList,
  nodesNetworking: nodesNetworkingQuery.nodesNetworking,
  gfskData: gfskDataQuery.gfskData,
  gfskProto: gfskProtoQuery.gfskProto,
  getSigParseImage: getSigParseImageQuery.getSigParseImage,
  events_aggregation: events_aggregationQuery.events_aggregation,
  events_by_paging: events_by_pagingQuery.events_by_paging,
  airDefenceArea: airDefenceAreaQuery.airDefenceArea,
  autoAttack: autoAttackQuery.autoAttack,
  autoAttackConfig: autoAttackConfigQuery.autoAttackConfig,
  autocaliProgress: autocaliProgressQuery.autocaliProgress,
  blacklist: blacklistQuery.blacklist,
  detectingBands: detectingBandsQuery.detectingBands,
  deviceStat: deviceStatQuery.deviceStat,
  devicesInfo: devicesInfoQuery.devicesInfo,
  droneInfo: droneInfoQuery.droneInfo,
  droneAdsB: droneAdsBQuery.droneAdsB,
  droneIDs: droneIDsQuery.droneIDs,
  dronetraces: dronetracesQuery.dronetraces,
  events: eventsQuery.events,
  check: checkQuery.check,
  get_gvs_conf: get_gvs_confQuery.get_gvs_conf,

};

function handleLogin(body, response) {
  if (typeof body?.username !== 'string' || typeof body?.password !== 'string') {
    return response.status(400).json('username and password must be strings');
  }
  if (body.username !== 'user' || body.password !== 'password') {
    return response.status(401).json('Unauthorized');
  }
  return response.json({ token: createToken(), expLen: EXPIRATION_MS, user });
}

async function handleGraphQL(request, response, body) {
  if (typeof body.query !== 'string') {
    return response.status(400).json({ data: null, errors: [{ message: 'query must be a string' }] });
  }

  let document;
  try {
    document = parse(body.query);
  } catch (error) {
    return response.status(400).json({ data: null, errors: [error] });
  }

  const errors = validate(schema, document);
  if (errors.length) return response.status(400).json({ data: null, errors });

  const operation = getOperationAST(document, body.operationName);
  const selections = operation?.selectionSet.selections;
  const isLogin = operation?.operation === 'mutation' && selections?.length === 1
    && selections[0].kind === 'Field' && selections[0].name.value === 'login';
  if (!isLogin && !hasValidToken(request.get('Authorization'))) {
    return response.status(401).json('Unauthorized');
  }

  const result = await execute({
    schema,
    document,
    rootValue,
    variableValues: body.variables,
    operationName: body.operationName,
  });
  return response.status(result.data === undefined ? 400 : 200).json(result);
}

const app = express();
app.disable('x-powered-by');
app.set('case sensitive routing', true);
app.set('strict routing', true);
app.use((_request, response, next) => {
  response.set('Cache-Control', 'no-store');
  next();
});

app.post(LOGIN_PATH, express.text({ type: () => true, limit: MAX_BODY_BYTES }), (request, response) => {
  if (request.is('application/graphql')) {
    return handleGraphQL(request, response, { query: request.body });
  }

  let body;
  try {
    body = JSON.parse(request.body);
  } catch {
    return response.status(400).json('Invalid JSON');
  }

  if (body && Object.hasOwn(body, 'query')) return handleGraphQL(request, response, body);
  return handleLogin(body, response);
});

app.all(LOGIN_PATH, (_request, response) => {
  response.set('Allow', 'POST').status(405).json('Method Not Allowed');
});
app.use((_request, response) => response.status(404).json('Not Found'));
app.use((error, _request, response, next) => {
  if (response.headersSent) return next(error);
  const status = error.status ?? 500;
  const message = status === 413 ? 'Payload Too Large' : status === 500 ? 'Internal Server Error' : 'Invalid request body';
  return response.status(status).json(message);
});

const port = Number(process.env.PORT ?? 3000);
const host = process.env.HOST ?? '0.0.0.0';
const server = app.listen(port, host, () => {
  console.log(`Express + GraphQL: POST http://${host}:${server.address().port}${LOGIN_PATH}`);
});
