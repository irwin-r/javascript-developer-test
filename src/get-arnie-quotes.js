const { httpGet } = require('./mock-http-interface');

const HTTP_STATUS_OK = 200;

const SUCCESS_KEY = 'Arnie Quote';
const FAILURE_KEY = 'FAILURE';

function parseMessage(body) {
  try {
    const parsed = JSON.parse(body);
    return parsed.message || '';
  } catch {
    return '';
  }
}

function formatResult(status, body) {
  const key = status === HTTP_STATUS_OK
      ? SUCCESS_KEY
      : FAILURE_KEY;

  return {
    [key]: parseMessage(body),
  }
}

async function getArnieQuote(url) {
  const { body, status } = await httpGet(url);

  return formatResult(status, body);
}

async function getArnieQuotes(urls) {
  return Promise.all(urls.map(getArnieQuote));
}

module.exports = {
  getArnieQuotes,
};
