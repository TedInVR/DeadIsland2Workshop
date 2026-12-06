"""Display language only. Never translates serialized save data or credentials."""
import json,os,locale,re,uuid
from pathlib import Path
import backup_storage
ROOT=Path(__file__).resolve().parent

def preference_file():return backup_storage.folder().parent/'language.json'
def language():
    try:
        v=json.loads(preference_file().read_text(encoding='utf-8')).get('language')
        if v in ('en','fr'):return v
    except (OSError,ValueError,AttributeError):pass
    try:return 'fr' if (locale.getlocale()[0] or '').lower().startswith('fr') else 'en'
    except (ValueError,TypeError):return 'en'
def save_language(value):
    if value not in ('en','fr'):raise ValueError('Unsupported language')
    p=preference_file();p.parent.mkdir(parents=True,exist_ok=True);tmp=p.with_name(p.name+'.'+uuid.uuid4().hex+'.tmp')
    try:
        tmp.write_text(json.dumps({'language':value})+'\n',encoding='utf-8');os.replace(tmp,p)
    finally:tmp.unlink(missing_ok=True)
    return {'language':value}
def text(value):
    if language()!='fr':return value
    return json.loads((ROOT/'fr.json').read_text(encoding='utf-8')).get(value,value)
