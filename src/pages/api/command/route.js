export async function POST(request) {
  const { command, payload } = await request.json();

  switch (command) {
    case 'getKpi':
      return Response.json({ ok: true, data: { value: Math.random()*1000 } });
    case 'syncData':
      console.log('Pretending to sync data…', payload);
      return Response.json({ ok: true, message: 'Sync started' });
    default:
      return Response.json({ ok: false, error: 'Unknown command'}, { status: 400 });
  }
}