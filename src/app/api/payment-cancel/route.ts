import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function GET(req: NextRequest) {
  const orderId = req.nextUrl.searchParams.get('order_id');

  if (orderId) {
    await supabase
      .from('orders')
      .update({
        status: 'cancelled',
        updated_at: new Date().toISOString(),
      })
      .eq('id', orderId);
  }

  return new NextResponse(
    `<html>
      <body style="display:flex;align-items:center;justify-content:center;height:100vh;font-family:system-ui;background:#000;color:#fff;">
        <div style="text-align:center;">
          <h1 style="font-size:48px;margin-bottom:8px;">&#10060;</h1>
          <h2>Payment Cancelled</h2>
          <p style="color:#999;margin-top:8px;">Your order was not placed. You can close this window.</p>
        </div>
      </body>
    </html>`,
    { headers: { 'Content-Type': 'text/html' } }
  );
}
