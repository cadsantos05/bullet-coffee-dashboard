import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function GET(req: NextRequest) {
  const sessionId = req.nextUrl.searchParams.get('session_id');
  const orderId = req.nextUrl.searchParams.get('order_id');

  if (orderId) {
    await supabase
      .from('orders')
      .update({
        status: 'received',
        stripe_payment_intent_id: sessionId,
        updated_at: new Date().toISOString(),
      })
      .eq('id', orderId);
  }

  // Redirect to a success page or deep link back to app
  return new NextResponse(
    `<html>
      <body style="display:flex;align-items:center;justify-content:center;height:100vh;font-family:system-ui;background:#000;color:#fff;">
        <div style="text-align:center;">
          <h1 style="font-size:48px;margin-bottom:8px;">&#10003;</h1>
          <h2>Payment Successful!</h2>
          <p style="color:#999;margin-top:8px;">Your order has been placed. You can close this window.</p>
          <p style="color:#666;margin-top:16px;font-size:14px;">Return to the Bullet Coffee app to track your order.</p>
        </div>
      </body>
    </html>`,
    { headers: { 'Content-Type': 'text/html' } }
  );
}
