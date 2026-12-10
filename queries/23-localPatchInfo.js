const typeDefs = `
  extend type Query {
    localPatchInfo(class: String!): LocalPatchInfo!
  }
`;

function localPatchInfo({ class: patchClass }) {
    const patches = {
      engine: { version_id: '2024.10.15', version_publish_time: '2024-10-15T00:54:54' },
      ui: { version_id: 'demo-ui-1.0.0', version_publish_time: '2024-10-16T00:00:00' },
    };
    const local_versions = Object.hasOwn(patches, patchClass)
      ? [{ ...patches[patchClass], version_status: 'current_version' }]
      : [];
    return { local_versions };
  }

module.exports = { typeDefs, localPatchInfo };
