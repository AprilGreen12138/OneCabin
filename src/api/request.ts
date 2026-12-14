import api from './api';

export async function location(name: string) {
  const params = new URLSearchParams({
    name: name,
    count: '1',
  });

  const response = await fetch(`${api.location.url}?${params}`, {
    method: api.location.method,
  });

  return response.json();
}

export async function weather(latitude: number, longitude: number) {
  const params = new URLSearchParams({
    latitude: latitude.toString(),
    longitude: longitude.toString(),
  });

  const response = await fetch(`${api.weather.url}?${params}`, {
    method: api.weather.method,
  });

  return response.json();
}
