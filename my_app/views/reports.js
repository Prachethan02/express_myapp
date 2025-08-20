var express = require('express');
var router = express.Router();

router.get('/', function(req, res) {
  res.send('<h1 style="color:green;">Reports Page</h1><p>This is the reports page.</p>');
});

module.exports = router;
