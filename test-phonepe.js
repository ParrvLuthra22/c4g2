const crypto = require('crypto');

async function test() {
  const merchantId = 'M235DZ7C0R8C7';
  const clientId = 'M235DZ7C0R8C7_2604171938';
  const clientSecret = 'OGQ1Y2MxMjktZjAzMS00MzNkLTk2ZmMtMDFmMWU5MjcyMTA3';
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
  console.log("Auth:", authData);
  
  if (!authData.access_token) return;
  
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
  
  const payRes = await fetch(`${host}/pg/v1/pay`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `O-Bearer ${authData.access_token}`
    },
    body: JSON.stringify({ request: base64Payload })
  });
  
  const payData = await payRes.json();
  console.log("Pay (O-Bearer):", payData);

  const payRes2 = await fetch(`${host}/pg/v1/pay`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${authData.access_token}`
    },
    body: JSON.stringify({ request: base64Payload })
  });
  
  const payData2 = await payRes2.json();
  console.log("Pay (Bearer):", payData2);
}

test();
