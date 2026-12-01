'use strict';

var Transaction = require('dw/system/Transaction');
var Order = require('dw/order/Order');
var OrderMgr = require('dw/order/OrderMgr');
var Resource = require('dw/web/Resource');

/**
 * Creates a payment instrument on the current basket for CUSTOM_LAB_PAY
 * @param {dw.order.Basket} basket - Current user's basket
 * @param {Object} paymentInformation - Payment form data
 * @param {string} paymentMethodID - ID of the selected payment method
 * @returns {Object} Result object with fieldErrors, serverErrors, and error boolean
 */
function Handle(basket, paymentInformation, paymentMethodID) {
    var currentBasket = basket;
    var serverErrors = [];

    Transaction.wrap(function () {
        var paymentInstruments = currentBasket.getPaymentInstruments(paymentMethodID);
        var iterator = paymentInstruments.iterator();
        while (iterator.hasNext()) {
            currentBasket.removePaymentInstrument(iterator.next());
        }

        currentBasket.createPaymentInstrument(
            paymentMethodID,
            currentBasket.totalGrossPrice
        );
    });

    return {
        fieldErrors: {},
        serverErrors: serverErrors,
        error: false
    };
}

/**
 * Authorizes and captures payment, updating the Order payment status to PAID
 * @param {string} orderNumber - Order number
 * @param {dw.order.OrderPaymentInstrument} paymentInstrument - Payment instrument
 * @param {dw.order.PaymentProcessor} paymentProcessor - Payment processor
 * @returns {Object} Result object with fieldErrors, serverErrors, and error boolean
 */
function Authorize(orderNumber, paymentInstrument, paymentProcessor) {
    var serverErrors = [];
    var fieldErrors = {};
    var error = false;

    try {
        var order = OrderMgr.getOrder(orderNumber);

        Transaction.wrap(function () {
            paymentInstrument.paymentTransaction.setTransactionID(orderNumber + '_TXN');
            paymentInstrument.paymentTransaction.setPaymentProcessor(paymentProcessor);

            if (order) {
                order.setPaymentStatus(Order.PAYMENT_STATUS_PAID);
                order.setConfirmationStatus(Order.CONFIRMATION_STATUS_CONFIRMED);
                order.setExportStatus(Order.EXPORT_STATUS_READY);
            }
        });
    } catch (e) {
        error = true;
        serverErrors.push(
            Resource.msg('error.technical', 'checkout', null)
        );
    }

    return {
        fieldErrors: fieldErrors,
        serverErrors: serverErrors,
        error: error
    };
}

/**
 * Additional Task: Processes a refund for an order and records an order note
 * @param {dw.order.Order} order - Target order
 * @param {number} refundAmount - Amount refunded
 * @returns {Object} Result object with error status and message
 */
function Refund(order, refundAmount) {
    if (!order) {
        return {
            fieldErrors: {},
            serverErrors: ['Order not found.'],
            error: true
        };
    }

    var amountToRefund = refundAmount || order.getTotalGrossPrice().getValue();
    var currencyCode = order.getCurrencyCode();

    Transaction.wrap(function () {
        order.setPaymentStatus(Order.PAYMENT_STATUS_NOTPAID);
        order.addNote(
            'Payment Refund Processed',
            'Refunded ' + currencyCode + ' ' + amountToRefund + ' via CUSTOM_LAB_PROCESSOR.'
        );
    });

    return {
        fieldErrors: {},
        serverErrors: [],
        error: false,
        refundedAmount: amountToRefund,
        currencyCode: currencyCode
    };
}

exports.Handle = Handle;
exports.Authorize = Authorize;
exports.Refund = Refund;
