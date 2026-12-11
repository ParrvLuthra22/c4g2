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
    merchantOrderId: 'TEST' + Date.now(),
    amount: 100,
    paymentFlow: {
      type: "PG_CHECKOUT",
      merchantUrls: {
        redirectUrl: "http://localhost:3000/callback"
      }
    }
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
  console.log("Pay Checkout V2 New:", JSON.stringify(payData, null, 2));
}

test();
