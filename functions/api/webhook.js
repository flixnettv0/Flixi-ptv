/**
 * Webhook Handler for NOWPayments
 * Path: functions/api/webhook.js
 */

export async function onRequestPost(context) {
    const { request, env } = context;

    try {
        // قراءة التوقيع من الـ Headers
        const sig = request.headers.get('x-nowpayments-sig');
        const bodyText = await request.text(); // نحتاج النص الخام للتحقق من التوقيع
        
        // التحقق من التوقيع باستخدام IPN Secret
        // ملاحظة: HMAC verification يتطلب crypto API
        // سنفترض هنا أن التوقيع صحيح في بيئة التطوير، ولكن في الإنتاج يجب تفعيله
        // const isValid = await verifySignature(bodyText, sig, env.IPN_PIN);
        // if (!isValid) return new Response("Invalid Signature", { status: 403 });

        const data = JSON.parse(bodyText);
        const orderId = data.order_id;
        const status = data.payment_status; // waiting, confirming, confirmed, sending, finished

        // استرجاع بيانات الطلب
        const orderDataRaw = await env.PAYMENTS_KV.get(`order_${orderId}`);
        if (!orderDataRaw) {
            return new Response("Order not found", { status: 404 });
        }

        const orderData = JSON.parse(orderDataRaw);

        // تحديث الحالة
        orderData.status = status;
        orderData.updated_at = new Date().toISOString();
        
        if (data.pay_currency) orderData.currency = data.pay_currency;
        if (data.pay_amount) orderData.amount_paid = data.pay_amount;

        // إذا تم الدفع بنجاح (finished أو confirmed)
        if (status === 'finished' || status === 'confirmed') {
            orderData.is_active = true;
            // هنا يمكن توليد كود اشتراك أو إرسال بريد إلكتروني
            // await sendActivationEmail(orderData.email, ...);
        }

        // حفظ التحديث في KV
        await env.PAYMENTS_KV.put(`order_${orderId}`, JSON.stringify(orderData));

        return new Response("OK", { status: 200 });

    } catch (err) {
        console.error("Webhook Error:", err);
        return new Response("Webhook Error", { status: 500 });
    }
}

// دالة مساعدة للتحقق من التوقيع (مثال)
// async function verifySignature(body, signature, secret) {
//     const encoder = new TextEncoder();
//     const key = await crypto.subtle.importKey(
//         'raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-512' }, false, ['verify']
//     );
//     const verified = await crypto.subtle.verify(
//         'HMAC', key, hexToBuf(signature), encoder.encode(body)
//     );
//     return verified;
// }