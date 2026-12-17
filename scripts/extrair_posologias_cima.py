#!/usr/bin/env python3
"""Extrai a secção 4.2 original da FT CIMA para todos os medicamentos do catálogo."""
import argparse, concurrent.futures, gzip, json, time
from datetime import datetime, timezone
from pathlib import Path
import requests
BASE="https://cima.aemps.es/cima/rest"

def get(session,url,params,retries):
    for attempt in range(retries+1):
        try:
            r=session.get(url,params=params,timeout=(15,60))
            if r.status_code==404: return None
            r.raise_for_status()
            return r.json()
        except (requests.RequestException,ValueError):
            if attempt==retries: raise
            time.sleep(min(2**attempt,20))

def section(payload):
    if isinstance(payload,dict):
        items=payload.get("resultados") or payload.get("secciones") or ([payload] if "seccion" in payload else [])
    elif isinstance(payload,list): items=payload
    else: items=[]
    return next((x for x in items if str(x.get("seccion","")).strip()=="4.2"),None)

def one(nr,listing,retries):
    s=requests.Session()
    s.headers.update({"User-Agent":"prontuario-terapeutico-cima/1.0","Accept":"application/json"})
    detail=get(s,BASE+"/medicamento",{"nregistro":nr},retries)
    detail=detail if isinstance(detail,dict) else listing
    docs=detail.get("docs") or listing.get("docs") or []
    fts=[d for d in docs if int(d.get("tipo") or 0)==1]
    row={"nregistro":nr,"nome":detail.get("nombre") or listing.get("nombre"),
      "principios_activos":detail.get("principiosActivos") or [],
      "principios_activos_texto":detail.get("pactivos"),"dose":detail.get("dosis"),
      "forma_farmaceutica":detail.get("formaFarmaceutica") or {},
      "vias_administracao":detail.get("viasAdministracion") or [],
      "atc":detail.get("atcs") or [],"estado_autorizacao":detail.get("estado") or listing.get("estado"),
      "comercializado":detail.get("comerc",listing.get("comerc")),
      "apresentacoes":detail.get("presentaciones") or [],
      "ficha_tecnica":None,"posologia_cima":None,"estado_extracao":None,
      "data_extracao_utc":datetime.now(timezone.utc).isoformat()}
    if not fts:
        row["estado_extracao"]="sem_ficha_tecnica_associada"; return row
    doc=sorted(fts,key=lambda d:str(d.get("fecha") or ""),reverse=True)[0]
    row["ficha_tecnica"]={"url":doc.get("urlHtml") or doc.get("url"),"data_documento":doc.get("fecha")}
    try:
        p=get(s,BASE+"/docSegmentado/contenido/1",{"nregistro":nr,"seccion":"4.2"},retries)
        sec=section(p)
        if sec and sec.get("contenido"):
            row["posologia_cima"]={"numero_secao":sec.get("seccion"),"titulo":sec.get("titulo"),
              "conteudo_html_original":sec.get("contenido"),
              "fonte":f"https://cima.aemps.es/cima/dochtml/ft/{nr}/4.2/FichaTecnica.html",
              "data_documento":doc.get("fecha")}
            row["estado_extracao"]="secao_4_2_extraida"
        else: row["estado_extracao"]="ft_sem_secao_4_2_segmentada"
    except Exception as e:
        row["estado_extracao"]="erro_ao_obter_secao_4_2"; row["erro_extracao"]=str(e)[:400]
    return row

def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--catalogo",default="resultados/catalogo-cima/medicamentos.json.gz")
    ap.add_argument("--saida",default="resultados/base-posologias-cima.jsonl.gz")
    ap.add_argument("--workers",type=int,default=5); ap.add_argument("--retries",type=int,default=3)
    ap.add_argument("--limite",type=int,default=0); a=ap.parse_args()
    with gzip.open(a.catalogo,"rt",encoding="utf-8") as f: cat=json.load(f)
    meds=cat.get("resultados") or []
    if a.limite: meds=meds[:a.limite]
    out=Path(a.saida); checkpoint=Path(str(out)+".checkpoint.jsonl")
    done=set()
    if checkpoint.exists():
        for line in checkpoint.read_text(encoding="utf-8").splitlines():
            try: done.add(str(json.loads(line)["nregistro"]))
            except (ValueError,KeyError): pass
    todo=[(str(m["nregistro"]),m) for m in meds if m.get("nregistro") and str(m["nregistro"]) not in done]
    print(f"{len(meds)} medicamentos; {len(done)} processados; {len(todo)} pendentes",flush=True)
    with checkpoint.open("a",encoding="utf-8") as f:
        with concurrent.futures.ThreadPoolExecutor(max_workers=a.workers) as pool:
            jobs={pool.submit(one,nr,m,a.retries):nr for nr,m in todo}
            for i,future in enumerate(concurrent.futures.as_completed(jobs),1):
                nr=jobs[future]
                try: row=future.result()
                except Exception as e: row={"nregistro":nr,"estado_extracao":"erro_ao_obter_detalhe","erro_extracao":str(e)[:400]}
                f.write(json.dumps(row,ensure_ascii=False,separators=(",",":"))+"\n"); f.flush()
                if i%100==0 or i==len(todo): print(f"Progresso {len(done)+i}/{len(meds)}",flush=True)
    tmp=Path(str(out)+".tmp")
    with checkpoint.open(encoding="utf-8") as src,gzip.open(tmp,"wt",encoding="utf-8") as dst:
        for line in src: dst.write(line)
    tmp.replace(out)
    counts={}; total=0
    for line in checkpoint.read_text(encoding="utf-8").splitlines():
        try: state=json.loads(line).get("estado_extracao","desconhecido")
        except ValueError: state="linha_invalida"
        counts[state]=counts.get(state,0)+1; total+=1
    summary={"total_processado":total,"catalogo_total":len(cat.get("resultados") or []),
      "estados":counts,"data_hora_utc":datetime.now(timezone.utc).isoformat(),
      "nota":"Conteúdo original da secção 4.2 da FT CIMA; sem reescrita automática."}
    Path(str(out)+".resumo.json").write_text(json.dumps(summary,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    print(json.dumps(summary,ensure_ascii=False,indent=2))
if __name__=="__main__": main()
