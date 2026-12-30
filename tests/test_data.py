import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def test_opportunities_json_is_valid_and_nonempty():
    data = json.loads((ROOT / "data" / "opportunities.json").read_text(encoding="utf-8"))
    assert isinstance(data, list)
    assert data


def test_data_validator_passes():
    result = subprocess.run(
        [sys.executable, str(ROOT / "check_data.py")],
        cwd=ROOT,
        capture_output=True,
        text=True,
    )
    assert result.returncode == 0, result.stdout + result.stderr


def test_all_roles_have_official_https_links():
    data = json.loads((ROOT / "data" / "opportunities.json").read_text(encoding="utf-8"))
    assert all(item["source_url"].startswith("https://") for item in data)
