// server.js
const express = require('express');
const { hexToRgb } = require('./converter');
const app = express();

app.get('/convert', (req, res) => {
  const hex = req.query.hex;
  if (!hex || hex.length < 6) {
    return res.status(400).send({ error: "Anna validi hex-koodi" });
  }
  const rgb = hexToRgb(hex);
  res.send(rgb);
});

const server = app.listen(3000);
module.exports = server;