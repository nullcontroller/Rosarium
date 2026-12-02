"""Local-only review server; no Tailscale or production configuration changes."""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class ReviewHandler(SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"


class ReviewServer(ThreadingHTTPServer):
    # Browsers may request a whole SVG gallery eagerly when scripting is off.
    # Keep the local preview's short connection bursts out of the default queue.
    request_queue_size = 64


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--directory", required=True)
    parser.add_argument("--port", type=int, default=4325)
    args = parser.parse_args()
    root = Path(args.directory).resolve(strict=True)
    if not root.is_dir():
        parser.error("Review root must be a directory")
    server = ReviewServer(("127.0.0.1", args.port), partial(ReviewHandler, directory=str(root)))
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
