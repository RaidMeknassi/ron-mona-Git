import json
import yaml

with open("server.yaml") as f:
    data = yaml.safe_load(f)

with open("server.json", "w") as f:
    json.dump(data, f, indent=2)
