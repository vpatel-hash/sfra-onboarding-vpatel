'use strict';

var OrderMgr = require('dw/order/OrderMgr');
var Mail = require('dw/net/Mail');
var Status = require('dw/system/Status');
var Logger = require('dw/system/Logger');

/**
 * Task-oriented job step: Queries the latest N orders and sends a greeting email to each customer.
 * @param {Object} parameters - Job step parameters defined in steptypes.json
 * @returns {dw.system.Status} Execution status for Business Manager
 */
function execute(parameters) {
    var log = Logger.getLogger('orderGreetingsJob', 'CustomJobs');
    var maxOrders = (parameters && parameters.MaxOrders) ? Number(parameters.MaxOrders) : 10;
    var senderEmail = (parameters && parameters.SenderEmail) ? parameters.SenderEmail : 'no-reply@example.com';

    var ordersIter = null;
    var processedCount = 0;
    var sentCount = 0;

    try {
        // Query orders sorted by newest creationDate first
        ordersIter = OrderMgr.searchOrders('', 'creationDate desc');

        while (ordersIter.hasNext() && processedCount < maxOrders) {
            var order = ordersIter.next();
            processedCount++;

            var customerEmail = order.getCustomerEmail();
            var customerName = order.getCustomerName() || 'Valued Customer';
            var orderNo = order.getOrderNo();

            if (customerEmail) {
                var mail = new Mail();
                mail.addTo(customerEmail);
                mail.setFrom(senderEmail);
                mail.setSubject('Thank you for your order #' + orderNo + '!');
                mail.setContent(
                    'Hello ' + customerName + ',\n\n' +
                    'Thank you for shopping with us! We appreciate your recent order #' + orderNo + '.\n\n' +
                    'Best regards,\nStorefront Team'
                );

                var sendStatus = mail.send();
                if (!sendStatus.isError()) {
                    sentCount++;
                    log.info('Greeting email sent to {0} for order {1}', customerEmail, orderNo);
                } else {
                    log.warn('Failed to send email to {0} for order {1}: {2}', customerEmail, orderNo, sendStatus.getMessage());
                }
            } else {
                log.warn('Order {0} skipped: no customer email found.', orderNo);
            }
        }
    } catch (e) {
        log.error('Error in sendOrderGreetings job step: {0}', e.message);
        return new Status(Status.ERROR, 'ERROR', e.message);
    } finally {
        // Always close SeekableIterator when using OrderMgr.searchOrders
        if (ordersIter) {
            ordersIter.close();
        }
    }

    log.info('Job finished. Processed {0} orders, sent {1} greeting emails.', processedCount, sentCount);
    return new Status(Status.OK, 'FINISHED', 'Processed ' + processedCount + ' orders; sent ' + sentCount + ' emails.');
}

module.exports = {
    execute: execute
};
