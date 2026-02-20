import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';
import { v4 as uuidv4 } from 'uuid';

// CORS headers
const corsHeaders = {
  'Access-Control-Allow-Origin': process.env.CORS_ORIGINS || '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

// OPTIONS handler for CORS
export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders });
}

// GET handler
export async function GET(request) {
  const { pathname } = new URL(request.url);
  const path = pathname.replace('/api', '') || '/';

  try {
    // Root endpoint
    if (path === '/' || path === '') {
      return NextResponse.json(
        { message: 'Travel Campaign API is running', version: '1.0.0' },
        { headers: corsHeaders }
      );
    }

    // Get all leads (admin endpoint)
    if (path === '/leads') {
      const db = await getDatabase();
      const leads = await db.collection('leads')
        .find({})
        .sort({ createdAt: -1 })
        .toArray();
      
      return NextResponse.json(
        { success: true, count: leads.length, leads },
        { headers: corsHeaders }
      );
    }

    return NextResponse.json(
      { error: 'Endpoint not found' },
      { status: 404, headers: corsHeaders }
    );
  } catch (error) {
    console.error('GET Error:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: error.message },
      { status: 500, headers: corsHeaders }
    );
  }
}

// POST handler
export async function POST(request) {
  const { pathname } = new URL(request.url);
  const path = pathname.replace('/api', '') || '/';

  try {
    // Create lead endpoint
    if (path === '/leads') {
      const body = await request.json();
      
      // Validate required fields
      const requiredFields = ['fullName', 'email', 'phone', 'fromAirport', 'toAirport', 'departureDate', 'airline', 'price'];
      const missingFields = requiredFields.filter(field => !body[field]);
      
      if (missingFields.length > 0) {
        return NextResponse.json(
          { error: `Missing required fields: ${missingFields.join(', ')}` },
          { status: 400, headers: corsHeaders }
        );
      }
      
      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(body.email)) {
        return NextResponse.json(
          { error: 'Invalid email format' },
          { status: 400, headers: corsHeaders }
        );
      }
      
      // Phone validation
      const phoneDigits = body.phone.replace(/[^0-9]/g, '');
      if (phoneDigits.length < 10 || phoneDigits.length > 15) {
        return NextResponse.json(
          { error: 'Invalid phone number. Must be 10-15 digits.' },
          { status: 400, headers: corsHeaders }
        );
      }
      
      // Create lead document
      const lead = {
        id: uuidv4(),
        fullName: body.fullName,
        email: body.email.toLowerCase(),
        phone: body.phone,
        fromAirport: body.fromAirport,
        toAirport: body.toAirport,
        departureDate: body.departureDate,
        returnDate: body.returnDate || null,
        airline: body.airline,
        price: parseFloat(body.price),
        createdAt: new Date(),
        status: 'new'
      };
      
      // Insert into MongoDB
      const db = await getDatabase();
      const result = await db.collection('leads').insertOne(lead);
      
      if (result.acknowledged) {
        return NextResponse.json(
          { 
            success: true, 
            message: 'Lead submitted successfully',
            leadId: lead.id
          },
          { status: 201, headers: corsHeaders }
        );
      } else {
        throw new Error('Failed to insert lead into database');
      }
    }

    return NextResponse.json(
      { error: 'Endpoint not found' },
      { status: 404, headers: corsHeaders }
    );
  } catch (error) {
    console.error('POST Error:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: error.message },
      { status: 500, headers: corsHeaders }
    );
  }
}

// PUT handler
export async function PUT(request) {
  return NextResponse.json(
    { error: 'Method not implemented' },
    { status: 501, headers: corsHeaders }
  );
}

// DELETE handler
export async function DELETE(request) {
  return NextResponse.json(
    { error: 'Method not implemented' },
    { status: 501, headers: corsHeaders }
  );
}