import json,tempfile,unittest
from pathlib import Path
from unittest.mock import patch
import localization as l
import windows_runtime as wr

class LanguageTests(unittest.TestCase):
 def test_choice_is_persistent_and_independent_of_save_and_keys(self):
  with tempfile.TemporaryDirectory() as td,patch.object(l.backup_storage,'folder',return_value=Path(td)/'Backups'):
   l.save_language('fr');self.assertEqual(l.language(),'fr');self.assertEqual(l.text('Cancel'),'Annuler')
   self.assertEqual(json.loads(l.preference_file().read_text()),{'language':'fr'})
   l.save_language('en');self.assertEqual(l.text('Cancel'),'Cancel')
   with self.assertRaises(ValueError):l.save_language('../../other')
   self.assertEqual(l.language(),'en')
 def test_http_language_is_available_before_agreement_but_checks_origin(self):
  import server,threading,urllib.request,urllib.error
  with tempfile.TemporaryDirectory() as td,patch.object(l.backup_storage,'folder',return_value=Path(td)/'Backups'),patch.object(server.legal_state,'is_accepted',return_value=False):
   http=server.HTTPServer(('127.0.0.1',0),server.Handler);thread=threading.Thread(target=http.serve_forever,daemon=True);thread.start()
   base='http://127.0.0.1:'+str(http.server_port)+'/'+server.token+'/'
   try:
    req=urllib.request.Request(base+'language',data=b'{"language":"fr"}')
    with urllib.request.urlopen(req) as response:self.assertEqual(json.load(response),{'language':'fr'})
    req=urllib.request.Request(base+'language',data=b'{"language":"en"}',headers={'Origin':'http://untrusted.invalid'})
    with self.assertRaises(urllib.error.HTTPError) as e:urllib.request.urlopen(req)
    self.assertEqual(e.exception.code,403);self.assertEqual(l.language(),'fr')
    req=urllib.request.Request(base+'language',data=b'{"language":"unsupported"}')
    with self.assertRaises(urllib.error.HTTPError):urllib.request.urlopen(req)
    self.assertEqual(l.language(),'fr')
   finally:http.shutdown();http.server_close();thread.join()
 def test_broken_preference_uses_system_default(self):
  with tempfile.TemporaryDirectory() as td,patch.object(l.backup_storage,'folder',return_value=Path(td)/'Backups'),patch.object(l.locale,'getlocale',return_value=('fr_FR','UTF-8')):
   l.preference_file().write_text('broken');self.assertEqual(l.language(),'fr')
 def test_startup_log_records_actual_exception(self):
  with tempfile.TemporaryDirectory() as td,patch.object(wr.backup_storage,'folder',return_value=Path(td)/'Backups'):
   try:raise RuntimeError('synthetic loader failure')
   except RuntimeError as e:p=wr.startup_report(e)
   text=p.read_text();self.assertIn('RuntimeError',text);self.assertIn('synthetic loader failure',text);self.assertNotIn('worker_key',text)
 def test_runtime_unblock_is_scoped_to_dll_files(self):
  # ADS emulation on the test filesystem. The Windows CI also exercises real CLR loading.
  with tempfile.TemporaryDirectory() as td,patch.object(wr.sys,'platform','win32'):
   root=Path(td);dll=root/'Python.Runtime.dll';dll.write_bytes(b'synthetic');ads=Path(str(dll)+':Zone.Identifier');ads.write_text('ZoneId=3');other=root/'notes.txt:Zone.Identifier';other.write_text('keep')
   self.assertEqual(wr.unblock_bundled_assemblies(root),['Python.Runtime.dll']);self.assertFalse(ads.exists());self.assertTrue(other.exists());self.assertEqual(dll.read_bytes(),b'synthetic')
if __name__=='__main__':unittest.main()
