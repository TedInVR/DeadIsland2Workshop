"""Synthetic saves only: create/duplicate into each mode's Unclaimed Property."""
import json
import unittest
from save_core import Save, FormatError, CATALOG, fs, put
from test_ammo_refill import property_bytes as p

HEADER=bytes.fromhex('3dca12000a000a0001d90e51050000005a73746400')

def weapon(number):
    path=next(w['path'] for w in CATALOG['weapons'] if 'MeleeWeaponArchetype' in w['path'])
    generation=p('Seed','IntProperty',put(123))+p('RequiredLevel','IntProperty',put(30))+p('RequiredRarity','StrProperty',fs('EItemRarity::Legendary'))+fs('None')
    entries=fs('NumUpgrades')+put(14)+put(4)+put(0)
    runtime=p('State','StructProperty',put(0)+put(1)+entries,'InventoryPersistentStateEntry')
    return b''.join([p('EntryID','StructProperty',number.to_bytes(16,'little'),'Guid'),p('Archetype','ObjectProperty',fs(path)+put(0)),p('ProceduralGenerationContext','StructProperty',generation,'WeaponGeneration'),p('UniqueId','StructProperty',(number+1000).to_bytes(16,'little'),'Guid'),p('RuntimeState','StructProperty',runtime,'Runtime'),fs('None')])

def fixture(count=1):
    body=b''
    for i,kind in enumerate(('Stash','StashNewGamePlus','LostAndFound','LostAndFoundNewGamePlus')):
        records=[weapon(i*100+n+1) for n in range(count)]
        inner=p('InstancedItems','StructProperty',b''.join(records),'InventoryItemInstanced')
        body+=fs(kind)+p('InstancedItems','ArrayProperty',put(count)+inner,'StructProperty')
    return HEADER+put(1)+fs('Account')+put(len(body))+body

class UnclaimedCreationTests(unittest.TestCase):
    def test_both_modes_create_and_duplicate_preserving_other_records(self):
        s=Save(fixture())
        self.assertEqual(s.rebuild({}),s.original)
        for kind in ('LostAndFound','LostAndFoundNewGamePlus'):
            with self.subTest(kind=kind):
                ar=next(a for a in s.arrays if a['kind']==kind)
                d=next(d for d in s.info()['destinations'] if d['key']==ar['key'])
                self.assertIsNone(d['capacity']);self.assertIsNone(d['free'])
                requests=[dict(destination=d['key'],path=s.weapons[0].path,level=12,rarity='Rare',perks=[]),dict(destination=d['key'],clone_source=0)]
                out=Save(s.rebuild({},requests))
                for before,after in zip(s.arrays,out.arrays):
                    self.assertEqual(len(after['weapons']),len(before['weapons'])+(2 if before['key']==d['key'] else 0))
                    for a,b in zip(before['weapons'],after['weapons']):self.assertEqual(a.b[a.start:a.end],b.b[b.start:b.end])
                created=out.arrays[d['key']]['weapons'][-2:]
                self.assertEqual(created[0].level,12);self.assertEqual(created[0].rarity,'Rare')
                self.assertEqual(created[1].runtime.p.raw(),s.weapons[0].runtime.p.raw())
                self.assertEqual(len({w.id for w in out.weapons}),len(out.weapons))
                self.assertEqual(out.rebuild({}),out.original)

    def test_existing_more_than_64_is_not_treated_as_a_locker(self):
        s=Save(fixture(65))
        for kind in ('Stash','StashNewGamePlus','LostAndFound','LostAndFoundNewGamePlus'):
            ar=next(a for a in s.arrays if a['kind']==kind)
            request=dict(destination=ar['key'],clone_source=0)
            if kind.startswith('LostAndFound'):
                out=Save(s.rebuild({},[request]));self.assertEqual(len(out.arrays[ar['key']]['weapons']),66)
            else:
                with self.assertRaisesRegex(FormatError,'No free weapon slots'):s.rebuild({},[request])

    def test_empty_destinations_and_per_export_limit(self):
        s=Save(fixture(0))
        self.assertEqual(len(s.info()['destinations']),4)
        self.assertEqual(len(s.info()['containers']),4)
        with self.assertRaisesRegex(FormatError,'Invalid new-weapon list'):s.rebuild({},[{}]*257)

if __name__=='__main__':
    import sys
    if '--info' in sys.argv:print(json.dumps(Save(fixture()).info()))
    else:unittest.main()
