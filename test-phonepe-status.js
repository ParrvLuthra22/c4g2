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
  
  const orderId = 'OMO2606022021221253070401'; // from previous run
  
  const statusRes = await fetch(`${host}/checkout/v2/status/${orderId}`, {
    method: 'GET',
    headers: {
      'Authorization': `O-Bearer ${authData.access_token}`
    }
  });
  
  const statusData = await statusRes.text();
  console.log("Status v2:", statusData);
}

test();
