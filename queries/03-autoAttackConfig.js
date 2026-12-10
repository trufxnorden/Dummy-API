const typeDefs = `
  extend type Query {
    autoAttackConfig: AutoAttackConfig!
  }
`;

function autoAttackConfig() {
  return {
    dirWbEnabled: true,
    on: false,
    protectWhite: false,
    saEnabled: true,
    spfEnabled: false,
    wbEnabled: true,
  };
}

module.exports = { typeDefs, autoAttackConfig };
