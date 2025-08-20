var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var aboutRouter = require('./routes/about');
var reportsRouter = require('./routes/reports');
var analysisRouter = require('./routes/analysis');

var app = express();

// view engine setup (not needed if using res.send HTML only, but keeping for future)
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade'); // or ejs/pug if you switch later

// middlewares
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// route bindings
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/about', aboutRouter);
app.use('/reports', reportsRouter);
app.use('/analysis', analysisRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  res.status(404).send('<h1 style="color:red;">404 - Page Not Found</h1>');
});

// error handler
app.use(function(err, req, res, next) {
  res.status(err.status || 500);
  res.send('<h1 style="color:red;">Server Error</h1><p>' + err.message + '</p>');
});

module.exports = app;
