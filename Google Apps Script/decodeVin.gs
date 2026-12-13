// Sign up at https://vincario.com/create-account/ and request API keys
// See API documentation at https://vincario.com/api-docs/3.2/

function decodeVin(vin) {
  const API_KEY = "vinc_YOUR_API_KEY"; // Your API key
  const apiBaseUrl = "https://api.vincario.com/3.2";
  const upperVin = vin.toUpperCase();

  const result = UrlFetchApp.fetch(`${apiBaseUrl}/decode/${upperVin}.json`, {
    headers: { Authorization: `Bearer ${API_KEY}` }
  });
  return JSON.parse(result.getContentText());
}