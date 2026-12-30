from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from pathlib import Path
import os, sys, threading, webbrowser

ROOT=Path(__file__).resolve().parent
HOST='127.0.0.1'; PORT=4173
Handler=partial(SimpleHTTPRequestHandler, directory=str(ROOT))
try:
    httpd=ThreadingHTTPServer((HOST,PORT),Handler)
except OSError as e:
    print('\nCineFlow could not start on http://localhost:4173')
    print('Another app is already using port 4173. If an older CineFlow window is open, close its server window and run start.bat again.')
    print(f'Details: {e}')
    input('\nPress Enter to close...')
    sys.exit(1)
url=f'http://localhost:{PORT}'
print(f'\nCineFlow 1.0.2 - Sandalwood Edition')
print(f'Local website: {url}')
print('Keep this window open while using CineFlow. Press Ctrl+C to stop.\n')
threading.Timer(.6, lambda: webbrowser.open(url)).start()
try: httpd.serve_forever()
except KeyboardInterrupt: pass
finally: httpd.server_close()
