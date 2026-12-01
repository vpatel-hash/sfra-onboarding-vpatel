'use strict';

module.exports = function (object, locale) {
    Object.defineProperty(object, 'locale', {
        enumerable: true,
        value: locale || 'default'
    });
};
