// Create web server
var express = require('express');
var app = express();
var bodyParser = require('body-parser');
var fs = require('fs');

// Use body parser
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended: true}));

// Set port
app.set('port', (process.env.PORT || 5000));

// Set up comments file
var COMMENTS_FILE = 'comments.json';

// Set up index.html
app.get('/', function(req, res) {
  res.sendFile(__dirname + '/index.html');
});
