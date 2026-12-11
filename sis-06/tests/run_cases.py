"""Replay the same fixtures against both local implementations."""
import csv
import json
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import urlencode
from urllib.request import urlopen

STATUS = {"OK": 200, "INVALID": 400, "UNAVAILABLE": 409}


def request(port, query):
    try:
        response = urlopen(f"http://127.0.0.1:{port}/quote?{query}", timeout=5)
    except HTTPError as error:
        response = error
    with response:
        return response.status, response.headers.get_content_type(), json.load(response)


def main():
    with Path(__file__).with_name("cases.tsv").open(newline="") as source:
        cases = list(csv.DictReader(source, delimiter="\t"))
    cases = [
        (f"T{i}", urlencode({key: row[key] for key in ("minutes", "rate", "available")}),
         row["status"], row["total"] or None)
        for i, row in enumerate(cases, 1)
    ]
    cases += [
        ("R1", "minutes=60&rate=2.50&available=yes&currency=credits", "INVALID", None),
        ("R2", "minutes=60&minutes=30&rate=2.50&available=yes", "INVALID", None),
        ("R3", "minutes=0&rate=2.50&available=no", "INVALID", None),
    ]
    failures = 0
    for label, port in (("code", 8060), ("lowcode", 8061)):
        print(f"{label} | port {port}")
        for case, query, status, total in cases:
            expected = STATUS[status], "application/json", {"status": status, "total": total}
            try:
                observed = request(port, query)
            except (OSError, ValueError) as error:
                print(f"{case} FAIL {error}")
                failures += 1
                continue
            passed = observed == expected
            failures += not passed
            print(f"{case} {'PASS' if passed else 'FAIL'} HTTP {observed[0]} {json.dumps(observed[2])}")
    return bool(failures)


if __name__ == "__main__":
    raise SystemExit(main())
