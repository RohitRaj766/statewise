import { NextResponse } from 'next/server';

const CSC_BASE = 'https://api.countrystatecity.in/v1';

export interface CscCity {
  id: number;
  name: string;
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ stateIso2: string }> }
) {
  const apiKey = process.env.CSC_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
  }

  const { stateIso2 } = await params;

  if (!stateIso2 || !/^[A-Z]{2,}$/.test(stateIso2.toUpperCase())) {
    return NextResponse.json({ error: 'Invalid state ISO2 code' }, { status: 400 });
  }

  try {
    const res = await fetch(
      `${CSC_BASE}/countries/IN/states/${stateIso2.toUpperCase()}/cities`,
      {
        headers: { 'X-CSCAPI-KEY': apiKey },
        next: { revalidate: 86400 }, // cache for 24 h
      }
    );

    if (!res.ok) {
      return NextResponse.json(
        { error: `Upstream error: ${res.status}` },
        { status: res.status }
      );
    }

    const cities: CscCity[] = await res.json();
    return NextResponse.json(cities);
  } catch (err) {
    console.error(`[/api/states/${stateIso2}/cities] fetch error:`, err);
    return NextResponse.json({ error: 'Failed to fetch cities' }, { status: 502 });
  }
}
