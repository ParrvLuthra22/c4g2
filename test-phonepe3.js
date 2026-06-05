const crypto = require('crypto');

async function test() {
  const host = 'https://api-preprod.phonepe.com/apis/pg-sandbox';
  const authRes = await fetch(`${host}/v1/oauth/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: 'client_id=M235DZ7C0R8C7_2604171938&client_secret=OGQ1Y2MxMjktZjAzMS00MzNkLTk2ZmMtMDFmMWU5MjcyMTA3&grant_type=client_credentials&client_version=1'
  });
  const token = (await authRes.json()).access_token;

  const payload = {
    merchantId: 'M235DZ7C0R8C7',
    merchantTransactionId: 'TEST' + Date.now(),
    merchantUserId: 'TESTUSER',
    amount: 100,
    redirectUrl: 'http://localhost:3000',
    redirectMode: 'REDIRECT',
    callbackUrl: 'http://localhost:3000',
    paymentInstrument: { type: 'PAY_PAGE' }
  };
  const base64Payload = Buffer.from(JSON.stringify(payload)).toString('base64');

  const payRes4 = await fetch(`${host}/v3/pay`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `O-Bearer ${token}`
    },
    body: JSON.stringify({ request: base64Payload })
  });
  console.log("Pay v3:", await payRes4.text());
}

test();
