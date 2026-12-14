import yaml

with open("config.yaml", "r") as f:
    config = yaml.safe_load(f)

print(config)
print(config["server"]["port"])
print(config["server"].get("timeout", 30))
for admin in config["admins"]:
    print(admin)
