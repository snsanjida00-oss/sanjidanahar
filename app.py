"""Local preview: python app.py  (GitHub Pages does not run Python)."""
import functools, http.server, os, webbrowser

PORT = 8000
folder = os.path.dirname(os.path.abspath(__file__))
handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=folder)

with http.server.ThreadingHTTPServer(("127.0.0.1", PORT), handler) as server:
    url = f"http://127.0.0.1:{PORT}"
    print("Website:", url, "(press Ctrl+C to stop)")
    webbrowser.open(url)
    server.serve_forever()
