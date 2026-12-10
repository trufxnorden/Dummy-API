const { createHmac, randomBytes, timingSafeEqual } = require('node:crypto');

const EXPIRATION_MS = 31536000000;
const signingKey = randomBytes(32);
const user = {
  id: 'd464f02c-4e95-11ec-b2fb-67e1860ef042',
  displayName: 'root',
  imageUrl: 'https://s3.amazonaws.com/uifaces/faces/twitter/lepinski/128.jpg',
  role: 'root',
  create_user_maxnum: null,
  creator: null,
  controller2sites: {},
  controllers: {},
  sites: {},
  controller: {},
};

function createToken() {
  const iat = Math.floor(Date.now() / 1000);
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const payload = Buffer.from(JSON.stringify({
    id: user.id,
    iat,
    exp: iat + EXPIRATION_MS / 1000,
  })).toString('base64url');
  const unsignedToken = `${header}.${payload}`;
  return `${unsignedToken}.${signToken(unsignedToken).toString('base64url')}`;
}

function signToken(unsignedToken) {
  return createHmac('sha256', signingKey).update(unsignedToken).digest();
}

function hasValidToken(authorization) {
  const match = /^Bearer ([\w-]+)\.([\w-]+)\.([\w-]+)$/i.exec(authorization ?? '');
  if (!match) return false;

  const [, header, payload, signature] = match;
  const expectedSignature = signToken(`${header}.${payload}`);
  const actualSignature = Buffer.from(signature, 'base64url');
  if (actualSignature.length !== expectedSignature.length ||
      !timingSafeEqual(actualSignature, expectedSignature)) {
    return false;
  }

  // Only this server can sign a payload, and createToken always encodes it as JSON.
  const claims = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
  return claims.id === user.id && claims.exp > Math.floor(Date.now() / 1000);
}

module.exports = { createToken, hasValidToken, user, EXPIRATION_MS };
