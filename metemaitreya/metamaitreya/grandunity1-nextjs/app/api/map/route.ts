import { NextRequest, NextResponse } from 'next/server';

export interface Location {
  latitude: number;
  longitude: number;
}

export interface GeocodeResult {
  latitude: number;
  longitude: number;
  formattedAddress: string;
}

export interface MapSearchResult {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  formattedAddress: string;
  type: string;
}

export async function geocodeAddress(address: string): Promise<GeocodeResult | null> {
  if (!process.env.MAPBOX_ACCESS_TOKEN) {
    throw new Error("Mapbox access token is not configured");
  }

  const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(address)}.json?access_token=${process.env.MAPBOX_ACCESS_TOKEN}&limit=1`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Geocoding failed: ${response.statusText}`);
  }

  const data = await response.json();

  if (!data.features || data.features.length === 0) {
    return null;
  }

  const feature = data.features[0];

  return {
    latitude: feature.center[1],
    longitude: feature.center[0],
    formattedAddress: feature.place_name,
  };
}

export async function reverseGeocodeLocation(location: Location): Promise<GeocodeResult | null> {
  if (!process.env.MAPBOX_ACCESS_TOKEN) {
    throw new Error("Mapbox access token is not configured");
  }

  const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${location.longitude},${location.latitude}.json?access_token=${process.env.MAPBOX_ACCESS_TOKEN}&limit=1`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Reverse geocoding failed: ${response.statusText}`);
  }

  const data = await response.json();

  if (!data.features || data.features.length === 0) {
    return null;
  }

  const feature = data.features[0];

  return {
    latitude: feature.center[1],
    longitude: feature.center[0],
    formattedAddress: feature.place_name,
  };
}

export async function searchMap(query: string, location?: Location): Promise<MapSearchResult[]> {
  if (!process.env.MAPBOX_ACCESS_TOKEN) {
    throw new Error("Mapbox access token is not configured");
  }

  let url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(query)}.json?access_token=${process.env.MAPBOX_ACCESS_TOKEN}&limit=10`;

  if (location) {
    url += `&proximity=${location.longitude},${location.latitude}`;
  }

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Map search failed: ${response.statusText}`);
  }

  const data = await response.json();

  if (!data.features || data.features.length === 0) {
    return [];
  }

  return data.features.map((feature: any) => ({
    id: feature.id,
    name: feature.text,
    latitude: feature.center[1],
    longitude: feature.center[0],
    formattedAddress: feature.place_name,
    type: feature.properties?.category || 'unknown',
  }));
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get('action');

  if (!action) {
    return NextResponse.json({ error: 'Action is required' }, { status: 400 });
  }

  try {
    switch (action) {
      case 'geocode': {
        const address = searchParams.get('address');
        if (!address) {
          return NextResponse.json({ error: 'Address is required' }, { status: 400 });
        }
        const result = await geocodeAddress(address);
        return NextResponse.json(result);
      }
      case 'reverseGeocode': {
        const lat = searchParams.get('lat');
        const lng = searchParams.get('lng');
        if (!lat || !lng) {
          return NextResponse.json({ error: 'Latitude and longitude are required' }, { status: 400 });
        }
        const result = await reverseGeocodeLocation({
          latitude: parseFloat(lat),
          longitude: parseFloat(lng),
        });
        return NextResponse.json(result);
      }
      case 'search': {
        const query = searchParams.get('query');
        const lat = searchParams.get('lat');
        const lng = searchParams.get('lng');
        if (!query) {
          return NextResponse.json({ error: 'Query is required' }, { status: 400 });
        }
        const location = lat && lng ? { latitude: parseFloat(lat), longitude: parseFloat(lng) } : undefined;
        const results = await searchMap(query, location);
        return NextResponse.json(results);
      }
      default:
        return NextResponse.json({ error: 'Unknown action' }, { status: 400 });
    }
  } catch (error) {
    console.error('Map operation failed:', error);
    return NextResponse.json({ error: 'Map operation failed' }, { status: 500 });
  }
}