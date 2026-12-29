#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
Sign up at https://vincario.com/create-account/ and request API keys
See API documentation at https://vincario.com/api-docs/3.2/
"""

import json
import requests

vin = "WF0MXXGBWM8R43240"

apiKey = "vinc_YOUR_API_KEY"

apiPrefix = "https://api.vincario.com/3.2"

url = apiPrefix+"/decode/info/"+vin.upper()+".json"
headers = {"Authorization": "Bearer "+apiKey}

json_data = requests.get(url, headers=headers).json()
print(json_data)