var i=String.raw`
import io as _io, json as _json, traceback as _traceback, sys as _sys
_payload = _json.loads(_forge_payload)
_limit = _payload['outputLimitBytes']
_used = [0]
class _OutputLimit(BaseException):
    pass
class _BoundedText(_io.StringIO):
    def write(self, text):
        data = text.encode('utf-8')
        remaining = max(0, _limit - _used[0])
        if len(data) > remaining:
            _io.StringIO.write(self, data[:remaining].decode('utf-8', errors='ignore'))
            _used[0] += remaining
            raise _OutputLimit()
        _used[0] += len(data)
        return _io.StringIO.write(self, text)
_out, _err = _BoundedText(), _BoundedText()
_passed = None
try:
    _scope = {'__name__': '__main__', '__builtins__': __builtins__}
    _old_stdout, _old_stderr = _sys.stdout, _sys.stderr
    _sys.stdout, _sys.stderr = _out, _err
    try:
        exec(compile(_payload['source'], 'learner.py', 'exec'), _scope)
        if _payload['mode'] == 'grade':
            exec(compile(_payload['tests'], 'chapter_tests.py', 'exec'), _scope)
            _passed = True
    finally:
        _sys.stdout, _sys.stderr = _old_stdout, _old_stderr
except _OutputLimit:
    _io.StringIO.write(_err, 'Output limit exceeded (16 KiB).\\n')
    _passed = False if _payload['mode'] == 'grade' else None
except BaseException:
    _traceback.print_exc(file=_err)
    _passed = False if _payload['mode'] == 'grade' else None
_json.dumps({'stdout': _out.getvalue(), 'stderr': _err.getvalue(), 'passed': _passed})
`,s;async function a(){if(s)return;let e=new URL("../vendor/pyodide/",import.meta.url).href,{loadPyodide:t}=await import(new URL("pyodide.mjs",e).href);s=await t({indexURL:e})}async function o(e){await a(),s.globals.set("_forge_payload",JSON.stringify({mode:e.op,source:e.source,tests:e.tests,outputLimitBytes:e.outputLimitBytes}));try{return JSON.parse(await s.runPythonAsync(i))}finally{s.globals.delete("_forge_payload")}}self.onmessage=async({data:e})=>{try{let t=e.op==="init"?(await a(),{ready:!0}):await o(e);self.postMessage({id:e.id,ok:!0,result:t})}catch(t){self.postMessage({id:e.id,ok:!1,error:{message:String(t?.message??t)}})}};
