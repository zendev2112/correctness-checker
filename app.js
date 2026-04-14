// app.js
// Express backend demonstrating safety and liveness properties

const express = require('express');
const app = express();
const port = 3000;

// State: temperature
let temperature = 20; // Initial value
const MAX_TEMP = 200; // Safety property: never exceed

// Safety endpoint: set_temp
app.get('/set_temp', (req, res) => {
  const value = parseInt(req.query.value, 10);
  if (isNaN(value)) {
    return res.status(400).json({ error: 'Invalid value' });
  }
  if (value > MAX_TEMP) {
    // Safety violation
    return res.status(400).json({ error: `Safety violation: max temp is ${MAX_TEMP}` });
  }
  temperature = value;
  res.json({ temperature });
});

// Liveness endpoint: heat_to
app.get('/heat_to', async (req, res) => {
  const target = parseInt(req.query.target, 10);
  if (isNaN(target)) {
    return res.status(400).json({ error: 'Invalid target' });
  }
  if (target > MAX_TEMP) {
    return res.status(400).json({ error: `Target exceeds max temp (${MAX_TEMP})` });
  }
  // Simulate heating up
  const interval = setInterval(() => {
    if (temperature < target) {
      temperature += 10;
      if (temperature > target) temperature = target;
    }
  }, 100);
  // Wait until temperature reaches target
  const check = setInterval(() => {
    if (temperature >= target) {
      clearInterval(interval);
      clearInterval(check);
      res.json({ temperature });
    }
  }, 50);
});

// Health endpoint
app.get('/', (req, res) => {
  res.send('Correctness Checker running');
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Correctness Checker listening at http://localhost:${port}`);
  });
}

module.exports = app;
