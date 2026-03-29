exports.handler = async (event) => {
  const API_KEY = '8b5b1cce7f3c5ae8568862dfc32468c8';
  const API_BASE = 'https://v3.football.api-sports.io';

  const path = event.queryStringParameters?.path || '/fixtures';
  const params = { ...event.queryStringParameters };
  delete params.path;

  const query = new URLSearchParams(params).toString();
  const url = `${API_BASE}${path}${query ? '?' + query : ''}`;

  try {
    const response = await fetch(url, {
      headers: { 'x-apisports-key': API_KEY }
    });
    const data = await response.json();

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'public, max-age=60'
      },
      body: JSON.stringify(data)
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message })
    };
  }
};
