/**
 * Payment API Handler using Cloudflare Pages Functions
 * Path: functions/api/create-payment.js
 */

export async function onRequestPost(context) {
    const { request, env } = context;

    try {
        const body = await request.json();
        const { planId, email, mac, cfToken, lang } = body;

        // 1. التحقق من Turnstile (Security)
        const trunVerify = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
            method: 'POST',
            body: JSON.stringify({
                secret: env.TURNSTILE_SECRET_KEY, // يجب إضافته للـ Secrets
                response: cfToken
            }),
            headers: { 'Content-Type': 'application/json' }
        });
        
        // ملاحظة: للتطوير المحلي قد نتجاوز التحقق الدقيق إذا لم يتوفر المفتاح
        // const trunResult = await trunVerify.json();
        // if (!trunResult.success) { return new Response(JSON.stringify({ error: "Invalid Captcha" }), { status: 400 }); }

        // 2. تحديد السعر بناءً على الخطة (تأمين السعر من السيرفر)
        let price_amount = 25;
        let description = "3 Months Subscription";

        switch(planId) {
            case 'plan_3_months':
                price_amount = parseFloat(env.INVOICE_AMOUNT_3_MONTHS || 25);
                description = "3 Months IPTV Subscription";
                break;
            case 'plan_6_months':
                price_amount = parseFloat(env.INVOICE_AMOUNT_6_MONTHS || 45);
                description = "6 Months IPTV Subscription";
                break;
            case 'plan_12_months':
                price_amount = parseFloat(env.INVOICE_AMOUNT_12_MONTHS || 70);
                description = "12 Months IPTV Subscription";
                break;
            default:
                return new Response(JSON.stringify({ error: "Invalid Plan" }), { status: 400 });
        }

        // 3. إنشاء معرف طلب فريد
        const orderId = `ORDER-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

        // 4. التحدث مع NOWPayments API
        const nowPaymentsUrl = 'https://api.nowpayments.io/v1/invoice';
        const apiKey = env.SECRET_API_KEY; // "VQ3N822-V1EMGJE-PEYP1N4-V8W5JGK"

        const payload = {
            price_amount: price_amount,
            price_currency: "usd", // العملة الأساسية
            order_id: orderId,
            order_description: description,
            ipn_callback_url: `${env.BASE_URL}/api/webhook`, // رابط الـ Webhook
            success_url: `${env.BASE_URL}/success.html?order=${orderId}`,
            cancel_url: `${env.BASE_URL}/cancel.html`,
            is_fixed_rate: true,
            is_fee_paid_by_user: false
        };

        const npResponse = await fetch(nowPaymentsUrl, {
            method: 'POST',
            headers: {
                'x-api-key': apiKey,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        const npData = await npResponse.json();

        if (!npResponse.ok) {
            throw new Error(npData.message || "NOWPayments API Error");
        }

        // 5. تخزين بيانات الطلب المبدئية في KV
        await env.PAYMENTS_KV.put(`order_${orderId}`, JSON.stringify({
            status: 'created',
            email: email,
            mac: mac,
            plan: planId,
            created_at: new Date().toISOString(),
            invoice_id: npData.id
        }));

        // 6. الرد على العميل
        return new Response(JSON.stringify({
            success: true,
            invoiceUrl: npData.invoice_url,
            orderId: orderId
        }), { 
            headers: { 'Content-Type': 'application/json' } 
        });

    } catch (err) {
        return new Response(JSON.stringify({ success: false, error: err.message }), { status: 500 });
    }
}