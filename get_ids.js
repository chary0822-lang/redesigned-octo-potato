const https = require('https');
https.get('https://www.youtube.com/results?search_query=boat+fishing', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const matches = data.match(/"videoId":"([a-zA-Z0-9_-]{11})"/g);
    console.log(matches ? matches.slice(0,2) : "none");
  });
});
