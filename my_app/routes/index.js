var express = require('express');
var router = express.Router();

router.get('/', function(req, res) {
  res.send(`
    <h1 style="color:green;">Welcome to My App</h1>
    <ul>
      <li><a href="/about">About</a></li>
      <li><a href="/reports">Reports</a></li>
      <li><a href="/analysis">Analysis</a></li>
      <li><a href="/users">Users</a></li>
    </ul>
  `);
});

module.exports = router;
