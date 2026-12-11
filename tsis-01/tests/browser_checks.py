"""Run with Python Playwright and Chromium installed. Optionally pass a deployed HTTPS URL."""
import functools
import json
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os
import sys
from threading import Thread
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
server = ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(
    SimpleHTTPRequestHandler, directory=ROOT / "site"))
Thread(target=server.serve_forever, daemon=True).start()
url = sys.argv[1] if len(sys.argv) > 1 else f"http://127.0.0.1:{server.server_port}/"
results = []
hosted = url.startswith("https:")

def check(identifier, category, steps, expected, test):
    try:
        observed = test()
        passed = bool(observed)
    except Exception as exc:
        observed = str(exc).splitlines()[0]
        passed = False
    results.append([identifier, category, steps, expected,
                    expected if passed else f"Condition failed ({observed})",
                    "PASS" if passed else "FAIL", "HTTPS Chromium" if url.startswith("https:") else "Local Chromium"])

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.environ.get("CHROMIUM", "/usr/bin/chromium"))
    page = browser.new_page(viewport={"width": 1366, "height": 900})
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(url)
    page.keyboard.press("Tab")
    page.keyboard.press("Enter")
    check("T-01", "accessibility", "Tab then Enter from fresh load", "Main receives keyboard focus", lambda: page.locator("#main:focus").count() == 1)
    page.locator('nav a[href="#work"]').click()
    check("T-02", "navigation", "Follow Work anchor", "Work fragment and two entries", lambda: page.url.endswith("#work") and page.locator(".entry").count() == 2)
    check("T-03", "links", "Inspect source destinations", "Three unique HTTPS GitHub links for se-practice", lambda: page.locator('a[href^="https://github.com/Osssaaa/se-practice"]').count() == 3 and len(set(page.locator('a[href^="https://"]').evaluate_all("(links) => links.map(link => link.href)"))) == 3)
    page.locator('nav a[href="#lab"]').click()
    page.locator('[data-lang="kk"]').click()
    check("T-04", "language switching", "Select Kazakh within Lab", "Same fragment, kk language and Kazakh title", lambda: page.url.endswith("#lab") and page.locator("html").get_attribute("lang") == "kk" and "Жұмыс дәптері" in page.title())
    page.reload()
    check("T-05", "language switching", "Reload Kazakh page", "Kazakh selection survives reload", lambda: page.locator('[data-lang="kk"]').get_attribute("aria-pressed") == "true")
    page.locator('[data-lang="ru"]').click()
    check("T-06", "language switching", "Select Russian", "Russian title, language and form label", lambda: "Рабочие заметки" in page.title() and page.locator("html").get_attribute("lang") == "ru" and "Пример баллов" in page.locator("label").inner_text())
    page.locator('[data-lang="en"]').click()
    page.locator('button[type="submit"]').click()
    check("T-07", "forms", "Submit default sample", "Values: 3 · Mean: 66.67", lambda: page.locator("#result").inner_text() == "Values: 3 · Mean: 66.67")
    page.locator("#scores").fill("101")
    page.locator('button[type="submit"]').click()
    check("T-08", "error handling", "Submit 101", "English validation error and aria-invalid", lambda: "between 0 and 100" in page.locator("#result").inner_text() and page.locator("#scores").get_attribute("aria-invalid") == "true")
    page.locator('[data-lang="kk"]').click()
    check("T-09", "accessibility", "Switch language with visible error", "Kazakh error in status element", lambda: "енгізіңіз" in page.locator('[role="status"]').inner_text())
    page.locator("#scores").fill("0, 100")
    page.locator('button[type="submit"]').click()
    check("T-10", "forms", "Correct error with boundary values", "Kazakh result 50 and invalid flag cleared", lambda: "50" in page.locator("#result").inner_text() and page.locator("#scores").get_attribute("aria-invalid") == "false")
    page.locator('[data-lang="en"]').click()
    page.goto(url)
    page.screenshot(path=ROOT / "evidence" / ("launch-desktop.png" if hosted else "desktop-en.png"), full_page=True)
    page.set_viewport_size({"width": 360, "height": 800})
    page.locator('[data-lang="kk"]').click()
    check("T-11", "responsive layout", "Render all locales at 360px", "No horizontal overflow in any locale", lambda: page.evaluate("""() => ['kk','ru','en'].every(code => {
      document.querySelector('[data-lang="' + code + '"]').click();
      return document.documentElement.scrollWidth === innerWidth;
    })"""))
    page.locator('[data-lang="kk"]').click()
    page.goto(url)
    page.screenshot(path=ROOT / "evidence" / ("launch-mobile.png" if hosted else "mobile-kk.png"), full_page=True)
    check("T-12", "browser compatibility", "Exercise rendering, language and demo in Chromium", "No uncaught exceptions", lambda: not errors)
    check("T-13", "maintainability", "Compare locale keys and runtime size", "All translation keys equal and runtime below 100 KB", lambda: page.evaluate("() => Object.values(locales).every(copy => Object.keys(copy).sort().join() === Object.keys(locales.en).sort().join())") and sum((ROOT / "site" / name).stat().st_size for name in ("index.html", "app.js", "locales.js", "style.css")) < 100_000)
    check("T-15", "accessibility", "Compare mobile control order with DOM", "Controls follow visual reading order", lambda: page.locator(".bar a, .bar button").evaluate_all("""items => items.every((item, i) => {
      if (!i) return true;
      const a = items[i - 1].getBoundingClientRect(), b = item.getBoundingClientRect();
      const aCenter = a.top + a.height / 2, bCenter = b.top + b.height / 2;
      return Math.abs(aCenter - bCenter) < 3 ? b.left >= a.left : bCenter > aCenter;
    })"""))
    check("T-14", "deployed-site" if hosted else "browser compatibility", "Inspect the rendered home page", "Dark theme stylesheet applies", lambda: page.locator("body").evaluate("(body) => getComputedStyle(body).backgroundColor") == "rgb(19, 20, 22)")
    browser.close()
server.shutdown()
print(json.dumps(results, ensure_ascii=False, indent=2))
sys.exit(any(row[5] != "PASS" for row in results))
