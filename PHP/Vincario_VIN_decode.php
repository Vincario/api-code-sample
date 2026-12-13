<?php
// Sign up at https://vincario.com/create-account/ and request API keys
// See API documentation at https://vincario.com/api-docs/3.2/

$vin = "WF0MXXGBWM8R43240";
$id = "decode";

$apiKey = "vinc_YOUR_API_KEY"; // Your API key

$apiPrefix = "https://api.vincario.com/3.2";

$context = stream_context_create([
    "http" => [
        "header" => "Authorization: Bearer {$apiKey}",
    ],
]);

$data = file_get_contents("{$apiPrefix}/{$id}/{$vin}.json", false, $context);
$result = json_decode($data);

$decodedData = [];
foreach ($result->decode as $data) {
    $decodedData[$data->label] = $data->value;
}

echo "Make: " . $decodedData["Make"] . "\n";
echo "Model: " . $decodedData["Model"] . "\n\n";

print_r($result);