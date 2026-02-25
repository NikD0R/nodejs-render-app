'use strict'

const { createServer } = require("./createServer");

const port = process.env.PORT || 3000;

createServer().listen(port, () => {
  console.log(`Server listening on port ${port}`);
});