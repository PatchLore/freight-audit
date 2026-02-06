import { NextRequest, NextResponse } from 'next/server';
import getDb from '@/lib/db';

export async function GET(request: NextRequest) {
  const customerId = request.headers.get('x-customer-id') || '1';
  const db = getDb();
  const claims = db
    .prepare(
      `
    SELECT * FROM shipments 
    WHERE customer_id = ? AND is_late = 1 AND claim_status = 'unclaimed'
  `,
    )
    .all(customerId);

  return NextResponse.json({ claims });
}


