const crypto = require('crypto');

async function test() {
  const merchantId = process.env.PHONEPE_MERCHANT_ID;
  const clientId = process.env.PHONEPE_CLIENT_ID;
  const clientSecret = process.env.PHONEPE_CLIENT_SECRET;
  const host = 'https://api-preprod.phonepe.com/apis/pg-sandbox';
  
  const params = new URLSearchParams();
  params.append('client_id', clientId);
  params.append('client_secret', clientSecret);
  params.append('grant_type', 'client_credentials');
  params.append('client_version', '1');

  const authRes = await fetch(`${host}/v1/oauth/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params.toString()
  });
  const authData = await authRes.json();
  
  const payload = {
    merchantId: merchantId,
    merchantTransactionId: 'TEST' + Date.now(),
    merchantUserId: 'TESTUSER',
    amount: 100,
    redirectUrl: 'http://localhost:3000',
    redirectMode: 'REDIRECT',
    callbackUrl: 'http://localhost:3000',
    paymentInstrument: { type: 'PAY_PAGE' }
  };
  const base64Payload = Buffer.from(JSON.stringify(payload)).toString('base64');
  
  // Try X-VERIFY with token instead of salt key?
  const xVerify = crypto.createHash('sha256').update(base64Payload + '/pg/v1/pay' + authData.access_token).digest('hex') + '###1';

  const payRes3 = await fetch(`${host}/pg/v1/pay`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-VERIFY': xVerify,
      'Authorization': `O-Bearer ${authData.access_token}`
    },
    body: JSON.stringify({ request: base64Payload })
  });
  console.log("Pay (O-Bearer + X-Verify token):", await payRes3.json());
}

test();
