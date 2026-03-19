const API_KEY = '29dc044276da75543e3e8afc5a870a66';

export default {
  async fetch(request) {
    const url = new URL(request.url);
    
    if (url.pathname === '/health') {
      return new Response(JSON.stringify({ ok: true }));
    }
    
    const target = 'https://api.heikebook.com' + url.pathname + '?' + url.searchParams.toString() + '&key=' + API_KEY;
    const resp = await fetch(target, {
      headers: {
        'Authorization': 'Bearer ' + API_KEY,
        'X-Api-Key': API_KEY
      }
    });
    
    return new Response(await resp.text(), {
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
    });
  }
};
