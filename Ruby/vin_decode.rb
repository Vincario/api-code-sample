# Sign up at https://vincario.com/create-account/ and request API keys
# See API documentation at https://vincario.com/api-docs/3.2/

require 'httparty'

api_prefix = "https://api.vincario.com/3.2"
api_key = "vinc_YOUR_API_KEY"
id = "decode"
vin = "WF0MXXGBWM8R43240"

result = HTTParty.get(
  "#{api_prefix}/#{id}/#{vin}.json",
  headers: { "Authorization" => "Bearer #{api_key}" }
)