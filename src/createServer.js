'use strict'

const express = require('express');
const path = require('path');

function createServer() {
  const app = express();

  app.use(express.static(path.join(__dirname, '../public')));

  return app;
}

module.exports = {
  createServer
};
