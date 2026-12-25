const API_URL = 'https://hubbub.events/api/v1/events?limit=6';

export async function getEvents() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error('Could not load events');
  }

  const result = await response.json();

  const apiEvents = result.events.map((item) => ({
    id: item.id,
    title: item.title,
    description: item.description || 'No description available.',
    location: item.venue || 'Location not specified',
    category: item.categories?.[0] || 'General',
    date: new Date(item.startsAt).toLocaleDateString(),
    organizer: item.organizer || 'Event organizer'
  }));

  const savedEvents = JSON.parse(
    localStorage.getItem('events') || '[]'
  );

  return [...savedEvents, ...apiEvents];
}