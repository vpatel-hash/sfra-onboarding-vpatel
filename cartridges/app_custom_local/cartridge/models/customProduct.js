'use strict';

/**
 * Custom Product Model wrapping native PriceModel and AvailabilityModel
 * @param {dw.catalog.Product} apiProduct - B2C Commerce Product object
 * @param {string} customPriceBookID - ID of the new pricebook to isolate
 */
function CustomProduct(apiProduct, customPriceBookID) {
    if (!apiProduct) {
        return;
    }

    var priceModel = apiProduct.getPriceModel();
    var availabilityModel = apiProduct.getAvailabilityModel();

    this.id = apiProduct.getID();
    this.name = apiProduct.getName();

    // Standard (List) Price vs. Active Sales Price
    // Replace 'usd-list-prices' if your site uses a different base list pricebook ID
    var standardPrice = priceModel.getPriceBookPrice('usd-list-prices');
    var salesPrice = priceModel.getPrice();

    this.standardPrice = standardPrice.available ? standardPrice.toFormattedString() : salesPrice.toFormattedString();
    this.salesPrice = salesPrice.available ? salesPrice.toFormattedString() : 'N/A';

    // Price strictly from the new pricebook (all other prices ignored)
    var customPrice = priceModel.getPriceBookPrice(customPriceBookID);
    this.customPriceBookID = customPriceBookID;
    this.customPriceBookValue = customPrice.available
        ? customPrice.toFormattedString()
        : 'Not defined in ' + customPriceBookID;

    // Availability details from ProductAvailabilityModel
    var inventoryRecord = availabilityModel.getInventoryRecord();
    this.availabilityStatus = availabilityModel.getAvailabilityStatus();
    this.inStock = availabilityModel.isInStock();
    this.ats = inventoryRecord ? inventoryRecord.getATS().value : 0;
    this.perpetual = inventoryRecord ? inventoryRecord.isPerpetual() : false;
}

module.exports = CustomProduct;
