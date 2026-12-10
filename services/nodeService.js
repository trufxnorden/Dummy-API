const demoNode = {
  id: 'demo-node-001',
  info: 'Node simulasi',
  ip: '192.0.2.10',
  latitude: 0,
  longitude: 0,
  name: 'Node Demo',
  type: 'DEMO',
};
const demoNodes = [demoNode, {
  ...demoNode,
  id: 'demo-node-002',
  ip: '192.0.2.11',
  name: 'Node Demo 2',
}];

module.exports = { demoNode, demoNodes };
