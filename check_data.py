import json
import sys
from datetime import date
from pathlib import Path
from urllib.parse import urlparse

DATA_FILE = Path(__file__).parent / "data" / "opportunities.json"
REQUIRED_FIELDS = {
    "id", "company", "title", "location", "work_mode", "employment_type",
    "experience_months", "graduation_year_requirement", "skills",
    "source_url", "last_checked", "fee_policy",
}
ALLOWED_MODES = {"remote", "hybrid", "onsite"}
ALLOWED_TYPES = {"internship", "full_time", "contract"}


def validate(opportunities):
    errors = []
    if not isinstance(opportunities, list):
        return ["The JSON file must contain a list of opportunities."]

    seen_ids, seen_urls = set(), set()
    for number, item in enumerate(opportunities, start=1):
        prefix = f"Opportunity {number}"
        if not isinstance(item, dict):
            errors.append(f"{prefix} must be a JSON object.")
            continue

        missing = REQUIRED_FIELDS - item.keys()
        if missing:
            errors.append(f"{prefix} is missing: {', '.join(sorted(missing))}")
            continue

        for field in ("id", "company", "title"):
            if not isinstance(item[field], str) or not item[field].strip():
                errors.append(f"{prefix}: '{field}' must be a non-empty string.")

        if item["id"] in seen_ids:
            errors.append(f"Duplicate opportunity ID: {item['id']}")
        seen_ids.add(item["id"])

        url = item["source_url"]
        parsed = urlparse(url) if isinstance(url, str) else None
        if not parsed or parsed.scheme != "https" or not parsed.netloc:
            errors.append(f"{prefix}: source_url must be a valid HTTPS URL.")
        elif url in seen_urls:
            errors.append(f"Duplicate source URL: {url}")
        seen_urls.add(url)

        if item["work_mode"] not in ALLOWED_MODES:
            errors.append(f"{prefix}: work_mode must be one of {sorted(ALLOWED_MODES)}.")
        if item["employment_type"] not in ALLOWED_TYPES:
            errors.append(f"{prefix}: employment_type must be one of {sorted(ALLOWED_TYPES)}.")

        experience = item["experience_months"]
        if not isinstance(experience, dict):
            errors.append(f"{prefix}: experience_months must be an object.")
        else:
            minimum, maximum = experience.get("min"), experience.get("max")
            for label, value in (("min", minimum), ("max", maximum)):
                if value is not None and (not isinstance(value, int) or value < 0):
                    errors.append(f"{prefix}: experience_months.{label} must be a non-negative integer or null.")
            if isinstance(minimum, int) and isinstance(maximum, int) and minimum > maximum:
                errors.append(f"{prefix}: minimum experience cannot exceed maximum experience.")

        if not isinstance(item["skills"], list) or not all(isinstance(s, str) for s in item["skills"]):
            errors.append(f"{prefix}: skills must be a list of strings.")

        try:
            if not isinstance(item["last_checked"], str):
                raise ValueError
            date.fromisoformat(item["last_checked"])
        except ValueError:
            errors.append(f"{prefix}: last_checked must use YYYY-MM-DD format.")

        if not isinstance(item["fee_policy"], str) or not item["fee_policy"].strip():
            errors.append(f"{prefix}: fee_policy must be a non-empty string.")

    return errors


def main():
    try:
        with DATA_FILE.open(encoding="utf-8") as file:
            opportunities = json.load(file)
    except (OSError, json.JSONDecodeError) as error:
        print(f"ERROR: Could not read opportunity data: {error}")
        return 1

    errors = validate(opportunities)
    if errors:
        for error in errors:
            print(f"ERROR: {error}")
        return 1

    print(f"Data is valid. {len(opportunities)} opportunity record(s) checked.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
