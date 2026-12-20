const apiBaseUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:3001';

export async function getApiHealth() {
  const response = await fetch(`${apiBaseUrl}/api/health`);
  if (!response.ok) throw new Error(`API merespons ${response.status}`);
  return (await response.json()) as { status: string; service: string };
}
