'use strict';

var server = require('server');
var OrderMgr = require('dw/order/OrderMgr');
var HookMgr = require('dw/system/HookMgr');

server.get('Process', function (req, res, next) {
    var orderNo = req.querystring.orderNo;
    var amount = req.querystring.amount ? Number(req.querystring.amount) : null;

    if (!orderNo) {
        res.setStatusCode(400);
        res.json({ error: true, message: 'Provide ?orderNo=<order-number>' });
        return next();
    }

    var order = OrderMgr.getOrder(orderNo);
    if (!order) {
        res.setStatusCode(404);
        res.json({ error: true, message: 'Order ' + orderNo + ' not found.' });
        return next();
    }

    var hookName = 'app.payment.processor.custom_lab_processor';
    if (!HookMgr.hasHook(hookName)) {
        res.setStatusCode(500);
        res.json({ error: true, message: 'Hook ' + hookName + ' is not registered.' });
        return next();
    }

    var result = HookMgr.callHook(hookName, 'Refund', order, amount);

    res.json({
        orderNo: order.getOrderNo(),
        paymentStatus: order.getPaymentStatus().getDisplayValue(),
        refundResult: result
    });

    return next();
});

module.exports = server.exports();
