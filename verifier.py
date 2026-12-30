"""Contrôle data.json avant chaque envoi : python3 verifier.py"""
import json, re, datetime as t

F = {'Documentaire', 'Podcast et radio', 'Télé et émissions', 'Vidéo web', 'Clip et immersif', 'Presse écrite'}
J = {'Journaliste', 'Production', 'Documentaire', 'Post-production'}
d = json.load(open('data.json', encoding='utf-8'))
err = []

def jour(s):
    try:
        return bool(re.fullmatch(r'\d{4}-\d\d-\d\d', s)) and bool(t.date.fromisoformat(s))
    except (ValueError, TypeError):
        return False

if not jour(d.get('maj')):
    err.append('maj : date invalide')
ids = [x['id'] for x in d['bourses'] + d['emplois']]
err += [f'{i} : id en double' for i in {i for i in ids if ids.count(i) > 1}]
for nom, formats, zones in (('bourses', F, {'France', 'Régions', 'Belgique', 'International'}),
                            ('emplois', J, {'Bruxelles', 'Paris', 'Marseille', 'Rennes'})):
    for x in d[nom]:
        i = x['id']
        if not x.get('n'):
            err.append(f'{i} : nom vide')
        if not all(jour(s) for s in x.get('d', [])) or not all(jour(x[k]) for k in ('v', 's') if x.get(k)):
            err.append(f'{i} : date invalide')
        if x.get('h'):
            continue
        if not x.get('f') or not set(x['f']) <= formats:
            err.append(f'{i} : format inconnu')
        if x.get('z') not in zones:
            err.append(f'{i} : zone inconnue')
        if not str(x.get('u', '')).startswith('https://'):
            err.append(f'{i} : lien manquant')
        if nom == 'emplois' and re.search(r'\bstag|alternan|apprenti|service civique', x['n'] + x.get('ct', ''), re.I):
            err.append(f'{i} : stage ou alternance')
print('\n'.join(err) or f"OK : {len(d['bourses'])} bourses, {len(d['emplois'])} emplois, mise à jour du {d['maj']}")
raise SystemExit(bool(err))
