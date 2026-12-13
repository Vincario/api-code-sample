// Sign up at https://vincario.com/create-account/ and request API keys
// See API documentation at https://vincario.com/api-docs/3.2/

const https = require('https');

module.exports = function vinDecoder(id, vin = null) {
  let apiKey = 'vinc_YOUR_API_KEY';

  let apiPrefix = "https://api.vincario.com/3.2";
  let action = (id === "info") ? "decode/info" : id;

  let path = apiPrefix + '/' + action + (vin ? '/' + vin : '') + '.json';
  let options = {
    headers: { 'Authorization': 'Bearer ' + apiKey }
  };

  return new Promise((resolve, reject) => {
    https.get(path, options, (resp) => {
      let data = '';

      resp.on('data', (chunk) => {
        data += chunk;
      });

      resp.on('end', () => {
        resolve(data)
      });

    }).on("error", (err) => {
      reject(err);
    });
  });
}