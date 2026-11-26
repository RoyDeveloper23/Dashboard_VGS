import csv
import json
import re
from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent
CSV_PATH = ROOT / "data" / "vgsales.csv"
JSON_PATH = ROOT / "data" / "vgsales.json"

REQUIRED_FIELDS = ("Name", "Platform", "Genre")
SALES_FIELDS = (
    "NA_Sales",
    "EU_Sales",
    "JP_Sales",
    "Other_Sales",
    "Global_Sales",
)
NUMBER_PATTERN = re.compile(r"[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][-+]?\d+)?")
YEAR_PATTERN = re.compile(r"\d{1,4}")


def is_missing(value):
    return not value or value.upper() == "N/A"


def parse_sales(value):
    if not NUMBER_PATTERN.fullmatch(value):
        return 0.0
    number = float(value)
    if number != number or abs(number) == float("inf"):
        return 0.0
    return float(f"{number:.2f}")


def main():
    records = []
    read_count = 0

    with CSV_PATH.open("r", encoding="utf-8-sig", newline="") as source:
        for row in csv.DictReader(source):
            read_count += 1
            values = {
                key: (value or "").strip()
                for key, value in row.items()
                if key is not None
            }

            if any(is_missing(values.get(field, "")) for field in REQUIRED_FIELDS):
                continue

            year = values.get("Year", "")
            if not YEAR_PATTERN.fullmatch(year):
                continue
            try:
                rank = int(values.get("Rank", ""))
            except ValueError:
                continue

            record = {
                "Rank": rank,
                "Name": values["Name"],
                "Platform": values["Platform"],
                "Year": f"{int(year):04d}-01-01",
                "Genre": values["Genre"],
                "Publisher": (
                    "Unknown"
                    if is_missing(values.get("Publisher", ""))
                    else values["Publisher"]
                ),
            }
            record.update(
                {field: parse_sales(values.get(field, "")) for field in SALES_FIELDS}
            )
            records.append(record)

    JSON_PATH.write_text(
        json.dumps(records, indent=2, ensure_ascii=False, allow_nan=False) + "\n",
        encoding="utf-8",
    )
    print(
        f"Leídos: {read_count}; válidos: {len(records)}; "
        f"descartados: {read_count - len(records)}"
    )


if __name__ == "__main__":
    main()
