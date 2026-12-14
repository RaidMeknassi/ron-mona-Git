import json
import yaml

with open("server.json") as f:
    data = json.load(f)

with open("server_from_json.yaml", "w") as f:
    yaml.safe_dump(data, f, sort_keys=False)
