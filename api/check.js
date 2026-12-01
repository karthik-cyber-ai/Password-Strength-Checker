'use strict';

const { checkPassword, MAX_LENGTH } = require('../checker');

module.exports = function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Allow', 'POST');
    return res.end(JSON.stringify({ error: 'Method not allowed.' }));
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      res.statusCode = 400;
      return res.end(JSON.stringify({ error: 'Request body is not valid JSON.' }));
    }
  }

  if (!body || typeof body.password !== 'string') {
    res.statusCode = 400;
    return res.end(JSON.stringify({ error: 'Send a JSON body like {"password": "..."}.' }));
  }

  if (body.password.length > MAX_LENGTH) {
    res.statusCode = 400;
    return res.end(JSON.stringify({ error: `Passwords can be up to ${MAX_LENGTH} characters.` }));
  }

  res.statusCode = 200;
  return res.end(JSON.stringify(checkPassword(body.password)));
};
