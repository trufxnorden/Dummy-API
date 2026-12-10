const typeDefs = `
  extend type Query {
    autocaliProgress: ProgressMsgType!
  }
`;

function autocaliProgress() {
  return { details: 0, errorCode: 0, percentage: 0 };
}

module.exports = { typeDefs, autocaliProgress };
