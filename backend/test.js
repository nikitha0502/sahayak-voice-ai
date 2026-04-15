async function test() {
  try {
    const res = await fetch('http://localhost:3000/vapi/query', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'ngrok-skip-browser-warning': 'true' },
      body: JSON.stringify({
        userId: 'test1',
        query: 'I am a farmer, what schemes are available?',
        language: 'en'
      })
    });
    const data = await res.json();
    console.log("RESPONSE:", JSON.stringify(data, null, 2));
  } catch(e) {
    console.error("ERROR:", e);
  }
}
test();
