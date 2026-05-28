import json
import os
import sqlite3
from pathlib import Path

conn = sqlite3.connect('AttacksDB.db')
cursor = conn.cursor()

PLACES = ["id","name", "description", "x_mitre_platforms", "x_mitre_detection", "phase_name"]
folder_path = Path("attack-pattern")

def getdata(json_file):
    values = []
    data = json.load(json_file)
    data = data["objects"][0]
    for item in PLACES:
        print(data.get(item, "NA"))
        if item == "phase_name":
            secdata = data["kill_chain_phases"][0]
            print(secdata)
            for i in secdata:
                print(i)
                if i == "phase_name":
                    print(secdata.get(item, "NA"))
                    values.append(secdata.get(item, "NA"))
        else:
            values.append(data.get(item, "NA"))

        #values.append(data.get(item, "NA"))
    values[3] = ", ".join(str(i) for i in values[3])

    return tuple(values)

all_data = []


def main():
    for file in os.listdir(folder_path):
        if file.endswith(".json"):
            file_path = folder_path / file
            if "done_" not in file_path.name:
                with open(file_path, "r") as json_file:
                    data = getdata(json_file)
                    cursor.execute('''INSERT INTO Attacks (Id, Name, Description, x_mitre_platforms, x_mitre_detection, phase_name) VALUES (?, ?, ?, ?, ?, ?)''', data)
                    conn.commit()

                file_path.rename(folder_path / ("done_" + file))
        


if __name__ == "__main__":
    main()
