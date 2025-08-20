var express = require('express');
var router = express.Router();

router.get('/', function(req, res) {
  res.send('<h1 style="color:blue;">About Page</h1><p>This is the about page.</p>');
});

module.exports = router;
