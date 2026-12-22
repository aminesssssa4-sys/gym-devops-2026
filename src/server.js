const express = require('express');
const config = require('./config');
const routes = require('./routes');
const { register } = require('./metrics');

const app = express();
app.use(express.json());
app.use(routes);

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});

app.listen(config.port, () => {
  console.log(`App listening on port ${config.port}`);
});
