const sendToTheGiver = async (command, data, opts = {}) => {
    const endpoint = process.env.NEXT_PUBLIC_BACKEND_URL + '/handle-booking';
    
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(opts.headers || {}),
      },
      body: JSON.stringify({ command, data }),
      signal: opts.signal,
      ...opts.fetch,
    });

    if (!res.ok) {
      const text = await res.text().catch(() => res.statusText);
      throw new Error(`the-giver error ${res.status}: ${text}`);
    }

    return (await res.json()).response;
};


export default sendToTheGiver;