async function test() {
  const res = await fetch('http://localhost:3000/api/derma-kit/payment/initiate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: "Test User",
      email: "test@example.com",
      phone: "9999999999",
      clinicName: "Test Clinic",
      city: "Test City"
    })
  });
  console.log(res.status, await res.text());
}
test();
