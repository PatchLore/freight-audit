import { NextRequest, NextResponse } from 'next/server';
import getDb from '@/lib/db';

export async function GET(request: NextRequest) {
  const customerId = request.headers.get('x-customer-id') || '1';
  const db = getDb();

  const summary = db
    .prepare(
      `
    SELECT 
      COUNT(*) as total_shipments,
      SUM(CASE WHEN is_late = 1 THEN 1 ELSE 0 END) as late_count,
      SUM(CASE WHEN is_late = 1 THEN refund_amount ELSE 0 END) as potential_refunds
    FROM shipments WHERE customer_id = ?
  `,
    )
    .get(customerId);

  return NextResponse.json({ summary });
}


