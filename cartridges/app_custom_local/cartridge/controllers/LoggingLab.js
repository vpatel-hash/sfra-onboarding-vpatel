'use strict';

var server = require('server');
var labLogger = require('*/cartridge/scripts/helpers/labLogger');

server.get('Run', function (req, res, next) {
    var action = req.querystring.action || 'orderSync';
    var result = labLogger.executeAndLog(action);

    res.json({
        triggeredAction: action,
        result: result,
        note: 'Check custom-labExecution-*-YYYYMMDD.log and customerror-*-YYYYMMDD.log in WebDAV Sites/Logs'
    });

    next();
});

module.exports = server.exports();
