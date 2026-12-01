/* global session */

'use strict';

var server = require('server');
var CacheMgr = require('dw/system/CacheMgr');

/**
 * 1. Save data into Custom Cache (cross-session, server-side)
 */
server.get('PutCache', function (req, res, next) {
    var cacheStorage = CacheMgr.getCache('myCustomCacheID');
    var cacheKey = 'labRecordKey';

    var payload = {
        labName: 'Custom Cache Storage',
        timestamp: new Date().toISOString(),
        message: 'Stored in myCustomCacheID via CacheMgr'
    };

    cacheStorage.put(cacheKey, payload);

    res.json({
        action: 'PutCache',
        cacheID: 'myCustomCacheID',
        key: cacheKey,
        savedData: payload
    });

    next();
});

/**
 * 2. Extract saved data from Custom Cache
 */
server.get('GetCache', function (req, res, next) {
    var cacheStorage = CacheMgr.getCache('myCustomCacheID');
    var cacheKey = 'labRecordKey';
    var cachedData = cacheStorage.get(cacheKey);

    res.json({
        action: 'GetCache',
        cacheID: 'myCustomCacheID',
        key: cacheKey,
        found: Boolean(cachedData),
        extractedData: cachedData || 'Cache miss: trigger CustomCacheLab-PutCache first.'
    });

    next();
});

/**
 * 3. Additional Task: Save data into session.custom (current user session only)
 */
server.get('PutSession', function (req, res, next) {
    var sessionPayload = JSON.stringify({
        labName: 'Session Custom Storage',
        timestamp: new Date().toISOString(),
        userNote: 'Stored in session.custom'
    });

    session.custom.labSessionData = sessionPayload;

    res.json({
        action: 'PutSession',
        storage: 'session.custom.labSessionData',
        savedData: JSON.parse(sessionPayload)
    });

    next();
});

/**
 * 4. Additional Task: Extract saved data from session.custom
 */
server.get('GetSession', function (req, res, next) {
    var rawSessionData = ('labSessionData' in session.custom && session.custom.labSessionData)
        ? session.custom.labSessionData
        : null;

    var parsedData = rawSessionData ? JSON.parse(rawSessionData) : null;

    res.json({
        action: 'GetSession',
        storage: 'session.custom.labSessionData',
        found: Boolean(parsedData),
        extractedData: parsedData || 'No session data found: trigger CustomCacheLab-PutSession first.'
    });

    next();
});

module.exports = server.exports();
