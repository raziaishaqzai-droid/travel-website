// services/api.ts

const API_BASE_URL = 'https://travel-website-dovf.onrender.com';

// ============ Destinations ============
export async function fetchDestinations() {
  const response = await fetch(`${API_BASE_URL}/destinations`);
  if (!response.ok) throw new Error('Failed to fetch destinations');
  return response.json();
}

export async function fetchDestinationById(id: string) {
  const response = await fetch(`${API_BASE_URL}/destinations/${id}`);
  if (!response.ok) throw new Error('Failed to fetch destination');
  return response.json();
}

export async function addDestination(destination: any) {
  const response = await fetch(`${API_BASE_URL}/destinations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(destination),
  });
  if (!response.ok) throw new Error('Failed to add destination');
  return response.json();
}

export async function updateDestination(id: string, destination: any) {
  const response = await fetch(`${API_BASE_URL}/destinations/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(destination),
  });
  if (!response.ok) throw new Error('Failed to update destination');
  return response.json();
}

export async function deleteDestination(id: string) {
  const response = await fetch(`${API_BASE_URL}/destinations/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to delete destination');
  return response.json();
}

// ============ Hotels ============
export async function fetchHotels() {
  const response = await fetch(`${API_BASE_URL}/hotels`);
  if (!response.ok) throw new Error('Failed to fetch hotels');
  return response.json();
}

export async function fetchHotelById(id: string) {
  const response = await fetch(`${API_BASE_URL}/hotels/${id}`);
  if (!response.ok) throw new Error('Failed to fetch hotel');
  return response.json();
}

export async function addHotel(hotel: any) {
  const response = await fetch(`${API_BASE_URL}/hotels`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(hotel),
  });
  if (!response.ok) throw new Error('Failed to add hotel');
  return response.json();
}

export async function updateHotel(id: string, hotel: any) {
  const response = await fetch(`${API_BASE_URL}/hotels/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(hotel),
  });
  if (!response.ok) throw new Error('Failed to update hotel');
  return response.json();
}

export async function deleteHotel(id: string) {
  const response = await fetch(`${API_BASE_URL}/hotels/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to delete hotel');
  return response.json();
}

// ============ Bookings ============
export async function fetchBookings() {
  const response = await fetch(`${API_BASE_URL}/bookings`);
  if (!response.ok) throw new Error('Failed to fetch bookings');
  return response.json();
}

export async function addBooking(booking: any) {
  const response = await fetch(`${API_BASE_URL}/bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(booking),
  });
  if (!response.ok) throw new Error('Failed to add booking');
  return response.json();
}

// ============ Users ============
export async function fetchUsers() {
  const response = await fetch(`${API_BASE_URL}/users`);
  if (!response.ok) throw new Error('Failed to fetch users');
  return response.json();
}

export async function addUser(user: any) {
  const response = await fetch(`${API_BASE_URL}/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(user),
  });
  if (!response.ok) throw new Error('Failed to add user');
  return response.json();
}