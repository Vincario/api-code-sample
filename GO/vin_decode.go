// Sign up at https://vincario.com/create-account/ and request API keys
// See API documentation at https://vincario.com/api-docs/3.2/

package main

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
)

func main() {
	apiPrefix := "https://api.vincario.com/3.2"
	apiKey := "vinc_YOUR_API_KEY"
	id := "decode"
	vin := "WF0MXXGBWM8R43240"

	// url with API access
	url := apiPrefix + "/" + id + "/" + vin + ".json"

	req, _ := http.NewRequest("GET", url, nil)
	req.Header.Set("Authorization", "Bearer "+apiKey)

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		log.Println("URL is incorrect", err)
	}

	// decode JSON from response body
	var data map[string]interface{}
	err = json.NewDecoder(resp.Body).Decode(&data)
	if err != nil {
		log.Println("Unable to decode", err)
	}
	defer resp.Body.Close()

	fmt.Print(data)
}
