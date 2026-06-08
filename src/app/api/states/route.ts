import { NextResponse } from 'next/server';

const CSC_BASE = 'https://api.countrystatecity.in/v1';

export interface CscState {
  id: number;
  name: string;
  iso2: string;
  country_id: number;
  country_code: string;
  latitude: string;
  longitude: string;
  timezone: string;
}

export async function GET() {
  const apiKey = process.env.CSC_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
  }

  try {
    const res = await fetch(`${CSC_BASE}/countries/IN/states`, {
      headers: { 'X-CSCAPI-KEY': apiKey },
      next: { revalidate: 86400 }, // cache for 24 h — states rarely change
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: `Upstream error: ${res.status}` },
        { status: res.status }
      );
    }

    const states: CscState[] = await res.json();
    return NextResponse.json(states);
  } catch (err) {
    console.error('[/api/states] fetch error:', err);
    return NextResponse.json({ error: 'Failed to fetch states' }, { status: 502 });
  }
}
