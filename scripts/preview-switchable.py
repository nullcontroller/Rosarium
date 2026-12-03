"""Isolated loopback server for old-to-new worker tests; no public routing/config."""
import argparse,json
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from functools import partial
class Handler(SimpleHTTPRequestHandler):
 def do_GET(self):
  selected=Path(self.selector).read_text(encoding='utf8').strip()
  if selected not in self.roots: self.send_error(503);return
  self.directory=self.roots[selected];super().do_GET()
 def end_headers(self):
  self.send_header('Cache-Control','no-cache');super().end_headers()
class Server(ThreadingHTTPServer):request_queue_size=64
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('--baseline',required=True);p.add_argument('--current',required=True);p.add_argument('--selector',required=True);p.add_argument('--port',type=int,default=4347);a=p.parse_args()
 Handler.roots={k:str(Path(v).resolve(strict=True)) for k,v in [('baseline',a.baseline),('current',a.current)]};Handler.selector=str(Path(a.selector).resolve(strict=True))
 Server(('127.0.0.1',a.port),Handler).serve_forever()
