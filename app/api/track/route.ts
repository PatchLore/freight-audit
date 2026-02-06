import { NextRequest, NextResponse } from 'next/server';
import getDb from '@/lib/db';

export async function POST(request: NextRequest) {
  const customerId = request.headers.get('x-customer-id') || '1';
  const body = await request.json();
  const { trackingNumber, carrier } = body;

  // Mock tracking logic for MVP
  const isLate = Math.random() > 0.7; // 30% late for demo
  const refundAmount = isLate ? 15.5 : 0;

  const db = getDb();
  db.prepare(`
    INSERT OR REPLACE INTO shipments 
    (customer_id, tracking_number, carrier, status, is_late, refund_amount)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(customerId, trackingNumber, carrier, isLate ? 'DELIVERED' : 'IN_TRANSIT', isLate ? 1 : 0, refundAmount);

  return NextResponse.json({
    success: true,
    data: {
      trackingNumber,
      status: isLate ? 'DELIVERED' : 'IN_TRANSIT',
      isLate,
      refundAmount,
      claimable: isLate,
    },
  });
}

export async function GET(request: NextRequest) {
  const customerId = request.headers.get('x-customer-id') || '1';
  const db = getDb();
  const shipments = db
    .prepare('SELECT * FROM shipments WHERE customer_id = ? ORDER BY created_at DESC LIMIT 10')
    .all(customerId);
  return NextResponse.json({ shipments });
}


