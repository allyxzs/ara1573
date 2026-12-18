// pagina.ts — trilingual page (EN default, PT, ES).
export const PAGE = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1573 — Quilombola Rights Notebook</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:radial-gradient(900px 500px at 10% -10%,#a3e63533,transparent),radial-gradient(800px 500px at 110% 110%,#fbbf242e,transparent),#0a0f16;color:#f4f7fb}
.wrap{max-width:1180px;margin:auto;padding:22px}header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
.pill{display:inline-flex;flex-wrap:wrap;gap:6px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:999px;padding:6px;backdrop-filter:blur(12px)}
.pill button{border:0;border-radius:999px;padding:8px 16px;background:transparent;color:#e8eef7;font-weight:700;cursor:pointer}
.pill button.on{background:linear-gradient(90deg,#a3e635,#fbbf24);color:#0b1220}
h1{font-size:clamp(30px,5vw,52px);margin:18px 0 4px}.sub{color:#b9c6d8;max-width:760px;line-height:1.55}
.grid{display:grid;grid-template-columns:1.2fr 1fr;gap:18px;margin-top:22px}@media(max-width:860px){.grid{grid-template-columns:1fr}}h1{letter-spacing:-.02em}
.card{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:26px;padding:22px;backdrop-filter:blur(14px)}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:14px}
.kpi{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:20px;padding:16px}
.kpi b{font-size:30px;display:block;color:#a3e635}.kpi span{color:#aebdd2;font-size:12px;text-transform:uppercase;letter-spacing:.08em}
.row{display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;padding:12px 15px;border-radius:15px;background:rgba(255,255,255,.06);margin-top:9px;cursor:pointer;border:1px solid transparent}
.row.sel{border-color:#a3e635}.bar{height:10px;border-radius:99px;background:rgba(255,255,255,.14);margin-top:8px;overflow:hidden;width:100%}
.bar i{display:block;height:100%;background:linear-gradient(90deg,#a3e635,#fbbf24)}
textarea{width:100%;min-height:120px;border-radius:16px;border:1px solid rgba(255,255,255,.2);background:#0b1220;color:#f4f7fb;padding:14px;font-family:monospace}
.btn{border:0;border-radius:999px;padding:12px 22px;font-weight:800;background:linear-gradient(90deg,#a3e635,#fbbf24);color:#0b1220;cursor:pointer;margin-top:12px}
.note{color:#9fb0c7;font-size:14px;line-height:1.55;margin-top:16px}
</style></head><body><div class="wrap">
<header><div class="pill"><strong style="padding:8px 10px">ARA 1573</strong></div>
<nav class="pill"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p>
<div class="grid">
<section class="card"><h2 data-i18n="hero"></h2><svg viewBox="0 0 640 420" style="width:100%;height:auto" role="img"><g fill="none" stroke-width="14"><circle cx="320" cy="210" r="165" stroke="#a3e635" opacity=".35"/><circle cx="320" cy="210" r="122" stroke="#fbbf24" opacity=".55"/><circle cx="320" cy="210" r="80" stroke="#a3e635" opacity=".8"/></g><circle cx="320" cy="210" r="34" fill="#fbbf24"/><g fill="#fff"><circle cx="320" cy="45" r="10"/><circle cx="485" cy="210" r="10"/><circle cx="320" cy="375" r="10"/><circle cx="155" cy="210" r="10"/></g></svg>
<p class="note"><span data-i18n="selected"></span>: <strong id="selname">–</strong></p>
<p class="note" data-i18n="herohint"></p></section>
<section class="card"><h2 data-i18n="indicators"></h2><div class="kpis">
<div class="kpi"><span data-i18n="total"></span><b id="k-total">–</b></div>
<div class="kpi"><span data-i18n="readiness"></span><b id="k-ready">–</b></div>
<div class="kpi"><span data-i18n="urgent"></span><b id="k-urgent">–</b></div>
<div class="kpi"><span data-i18n="avglevel"></span><b id="k-avg">–</b></div></div>
<h2 data-i18n="items"></h2><div id="rows"></div>
<h2 data-i18n="nextsteps"></h2><ul id="steps"></ul></section>
</div>
<section class="card" style="margin-top:18px"><h2 data-i18n="try"></h2><p class="note" data-i18n="tryhint"></p>
<textarea id="input"></textarea><br><button class="btn" id="run" data-i18n="run"></button><p id="msg" class="note"></p></section>
<p class="note" data-i18n="limits"></p></div>
<script>
const I18N={"en": {"title": "Quilombola Rights Notebook", "subtitle": "A community-territory notebook for quilombola rights records, documents and recognition steps — private and offline.", "hero": "Community territory map", "herohint": "Click a record to highlight it here.", "indicators": "Indicators", "total": "Records", "readiness": "Readiness %", "urgent": "Urgent open", "avglevel": "Avg level", "items": "Records by priority", "nextsteps": "Next steps checklist", "try": "Use your records", "tryhint": "Paste JSON like the example ({\"items\":[...]}) and analyze locally.", "run": "Analyze", "limits": "Honest legal limits: this is a local organizer and plain-language guide based only on data you provide. It is NOT legal advice and does not replace a lawyer, the public defender's office (Defensoria Pública), or official bodies. Laws, deadlines and procedures vary by place and change over time — always confirm with official sources and qualified professionals before acting.", "ok": "Updated.", "err": "Invalid JSON or records.", "level": "level", "evidence": "evidence/docs", "selected": "Selected", "kind_title": "Land title", "kind_recognition": "Recognition", "kind_culture": "Culture", "kind_infrastructure": "Infrastructure", "kind_memory": "Memory", "status_recognized": "Recognized", "status_in_process": "In process", "status_pending": "Pending", "action_escalate": "Escalate urgently", "action_collect_evidence": "Collect evidence/documents", "action_follow_up": "Follow up on progress", "action_start": "Start this step", "action_keep_record": "Keep the record filed"}, "pt": {"title": "Caderno de Direitos Quilombolas", "subtitle": "Caderno do território comunitário para registros, documentos e etapas de reconhecimento quilombola — privado e offline.", "hero": "Mapa do território comunitário", "herohint": "Clique num registro para destacá-lo aqui.", "indicators": "Indicadores", "total": "Registros", "readiness": "Prontidão %", "urgent": "Urgentes abertos", "avglevel": "Nível médio", "items": "Registros por prioridade", "nextsteps": "Lista de próximos passos", "try": "Use seus registros", "tryhint": "Cole JSON como o exemplo ({\"items\":[...]}) e analise localmente.", "run": "Analisar", "limits": "Limites jurídicos honestos: este é um organizador local e guia em linguagem simples, baseado apenas nos dados que você fornece. NÃO é aconselhamento jurídico e não substitui advogado, Defensoria Pública nem órgãos oficiais. Leis, prazos e procedimentos variam por lugar e mudam com o tempo — confirme sempre em fontes oficiais e com profissionais qualificados antes de agir.", "ok": "Atualizado.", "err": "JSON ou registros inválidos.", "level": "nível", "evidence": "evidências/docs", "selected": "Selecionado", "kind_title": "Título da terra", "kind_recognition": "Reconhecimento", "kind_culture": "Cultura", "kind_infrastructure": "Infraestrutura", "kind_memory": "Memória", "status_recognized": "Reconhecido", "status_in_process": "Em processo", "status_pending": "Pendente", "action_escalate": "Escalar com urgência", "action_collect_evidence": "Coletar evidências/documentos", "action_follow_up": "Acompanhar o andamento", "action_start": "Iniciar esta etapa", "action_keep_record": "Manter o registro arquivado"}, "es": {"title": "Cuaderno de Derechos Quilombolas", "subtitle": "Cuaderno del territorio comunitario para registros, documentos y etapas de reconocimiento quilombola — privado y sin conexión.", "hero": "Mapa del territorio comunitario", "herohint": "Haz clic en un registro para resaltarlo aquí.", "indicators": "Indicadores", "total": "Registros", "readiness": "Preparación %", "urgent": "Urgentes abiertos", "avglevel": "Nivel medio", "items": "Registros por prioridad", "nextsteps": "Lista de próximos pasos", "try": "Usa tus registros", "tryhint": "Pega JSON como el ejemplo ({\"items\":[...]}) y analiza localmente.", "run": "Analizar", "limits": "Límites jurídicos honestos: este es un organizador local y guía en lenguaje sencillo, basado solo en los datos que aportas. NO es asesoramiento jurídico y no sustituye a un abogado, la defensoría pública ni organismos oficiales. Las leyes, plazos y procedimientos varían según el lugar y cambian con el tiempo: confirma siempre en fuentes oficiales y con profesionales cualificados antes de actuar.", "ok": "Actualizado.", "err": "JSON o registros no válidos.", "level": "nivel", "evidence": "evidencias/docs", "selected": "Seleccionado", "kind_title": "Título de la tierra", "kind_recognition": "Reconocimiento", "kind_culture": "Cultura", "kind_infrastructure": "Infraestructura", "kind_memory": "Memoria", "status_recognized": "Reconocido", "status_in_process": "En proceso", "status_pending": "Pendiente", "action_escalate": "Escalar con urgencia", "action_collect_evidence": "Reunir evidencias/documentos", "action_follow_up": "Hacer seguimiento", "action_start": "Iniciar esta etapa", "action_keep_record": "Mantener el registro archivado"}};
let lang=localStorage.getItem("ara1573-lang")||"en"; if(!I18N[lang])lang="en";
let data=null,sel=0;
function apply(){document.documentElement.lang=lang==="pt"?"pt-BR":lang;
 document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=I18N[lang][e.dataset.i18n]);
 document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("on",b.dataset.lang===lang));
 if(data)render();}
function render(){const d=data,t=I18N[lang];
 document.getElementById("k-total").textContent=d.count;
 document.getElementById("k-ready").textContent=d.readiness_pct+"%";
 document.getElementById("k-urgent").textContent=d.urgent_count;
 document.getElementById("k-avg").textContent=d.avg_level;
 document.getElementById("selname").textContent=d.items[sel]?d.items[sel].name:"–";
 document.getElementById("rows").innerHTML=d.items.map((p,i)=>'<div class="row'+(i===sel?" sel":"")+'" data-i="'+i+'"><strong>'+p.name+'</strong><span>'+t["kind_"+p.kind]+' · '+t.level+' '+p.level+'/5 · '+t["status_"+p.status]+' · '+p.evidence+' '+t.evidence+'</span><div class="bar"><i style="width:'+(p.level*20)+'%"></i></div></div>').join("");
 document.getElementById("steps").innerHTML=d.next_steps.map(s=>"<li><strong>"+s.name+"</strong> — "+t["action_"+s.action]+"</li>").join("");
 document.querySelectorAll("[data-i]").forEach(e=>e.onclick=()=>{sel=+e.dataset.i;render();});}
document.querySelectorAll("[data-lang]").forEach(b=>b.onclick=()=>{lang=b.dataset.lang;localStorage.setItem("ara1573-lang",lang);apply();});
document.getElementById("run").onclick=async()=>{try{const r=await fetch("/api/notebook",{method:"POST",headers:{"Content-Type":"application/json"},body:document.getElementById("input").value});
 if(!r.ok)throw 0; data=await r.json(); sel=0; render(); document.getElementById("msg").textContent=I18N[lang].ok;}
 catch(e){document.getElementById("msg").textContent=I18N[lang].err;}};
fetch("/api/demo").then(r=>r.json()).then(d=>{data=d;apply();});
document.getElementById("input").value=JSON.stringify({"items": [{"name": "Collective title application", "kind": "title", "level": 5, "status": "in_process", "evidence": 6}, {"name": "Community self-recognition record", "kind": "recognition", "level": 4, "status": "recognized", "evidence": 3}]},null,2);
apply();
</script></body></html>
`;
