var express = require('express');
var router = express.Router();

router.get('/', function(req, res) {
  res.send('<h1 style="color:red;">Analysis Page</h1><p>This is the analysis page.</p>');
});

module.exports = router;

