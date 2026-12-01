'use strict';

var server = require('server');
var Transaction = require('dw/system/Transaction');
var CustomObjectMgr = require('dw/object/CustomObjectMgr');

/**
 * Controller: CustomObjectsLab-Create
 * Creates a 'ColleaguesList' custom object programmatically inside Transaction.wrap()
 * and returns all records for verification.
 */
server.get('Create', function (req, res, next) {
    var nickname = req.querystring.nickname || 'sam_qa';
    var colleagueRecord = CustomObjectMgr.getCustomObject('ColleaguesList', nickname);

    if (!colleagueRecord) {
        Transaction.wrap(function () {
            colleagueRecord = CustomObjectMgr.createCustomObject('ColleaguesList', nickname);
            colleagueRecord.custom.colleagueName = 'Sam Taylor';
            colleagueRecord.custom.colleagueEmail = 'sam.taylor@example.com';
            colleagueRecord.custom.colleagueHomeAddress = '456 Mission Street, San Francisco, CA 94105';
        });
    }

    res.json({
        success: true,
        objectType: 'ColleaguesList',
        createdOrFetched: {
            colleagueNickname: colleagueRecord.custom.colleagueNickname,
            colleagueName: colleagueRecord.custom.colleagueName,
            colleagueEmail: colleagueRecord.custom.colleagueEmail,
            colleagueHomeAddress: colleagueRecord.custom.colleagueHomeAddress
        }
    });

    return next();
});

module.exports = server.exports();
