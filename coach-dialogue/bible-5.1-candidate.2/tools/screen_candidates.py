#!/usr/bin/env python3
"""Offline editorial screening only: not a chess proof, compiler or approval tool."""
import argparse, json, pathlib, re, unicodedata, html, sys
ROOT=pathlib.Path(__file__).resolve().parent.parent
SCHEMA=json.loads((ROOT/'contract/EDITORIAL-EXCHANGE.schema.json').read_text())
SLOTS=json.loads((ROOT/'contract/slots.json').read_text())['slots']
TOKEN=re.compile(r'\{([a-z][a-z0-9_]*)\}')
NOTATION=re.compile(r'(?<!\w)(?:[O0o](?:[- ]?[O0o]){1,2}|[KQRBNP♔♕♖♗♘♙♚♛♜♝♞♟]?(?:[a-hA-H][1-8]|[a-hA-H1-8])?[-x:×]?[a-hA-H][1-8](?:=?[QRBNqrbn])?[+#]{0,2})(?!\w)')
def normalize(s):
    return re.sub(r'[\u2010-\u2015\u2212]','-', ''.join(c for c in unicodedata.normalize('NFKC',html.unescape(s)) if unicodedata.category(c)!='Cf'))
def notation(s): return bool(NOTATION.search(normalize(s)))
def screen(bank, sample_inputs=None):
    errors=[]; warnings=[]; seen=set(); phrases=set(); props=SCHEMA['properties']['candidates']['items']['properties']
    if not isinstance(bank,dict) or set(bank)!={'contract','source_commit','candidates'}: return ['Invalid top-level fields'],[]
    if bank['contract']!='bible51-editorial-contract/0.1' or bank['source_commit']!=SCHEMA['properties']['source_commit']['const']: errors.append('Wrong contract or source commit')
    if not isinstance(bank['candidates'],list): return errors+['Candidates must be a list'],warnings
    for i,row in enumerate(bank['candidates']):
        if not isinstance(row,dict) or set(row)!=set(props): errors.append(f'Row {i}: invalid fields');continue
        ident=row['candidate_id']; label=str(ident)
        if not isinstance(ident,str) or not re.fullmatch(props['candidate_id']['pattern'],ident): errors.append(f'{label}: malformed ID');continue
        if ident in seen: errors.append(f'{label}: duplicate ID')
        seen.add(ident)
        if row['approved'] is not False: errors.append(f'{label}: approval forbidden')
        if not isinstance(row['scenario'],str) or not re.fullmatch(props['scenario']['pattern'],row['scenario']): errors.append(f'{label}: malformed scenario')
        for key in ('voice','slot','surface','scope','status'):
            if row[key] not in props[key]['enum']: errors.append(f'{label}: invalid {key}')
        for key in ('source_ids','required_slots','claims','positive_fixtures','negative_fixtures'):
            v=row[key]
            if not isinstance(v,list) or not all(isinstance(x,str) and x.strip() for x in v) or len(set(v))!=len(v) or (key in ('claims','positive_fixtures','negative_fixtures') and not v): errors.append(f'{label}: invalid {key}')
        if not isinstance(row['template'],str) or not row['template'].strip() or not isinstance(row['required_slots'],list) or not all(isinstance(x,str) for x in row['required_slots']): errors.append(f'{label}: invalid template/slots');continue
        if not isinstance(row['notes'],str): errors.append(f'{label}: notes must be text')
        template=row['template']; tokens=set(TOKEN.findall(template)); residual=TOKEN.sub('',template)
        if tokens!=set(row['required_slots']) or not tokens<=set(SLOTS) or '{' in residual or '}' in residual: errors.append(f'{label}: undeclared, missing or malformed token')
        if notation(residual): errors.append(f'{label}: notation in prose')
        phrase=tuple(str(row[k]) for k in ('scenario','voice','slot','surface'))+(' '.join(normalize(template).casefold().split()),)
        if phrase in phrases: errors.append(f'{label}: duplicate wording in pool')
        phrases.add(phrase)
        if sample_inputs:
            for inp in sample_inputs:
                if not tokens<=inp.keys(): continue
                rendered=TOKEN.sub(lambda m:inp[m.group(1)],template)
                if notation(rendered): errors.append(f'{label}: notation in synthetic rendering')
        if row['status']!='compatible': warnings.append(f'{label}: {row["status"]}; cannot activate')
    return errors,warnings
def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('bank',type=pathlib.Path);p.add_argument('--inputs',type=pathlib.Path);a=p.parse_args()
    bank=json.loads(a.bank.read_text(encoding='utf-8'));inputs=json.loads(a.inputs.read_text(encoding='utf-8'))['inputs'] if a.inputs else None
    errors,warnings=screen(bank,inputs)
    print(json.dumps({'errors':errors,'pending_warnings':warnings,'result':'FAIL' if errors else 'SCREEN PASSED — NOT APPROVED OR CHESS-VERIFIED'},indent=2))
    sys.exit(bool(errors))
if __name__=='__main__':main()
