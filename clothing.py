# Local testing only: run "python serve.py", then open http://localhost:8000/clothing_2.html
import functools, http.server, pathlib

folder = pathlib.Path(__file__).parent
handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=folder)
http.server.ThreadingHTTPServer(("127.0.0.1", 8000), handler).serve_forever()
