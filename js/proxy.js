// js/proxy.js
const express = require('express');
const proxy = require('express-http-proxy');
const app = express();

app.use(express.static('..')); // Serve static files from project root
app.use('/api', proxy('http://puc.ac.bd:8016', {
  proxyReqPathResolver: (req) => {
    const path = `/api${req.url}`;
    console.log(`Proxying request to: http://puc.ac.bd:8016${path}`);
    return path;
  },
  proxyReqOptDecorator: (proxyReqOpts, srcReq) => {
    console.log('Proxy request headers:', proxyReqOpts.headers);
    return proxyReqOpts;
  },
  userResDecorator: (proxyRes, proxyResData, userReq, userRes) => {
    console.log(`Proxy response: Status=${proxyRes.statusCode}, Content-Type=${proxyRes.headers['content-type']}`);
    return proxyResData;
  },
  onError: (err, req, res) => {
    console.error('Proxy error:', err);
    res.status(500).send('Proxy error: ' + err.message);
  }
}));

app.listen(8000, () => console.log('Proxy running on http://localhost:8000'));