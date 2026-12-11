# Recording booth quote

From `sis-06`, run the server and use a second terminal for curl.

```sh
python3 code/server.py
curl -sS 'http://127.0.0.1:8060/quote?minutes=60&rate=2.50&available=yes'
```

Expect HTTP 200 and a JSON object with status OK and total 150.00.
Python 3.12 was used. The application uses the standard library.
