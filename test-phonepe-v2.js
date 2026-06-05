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
  
  if (!authData.access_token) {
    console.log("No token", authData);
    return;
  }
  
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
  
  const payRes = await fetch(`${host}/checkout/v2/pay`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `O-Bearer ${authData.access_token}`
    },
    body: JSON.stringify({ request: base64Payload })
  });
  
  const payData = await payRes.json();
  console.log("Pay Checkout V2:", payData);
}

test();
