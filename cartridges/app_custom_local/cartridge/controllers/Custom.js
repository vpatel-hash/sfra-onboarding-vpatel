'use strict';

var server = require('server');
var pref = require('pref');

// Route 1: Hello World Lab
server.get('Test', function (req, res, next) {
    res.print('Hello World');
    next();
});

// Route 2: Global Module & Resource Lab
server.get('TestPref', function (req, res, next) {
    var greeting = pref.get('site.custom.greeting', 'Default fallback text');
    res.print(greeting);
    next();
});

// Route 3: Template Inclusion Lab (Part 1 - Parent template)
server.get('RenderPage', function (req, res, next) {
    res.render('custom/testPage', {
        testData: '1'
    });
    next();
});

// Route 4: Template Inclusion Lab (Part 2 - Remote URL include)
server.get('IncludeUrl', function (req, res, next) {
    res.render('custom/includeUrlTemplate', {
        testData: '2'
    });
    next();
});

server.get('DecoratorTest', function (req, res, next) {
    res.render('custom/decoratedPage');
    next();
});

module.exports = server.exports();
