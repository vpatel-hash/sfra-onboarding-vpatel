'use strict';

/**
 * _preferences.properties helper module
 * @module pref
 */
var Resource = require('dw/web/Resource');

module.exports = {
    /**
     * Get preference from resource bundle defined in _preferences.properties file
     * @param {string} key Key from properties file
     * @param {string} [defaultValue] Default value if key is not found
     * @returns {string} Preference value
     */
    get: function (key, defaultValue) {
        return Resource.msg(key, '_preferences', (typeof defaultValue !== 'undefined') ? defaultValue : '');
    }
};
