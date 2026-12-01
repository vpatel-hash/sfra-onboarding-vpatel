'use strict';

module.exports = function (object, ipAddress, timestamp) {
    Object.defineProperty(object, 'ipAddress', {
        enumerable: true,
        value: ipAddress || 'Unknown IP'
    });

    Object.defineProperty(object, 'lastVisitedTimestamp', {
        enumerable: true,
        value: timestamp
    });

    Object.defineProperty(object, 'lastVisitedFormatted', {
        enumerable: true,
        value: new Date(timestamp).toUTCString()
    });
};
