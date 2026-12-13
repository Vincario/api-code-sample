// Sign up at https://vincario.com/create-account/ and request API keys
// See API documentation at https://vincario.com/api-docs/3.2/

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;

public class ConnectToVincarioAPI {

	public static void main(String[] args) {

        String apiBaseUrl = "https://api.vincario.com/3.2";
		String apiKey = "vinc_YOUR_API_KEY";
		String vin = "WF0MXXGBWM8R43240";
		String action = "decode";

		try {
			String requestUrl = apiBaseUrl + "/" + action + "/" + vin + ".json";
			URL url = new URL(requestUrl);
			HttpURLConnection con = (HttpURLConnection) url.openConnection();
			con.setRequestMethod("GET");
			con.setRequestProperty("Authorization", "Bearer " + apiKey);

			BufferedReader in;
			in = new BufferedReader(new InputStreamReader(con.getInputStream()));

			String inputLine;
			StringBuffer response = new StringBuffer();

			while ((inputLine = in.readLine()) != null) {
				response.append(inputLine);
			}
			in.close();

			//print result
			System.out.println(response.toString());

		} catch (IOException e) {
			e.printStackTrace();
		}
	}
}
