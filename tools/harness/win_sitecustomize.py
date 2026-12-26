# Repo tools were written on Linux: text files are written with LF, not CRLF.
import builtins, io
_o = io.open
def open(file, mode='r', buffering=-1, encoding=None, errors=None, newline=None, closefd=True, opener=None):
    if newline is None and 'b' not in mode and any(c in mode for c in 'wax+'):
        newline = '\n'
    return _o(file, mode, buffering, encoding, errors, newline, closefd, opener)
builtins.open = io.open = open
