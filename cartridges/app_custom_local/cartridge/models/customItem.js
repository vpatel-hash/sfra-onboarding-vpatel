'use strict';

/**
 * Custom item model mapping raw data into a structured object.
 * @constructor
 * @param {Object} sourceObj - The raw source object containing id, val, and qty
 */
function CustomItem(sourceObj) {
    if (sourceObj) {
        this.id = sourceObj.id || null;
        this.value = typeof sourceObj.val !== 'undefined' ? sourceObj.val : null;
        this.quantity = typeof sourceObj.qty !== 'undefined' ? sourceObj.qty : null;
    } else {
        this.id = null;
        this.value = null;
        this.quantity = null;
    }
}

/**
 * Returns the item ID.
 * @returns {string|null} The item ID
 */
CustomItem.prototype.getID = function () {
    return this.id;
};

/**
 * Returns the item value.
 * @returns {number|null} The item value
 */
CustomItem.prototype.getValue = function () {
    return this.value;
};

/**
 * Returns the item quantity.
 * @returns {number|null} The item quantity
 */
CustomItem.prototype.getQuantity = function () {
    return this.quantity;
};

/**
 * Verifies that all required properties exist and are not null.
 * @returns {boolean} True if all properties exist, false otherwise
 */
CustomItem.prototype.isValid = function () {
    return this.id !== null && this.value !== null && this.quantity !== null;
};

module.exports = CustomItem;
