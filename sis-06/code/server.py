"""Fictional recording booth quote endpoint."""
import json
import re
from decimal import Decimal
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.parse import parse_qs, urlsplit

FIELDS = {"minutes", "rate", "available"}


def validate(query):
    if len(query) > 256:
        return None
    values = parse_qs(query, keep_blank_values=True)
    if values.keys() != FIELDS or any(len(items) != 1 for items in values.values()):
        return None
    minutes, rate, available = (values[key][0] for key in
                                ("minutes", "rate", "available"))
    if not re.fullmatch(r"[0-9]{1,3}", minutes):
        return None
    if not re.fullmatch(r"[0-9]{1,3}\.[0-9]{2}", rate):
        return None
    if available not in {"yes", "no"}:
        return None
    if not (1 <= int(minutes) <= 480 and Decimal("0.01") <= Decimal(rate) <= 100):
        return None
    return int(minutes), Decimal(rate), available


def quote(fields):
    if fields is None:
        return 400, "INVALID", None
    minutes, rate, available = fields
    if available == "no":
        return 409, "UNAVAILABLE", None
    return 200, "OK", f"{minutes * rate:.2f}"


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        target = urlsplit(self.path)
        if target.path != "/quote":
            self.send_error(404)
            return
        self.respond(*quote(validate(target.query)))

    def respond(self, status, result, total):
        body = json.dumps({"status": result, "total": total}).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


if __name__ == "__main__":
    HTTPServer(("127.0.0.1", 8060), Handler).serve_forever()
