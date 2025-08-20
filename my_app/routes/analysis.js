var express = require('express');
var router = express.Router();

router.get('/', function(req, res) {
  res.send('<h1 style="color:orange;">Analysis Page</h1><a href="/">Go Home</a>');
});

module.exports = router;
