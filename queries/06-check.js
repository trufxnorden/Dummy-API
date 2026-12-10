const typeDefs = `
  extend type Query {
    check(pkg_size: Float!): UpgradeType!
  }
`;

function check({ pkg_size }) {
    if (pkg_size < 0) throw new Error('pkg_size must be a nonnegative number');

    const freeSpace = 93;
    return {
      free_space: freeSpace,
      has_enough_space: pkg_size <= freeSpace,
      local_versions: [{
        version_id: 'v3.13.0',
        version_publish_time: '2024-06-27T12:25:17Z',
        version_status: 'Valid',
      }],
      prepare_status: 'done',
      upgrade_status: 'updated',
    };
  }

module.exports = { typeDefs, check };
