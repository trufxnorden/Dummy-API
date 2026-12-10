const typeDefs = `
  extend type Query {
    notify(key: Int! = 0): NotifyResult!
  }
`;

function notify({ key }) {
    const notifications = [
      { id: 'demo-notify-015', info: 'Pengujian selesai', key: 15, time: '2024-10-17 15:25:54' },
      { id: 'demo-notify-014', info: 'Pengujian dimulai', key: 14, time: '2024-10-17 15:25:16' },
    ];
    const regularNotify = notifications
      .filter(notice => notice.key > key)
      .map(notice => ({ ...notice, extra: '', source: 'demo', status: 'info' }));
    return { regularNotify, reservedNotify: [] };
  }

module.exports = { typeDefs, notify };
