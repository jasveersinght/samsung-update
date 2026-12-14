import http.server
import os
import re
import sys

PORT = 8085


class RangeHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def end_headers(self):
        self.send_header('Accept-Ranges', 'bytes')
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.send_header('Access-Control-Allow-Origin', '*')
        super().end_headers()

    def send_head(self):
        if 'Range' not in self.headers:
            self.range = None
            return super().send_head()

        path = self.translate_path(self.path)
        if not os.path.isfile(path):
            self.range = None
            return super().send_head()

        try:
            f = open(path, 'rb')
        except OSError:
            self.send_error(http.HTTPStatus.NOT_FOUND, 'File not found')
            return None

        fs = os.fstat(f.fileno())
        total_length = fs.st_size

        range_header = self.headers.get('Range')
        m = re.match(r'bytes=(\d+)-(\d*)', range_header)
        if not m:
            f.close()
            self.range = None
            return super().send_head()

        start = int(m.group(1))
        end = int(m.group(2)) if m.group(2) else total_length - 1
        end = min(end, total_length - 1)
        if start >= total_length or start > end:
            self.send_error(http.HTTPStatus.REQUESTED_RANGE_NOT_SATISFIABLE)
            f.close()
            return None

        self.send_response(http.HTTPStatus.PARTIAL_CONTENT)
        self.send_header('Content-Type', self.guess_type(path))
        self.send_header('Content-Range', f'bytes {start}-{end}/{total_length}')
        self.send_header('Content-Length', str(end - start + 1))
        self.end_headers()
        f.seek(start)
        self.range = (start, end)
        return f

    def copyfile(self, source, outputfile):
        if not getattr(self, 'range', None):
            try:
                super().copyfile(source, outputfile)
            except (ConnectionResetError, ConnectionAbortedError, BrokenPipeError):
                pass
            return
        start, end = self.range
        bytes_to_read = end - start + 1
        buffer_size = 64 * 1024
        while bytes_to_read > 0:
            chunk_size = min(buffer_size, bytes_to_read)
            data = source.read(chunk_size)
            if not data:
                break
            try:
                outputfile.write(data)
            except (ConnectionResetError, ConnectionAbortedError, BrokenPipeError):
                break
            bytes_to_read -= len(data)


class ThreadingRangeServer(http.server.ThreadingHTTPServer):
    allow_reuse_address = True
    daemon_threads = True


if __name__ == '__main__':
    with ThreadingRangeServer(("", PORT), RangeHTTPRequestHandler) as httpd:
        print(f"Serving multi-threaded HTTP on port {PORT} with Range Support (HTTP 206) ...")
        sys.stdout.flush()
        httpd.serve_forever()
