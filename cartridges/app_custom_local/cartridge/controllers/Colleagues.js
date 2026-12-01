'use strict';

var server = require('server');
var CustomObjectMgr = require('dw/object/CustomObjectMgr');
var Transaction = require('dw/system/Transaction');

server.get('Create', function (req, res, next) {
    var nickname = 'sam_qa';
    var colleagueObj = CustomObjectMgr.getCustomObject('ColleaguesList', nickname);
    var statusMessage = '';

    try {
        if (!colleagueObj) {
            Transaction.wrap(function () {
                colleagueObj = CustomObjectMgr.createCustomObject('ColleaguesList', nickname);
                colleagueObj.custom.colleagueName = 'Samira Vance';
                colleagueObj.custom.colleagueEmail = 'samira.vance@example.com';
                colleagueObj.custom.colleagueHomeAddress = '742 Evergreen Terrace, Austin, TX 78701';
            });
            statusMessage = 'Successfully created custom object for: ' + nickname;
        } else {
            statusMessage = 'Custom object already exists for: ' + nickname;
        }
    } catch (e) {
        statusMessage = 'Error creating custom object: ' + e.message;
    }

    res.json({
        status: statusMessage,
        colleague: colleagueObj ? {
            nickname: colleagueObj.custom.colleagueNickname,
            name: colleagueObj.custom.colleagueName,
            email: colleagueObj.custom.colleagueEmail,
            address: colleagueObj.custom.colleagueHomeAddress
        } : null
    });

    next();
});

module.exports = server.exports();
