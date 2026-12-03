import type { Metadata } from 'next'
import { cookies, headers } from 'next/headers'
import { SampleReportHeader } from '@/components/zerodrift-ma/sample-report-header'
import { ReportLanguageSync } from '@/components/zerodrift-ma/report-language-sync'
import { DEFAULT_LANG, LANG_COOKIE, type Lang } from '@/lib/i18n'

export const metadata: Metadata = {
  title: { absolute: 'Sample pre-close report — ZeroDrift M&A' },
  description:
    'Real, unaltered output from a ZeroDrift M&A pre-close analysis run against a public GitHub repository.',
  robots: { index: true, follow: true },
}

// The report's own document CSS, scoped under `.zd-report` so it reproduces the
// client deliverable's styling exactly (system font stacks only — this file gets
// emailed into corporate networks and printed to PDF, so nothing may depend on an
// external resource) without leaking into — or inheriting from — the site.
const REPORT_CSS = `
.zd-report {
  --papel:#F7F6F1; --tinta:#16181D; --txt2:#3A3F48; --tenue:#6B7280;
  --linea:#DDD9CF; --linea2:#EAE7DF; --card:#FCFBF8;
  --azul:#1F3D5C; --azulbg:#EEF2F7;
  --coral:#8F1D1D; --ambar:#8A5410; --verde:#3F5F3A;
  --serif:'Iowan Old Style','Palatino Linotype',Palatino,Georgia,'Times New Roman',serif;
  --sans:-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif;
  --mono:ui-monospace,'SF Mono',Menlo,Consolas,monospace;
  margin:0; background:var(--papel); color:var(--tinta);
  font:15.5px/1.65 var(--sans); -webkit-font-smoothing:antialiased;
}
.zd-report * { box-sizing:border-box; }
.zd-report .wrap { max-width:900px; margin:0 auto; padding:32px 26px 84px; }

.zd-report .banda { border-bottom:1px solid var(--linea); padding-bottom:22px; margin-bottom:30px; }
.zd-report .banda .et {
  display:block; font-family:var(--mono); font-size:10.5px; font-weight:600;
  letter-spacing:.14em; color:var(--tenue); margin-bottom:9px;
}
.zd-report .banda p { margin:0; color:var(--txt2); font-size:14.5px; max-width:70ch; }
.zd-report .anon-nota { margin-top:14px; padding-top:13px;
  border-top:1px solid var(--linea2); font-size:14px; }

.zd-report h1 { font-family:var(--serif); font-weight:400; font-size:40px; line-height:1.14;
  letter-spacing:-.012em; margin:6px 0 8px; }
.zd-report .sub { color:var(--tenue); font-size:15px; margin:0 0 4px; }

.zd-report .ficha { display:grid; grid-template-columns:1fr;
  border:1px solid var(--linea); margin:26px 0 6px; background:var(--card); }
.zd-report .ficha div { padding:11px 14px; border-right:1px solid var(--linea2);
  border-bottom:1px solid var(--linea2); }
@media (min-width:560px) { .zd-report .ficha { grid-template-columns:repeat(2,1fr); } }
@media (min-width:760px) { .zd-report .ficha { grid-template-columns:repeat(3,1fr); } }
.zd-report .ficha dt { font-family:var(--mono); font-size:9.5px; letter-spacing:.13em;
  text-transform:uppercase; color:var(--tenue); margin-bottom:4px; }
.zd-report .ficha dd { margin:0; font-size:14.5px; font-weight:500; }

.zd-report h2 { font-family:var(--serif); font-weight:400; font-size:25px; letter-spacing:-.008em;
  text-transform:none; color:var(--tinta); margin:52px 0 14px;
  padding-top:20px; border-top:1px solid var(--linea); }
.zd-report h3 { font-family:var(--serif); font-weight:400; font-size:21px; margin:34px 0 10px;
  letter-spacing:-.005em; display:flex; align-items:baseline; gap:11px; flex-wrap:wrap; }
.zd-report .num { flex:none; font-family:var(--mono); font-size:11px; font-weight:600;
  letter-spacing:.1em; color:var(--tenue); }
.zd-report .num::before { content:"0"; }

.zd-report .resumen ul { margin:0 0 20px; padding-left:20px; }
.zd-report .resumen li { margin-bottom:10px; color:var(--txt2); }
.zd-report .resumen b { color:var(--tinta); font-weight:600; }
.zd-report .resumen > ul {
  background:var(--azulbg); border-left:3px solid var(--azul);
  margin:0 0 22px; padding:20px 22px 20px 40px;
}
.zd-report .implica { border-left:3px solid var(--linea); padding:2px 0 2px 18px; margin-top:20px; }
.zd-report .implica .et { font-family:var(--mono); font-size:10px; font-weight:600;
  letter-spacing:.12em; text-transform:uppercase; color:var(--tenue); }
.zd-report .implica p { margin:7px 0 0; color:var(--txt2); font-size:14.5px; }

.zd-report table { width:100%; border-collapse:collapse; margin:14px 0 6px; font-size:14px; }
.zd-report th { text-align:left; padding:9px 11px; border-bottom:1px solid var(--tinta);
  font-family:var(--mono); font-size:9.5px; font-weight:600; letter-spacing:.11em;
  text-transform:uppercase; color:var(--tenue); white-space:nowrap; }
.zd-report td { padding:9px 11px; border-bottom:1px solid var(--linea2); color:var(--txt2); }
.zd-report td.n, .zd-report th.n { text-align:right; font-variant-numeric:tabular-nums;
  font-family:var(--mono); }
.zd-report tr.inact td { color:var(--tinta); }
.zd-report code { font-family:var(--mono); font-size:.88em; background:var(--linea2);
  padding:1px 5px; border-radius:3px; }
.zd-report .pill { display:inline-block; padding:2px 9px; border-radius:3px;
  font-family:var(--mono); font-size:10px; font-weight:600;
  letter-spacing:.06em; text-transform:uppercase; white-space:nowrap; }
.zd-report .pill.malo { background:#F6E4E2; color:var(--coral); }
.zd-report .pill.bien { background:#E5EDE3; color:var(--verde); }
.zd-report .nota { color:var(--tenue); font-size:13.5px; }
.zd-report h4.grupo-mod { font-family:var(--mono); font-size:10px; font-weight:600;
  letter-spacing:.13em; text-transform:uppercase; color:var(--tenue);
  margin:28px 0 0; }

.zd-report .contexto { background:var(--card); border:1px solid var(--linea);
  border-left:3px solid var(--ambar); padding:17px 21px; margin-top:18px; }
.zd-report .contexto p { color:var(--txt2); font-size:14.5px; }
.zd-report .contexto p:first-child { margin-top:0; }
.zd-report .contexto p:last-child { margin-bottom:0; }
.zd-report .contexto b { color:var(--tinta); }
.zd-report .moneda { margin-top:14px; font-style:italic; }

.zd-report pre.cmd { background:var(--card); border:1px solid var(--linea);
  padding:13px 15px; overflow-x:auto; font-size:12.5px; color:var(--txt2);
  font-family:var(--mono); line-height:1.7; }

.zd-report .limites { background:var(--card); border:1px solid var(--linea);
  border-left:3px solid var(--ambar); padding:17px 21px; margin-top:18px; }
.zd-report .limites .et { font-family:var(--mono); font-size:10px; font-weight:600;
  letter-spacing:.12em; text-transform:uppercase; color:var(--ambar); }
.zd-report .limites ul { margin:10px 0 0; padding-left:19px; }
.zd-report .limites li { color:var(--txt2); font-size:14px; margin-bottom:8px; }
.zd-report .metodo ul { padding-left:20px; }
.zd-report .metodo li { margin-bottom:8px; color:var(--txt2); font-size:14.5px; }

.zd-report .cierre { margin:38px 0 0; padding:24px 26px;
  border:1px solid var(--linea); background:var(--card); }
.zd-report .cierre h3 { margin:0 0 6px; font-size:20px; display:block; }
.zd-report .cierre p { margin:0 0 15px; color:var(--txt2); font-size:14.5px; }
.zd-report .cierre a.cta { display:inline-block; padding:10px 21px;
  background:var(--azul); color:#fff; text-decoration:none;
  font-weight:600; font-size:14.5px; border-radius:4px; }
.zd-report .cierre .mail { display:block; margin-top:12px; font-size:13.5px; color:var(--tenue); }
.zd-report .cierre .mail a { color:var(--azul); }

.zd-report footer { margin-top:54px; padding-top:20px; border-top:1px solid var(--linea);
  color:var(--tenue); font-size:13px; }
.zd-report footer a { color:var(--azul); }

.zd-report[data-lang="en"] .es, .zd-report[data-lang="es"] .en { display:none; }

@media print {
  .zd-report { background:#fff; font-size:10.5pt; }
  .zd-report .wrap { padding:0; max-width:none; }
  .zd-report .cierre { display:none; }
  .zd-report .ficha, .zd-report .contexto, .zd-report .limites, .zd-report pre.cmd, .zd-report .cierre { background:#fff; }
  .zd-report .resumen > ul { background:#F2F4F7; }
  .zd-report section { break-inside:avoid; }
  .zd-report h2 { break-after:avoid; }
  .zd-report table { break-inside:auto; }
  .zd-report tr { break-inside:avoid; }
}
`

// Verbatim body of the client deliverable — reproduced exactly, not rewritten.
// The only change from the source file is that the ES/EN toggle buttons below now
// resolve their nearest `.zd-report` ancestor (see the script at the bottom of this
// page) instead of the global document, since this report is embedded in a page
// rather than served as its own standalone HTML file.
const REPORT_HTML = `
<div class="wrap">
  <div class="banda">
    <span class="et es">REPORTE DE MUESTRA</span><span class="et en">SAMPLE REPORT</span>
    <p class="es">Este documento es la salida real del análisis pre-cierre de ZeroDrift M&amp;A, corrido sobre un repositorio público. No es una maqueta: los números salen del historial de git del proyecto, procesado por el mismo motor que se usa sobre el target de un deal.</p>
    <p class="en">This document is the real output of the ZeroDrift M&amp;A pre-close analysis, run against a public repository. It is not a mockup: every figure comes from the project's git history, processed by the same engine used on a deal target.</p>
    <p class="es anon-nota"><b>Sobre la anonimización.</b> Los contribuyentes figuran acá como A, B, C. El entregable que recibe el cliente lleva <b>nombres y correos completos</b> — sin eso no se puede negociar retención ni redactar un período de transición. Esta versión va anonimizada porque el sujeto es un proyecto abierto cuyos mantenedores no son parte de ningún deal, no porque el análisis no los identifique.</p>
    <p class="en anon-nota"><b>On anonymisation.</b> Contributors appear here as A, B, C. The client deliverable carries <b>full names and email addresses</b> — without them you cannot negotiate retention or draft a transition period. This version is anonymised because the subject is an open-source project whose maintainers are not party to any deal, not because the analysis fails to identify them.</p>
  </div>

  <h1 class="es">Evaluación técnica pre-cierre</h1>
  <h1 class="en">Pre-close technical assessment</h1>
  <p class="sub es">Concentración de conocimiento y riesgo de continuidad</p>
  <p class="sub en">Knowledge concentration and continuity risk</p>
  <dl class="ficha">
    <div><dt><span class="es">Repositorio</span><span class="en">Repository</span></dt><dd>psf/requests</dd></div>
    <div><dt>Commits</dt><dd>4.879</dd></div>
    <div><dt><span class="es">Historia</span><span class="en">History</span></dt><dd>2011-02-13 → 2026-07-09</dd></div>
    <div><dt><span class="es">Generado</span><span class="en">Generated</span></dt><dd>2026-08-24</dd></div>
    <div><dt><span class="es">Corte de inactividad</span><span class="en">Inactivity cut-off</span></dt><dd>2025-08-29</dd></div>
    <div><dt><span class="es">Datos leídos</span><span class="en">Data read</span></dt><dd><span class="es">Solo metadata de git</span><span class="en">Git metadata only</span></dd></div>
  </dl>

  <div class="es">
<section class="resumen">
  <h2>Resumen para el comité</h2>
  <ul><li><b>57.7%</b> de los cambios que sostienen el sistema los escribieron personas que <b>ya no commitean</b>.</li><li>El contribuyente principal concentra el <b>46.0%</b> del total y su último commit es de <b>2019-09-23</b>.</li><li>De <b>762</b> personas que tocaron el código en su historia, sólo <b>22</b> siguen activas.</li><li><b>6</b> módulos vivos están concentrados por encima del 50% en alguien inactivo.</li><li>En el módulo de código del producto (<code>src/requests</code>) el autor principal aporta el <b>32.9%</b> y su bus factor es <b>4</b>.</li></ul>
  <div class="implica"><span class="et">Qué implica para la valuación</span><p>La transferencia de conocimiento no es una tarea post-cierre: es una condición del precio. El conocimiento ya salió de la organización y no hay a quién retener — lo que queda es documentar y reconstruir, y eso tiene un costo y un plazo que corresponde descontar de la valuación, no absorber después del cierre.</p></div>
  <p class="nota moneda">El esfuerzo se expresa en módulos y personas, no en moneda. Un comprador conoce su propia tarifa interna; convertir el hallazgo a dólares invitaría a discutir la tarifa en vez del hallazgo.</p>
</section>
<section class="contexto">
  <h2>Leer esta muestra contra un target real</h2>
    <p>Este es un proyecto open source, y eso condiciona los números de dos
    maneras que conviene nombrar.</p>
    <p><b>Primero</b>, el recuento de contribuyentes está inflado por
    participación ocasional: la mayoría de esas 762 personas hizo uno o dos
    commits. Una empresa de software privada tiene un denominador de diez o
    veinte, y el mismo análisis se lee muy distinto.</p>
    <p><b>Segundo</b> —y esto empuja hacia el riesgo, no en contra—, un proyecto
    comunitario <b>absorbe</b> la salida de su autor principal porque hay una
    comunidad que la absorbe. Este proyecto perdió en 2019 a quien
    escribió el 46.0% de su historia y siguió funcionando. Una empresa
    con ocho ingenieros no tiene esa reserva: cuando la persona que sostiene un
    módulo se va, el conocimiento se va con ella.</p>
</section>
<section>
  <h2>Hallazgos</h2>
  <h3><span class="num">1</span>El sistema lo escribió gente que ya no lo mantiene</h3>
  <table>
    <thead><tr><th>Autor</th><th class="n">Commits</th>
    <th class="n">Participación</th><th class="n">Último commit</th>
    <th>Estado</th></tr></thead>
    <tbody><tr class="inact"><td>Contributor A</td><td class="n">2214</td><td class="n">46.0%</td><td class="n">2019-09-23</td><td><span class="pill malo">Inactivo</span></td></tr><tr class="inact"><td>Contributor B</td><td class="n">329</td><td class="n">6.8%</td><td class="n">2017-08-27</td><td><span class="pill malo">Inactivo</span></td></tr><tr class=""><td>Contributor C</td><td class="n">233</td><td class="n">4.8%</td><td class="n">2026-06-24</td><td><span class="pill bien">Activo</span></td></tr><tr class=""><td>Contributor D</td><td class="n">224</td><td class="n">4.7%</td><td class="n">2026-05-31</td><td><span class="pill bien">Activo</span></td></tr><tr class="inact"><td>Contributor E</td><td class="n">45</td><td class="n">0.9%</td><td class="n">2013-01-17</td><td><span class="pill malo">Inactivo</span></td></tr><tr class="inact"><td>Contributor F</td><td class="n">42</td><td class="n">0.9%</td><td class="n">2016-04-11</td><td><span class="pill malo">Inactivo</span></td></tr><tr class="inact"><td>Contributor G</td><td class="n">31</td><td class="n">0.6%</td><td class="n">2015-06-29</td><td><span class="pill malo">Inactivo</span></td></tr><tr class="inact"><td>Contributor H</td><td class="n">28</td><td class="n">0.6%</td><td class="n">2016-04-21</td><td><span class="pill malo">Inactivo</span></td></tr><tr class="inact"><td>Contributor I</td><td class="n">27</td><td class="n">0.6%</td><td class="n">2012-03-08</td><td><span class="pill malo">Inactivo</span></td></tr><tr class="inact"><td>Contributor J</td><td class="n">24</td><td class="n">0.5%</td><td class="n">2014-12-16</td><td><span class="pill malo">Inactivo</span></td></tr><tr class="inact"><td>Contributor K</td><td class="n">21</td><td class="n">0.4%</td><td class="n">2013-11-06</td><td><span class="pill malo">Inactivo</span></td></tr><tr class="inact"><td>Contributor L</td><td class="n">18</td><td class="n">0.4%</td><td class="n">2018-12-29</td><td><span class="pill malo">Inactivo</span></td></tr></tbody>
  </table>
</section>
<section>
  <h3><span class="num">2</span>Concentración por módulo</h3>
  <p class="nota">El <i>bus factor</i> es cuántas personas hay que perder para quedarse sin la mitad del conocimiento de ese módulo. Un 1 significa que una sola persona lo sostiene.<br><br>La tabla va <b>separada por tipo de módulo</b>: mezclarlos hacía que documentación y plantillas de issues encabezaran el ranking de concentración y el código del producto quedara último, lo que se lee al revés de lo que el análisis dice. Al separarlo aparece un hallazgo que estaba tapado: <b>los workflows de CI los sostiene una sola persona</b>, y si nadie más sabe cómo se despliega, el equipo nuevo no puede publicar.</p>
  <h4 class="grupo-mod">Código de producto</h4><table><thead><tr><th>Módulo</th><th class="n">Commits</th><th class="n">Bus factor</th><th class="n">Concentración</th><th>Autor principal</th><th>Estado</th></tr></thead><tbody><tr class="inact"><td><code>(raíz)</code></td><td class="n">909</td><td class="n">2</td><td class="n">47.9%</td><td>Contributor A</td><td><span class="pill malo">Inactivo</span></td></tr><tr class="inact"><td><code>src/requests</code></td><td class="n">2516</td><td class="n">4</td><td class="n">32.9%</td><td>Contributor A</td><td><span class="pill malo">Inactivo</span></td></tr></tbody></table><h4 class="grupo-mod">CI y despliegue</h4><table><thead><tr><th>Módulo</th><th class="n">Commits</th><th class="n">Bus factor</th><th class="n">Concentración</th><th>Autor principal</th><th>Estado</th></tr></thead><tbody><tr class="inact"><td><code>.github/ISSUE_TEMPLATE</code></td><td class="n">15</td><td class="n">1</td><td class="n">73.3%</td><td>Contributor A</td><td><span class="pill malo">Inactivo</span></td></tr><tr class=""><td><code>.github/workflows</code></td><td class="n">70</td><td class="n">1</td><td class="n">65.7%</td><td>Contributor C</td><td><span class="pill bien">Activo</span></td></tr></tbody></table><h4 class="grupo-mod">Tests</h4><table><thead><tr><th>Módulo</th><th class="n">Commits</th><th class="n">Bus factor</th><th class="n">Concentración</th><th>Autor principal</th><th>Estado</th></tr></thead><tbody><tr class=""><td><code>tests/certs</code></td><td class="n">42</td><td class="n">1</td><td class="n">64.3%</td><td>Contributor D</td><td><span class="pill bien">Activo</span></td></tr><tr class="inact"><td><code>tests/testserver</code></td><td class="n">33</td><td class="n">1</td><td class="n">57.6%</td><td>Contributor F</td><td><span class="pill malo">Inactivo</span></td></tr><tr class=""><td><code>tests/test_lowlevel.py</code></td><td class="n">25</td><td class="n">2</td><td class="n">44.0%</td><td>Contributor C</td><td><span class="pill bien">Activo</span></td></tr><tr class=""><td><code>tests/test_testserver.py</code></td><td class="n">16</td><td class="n">2</td><td class="n">37.5%</td><td>Contributor C</td><td><span class="pill bien">Activo</span></td></tr><tr class=""><td><code>tests/test_utils.py</code></td><td class="n">70</td><td class="n">5</td><td class="n">25.7%</td><td>Contributor C</td><td><span class="pill bien">Activo</span></td></tr><tr class="inact"><td><code>tests/test_requests.py</code></td><td class="n">537</td><td class="n">10</td><td class="n">19.9%</td><td>Contributor A</td><td><span class="pill malo">Inactivo</span></td></tr></tbody></table><h4 class="grupo-mod">Documentación</h4><table><thead><tr><th>Módulo</th><th class="n">Commits</th><th class="n">Bus factor</th><th class="n">Concentración</th><th>Autor principal</th><th>Estado</th></tr></thead><tbody><tr class="inact"><td><code>docs/index.rst</code></td><td class="n">187</td><td class="n">1</td><td class="n">79.7%</td><td>Contributor A</td><td><span class="pill malo">Inactivo</span></td></tr><tr class="inact"><td><code>docs/dev</code></td><td class="n">48</td><td class="n">1</td><td class="n">62.5%</td><td>Contributor A</td><td><span class="pill malo">Inactivo</span></td></tr><tr class="inact"><td><code>docs/conf.py</code></td><td class="n">40</td><td class="n">1</td><td class="n">60.0%</td><td>Contributor A</td><td><span class="pill malo">Inactivo</span></td></tr><tr class="inact"><td><code>docs/_static</code></td><td class="n">16</td><td class="n">1</td><td class="n">50.0%</td><td>Contributor A</td><td><span class="pill malo">Inactivo</span></td></tr><tr class="inact"><td><code>docs/community</code></td><td class="n">137</td><td class="n">3</td><td class="n">33.6%</td><td>Contributor A</td><td><span class="pill malo">Inactivo</span></td></tr><tr class="inact"><td><code>docs/api.rst</code></td><td class="n">58</td><td class="n">3</td><td class="n">32.8%</td><td>Contributor A</td><td><span class="pill malo">Inactivo</span></td></tr><tr class="inact"><td><code>docs/user</code></td><td class="n">460</td><td class="n">12</td><td class="n">21.5%</td><td>Contributor A</td><td><span class="pill malo">Inactivo</span></td></tr></tbody></table>
</section>
<section>
  <h3><span class="num">3</span>Origen del código</h3>
  <p class="nota">Sin el directorio técnico del target, el origen se infiere por
      dominio de correo. <b>86.5%</b> de los commits
      <b>no son atribuibles a ninguna organización</b>: vienen de proveedores de
      correo gratuitos o de un <b>dominio propio de la persona</b> —el caso, muy
      frecuente entre desarrolladores, de quien registra un dominio con su
      nombre y lo usa como correo personal. Ese es el margen de ambigüedad de
      este análisis, y se declara en vez de disimularse.
      <br><br>Un dominio institucional con un solo commiteador <b>sí</b> atribuye:
      es esa institución aunque haya participado una persona. La tabla lista los
      principales dominios que atribuyen; no suma el total, porque el resto son
      dominios de un commit o dos. Con la planilla de nombres y correos del
      target todo esto pasa a ser nominal — y en un target corporativo la
      proporción de correos personales es mucho menor.</p>
  <table><thead><tr><th>Dominio</th>
  <th class="n">Commits</th>
  <th class="n">Personas</th></tr></thead>
  <tbody><tr><td><code>cs.stanford.edu</code></td><td class="n">45</td><td class="n">1</td></tr><tr><td><code>rackspace.com</code></td><td class="n">21</td><td class="n">2</td></tr><tr><td><code>gilt.com</code></td><td class="n">17</td><td class="n">1</td></tr><tr><td><code>sonymobile.com</code></td><td class="n">14</td><td class="n">1</td></tr><tr><td><code>bloomberg.net</code></td><td class="n">12</td><td class="n">1</td></tr><tr><td><code>zopatista.com</code></td><td class="n">12</td><td class="n">1</td></tr><tr><td><code>twilio.com</code></td><td class="n">11</td><td class="n">1</td></tr><tr><td><code>luc.edu</code></td><td class="n">10</td><td class="n">1</td></tr></tbody></table>
</section>
<section>
  <h3><span class="num">4</span>Radar de fin de soporte <span class="pill malo">Riesgo alto</span></h3>
  <ul><li>Python 3.10: fin de soporte el 2026-10-31, dentro de los próximos 18 meses</li></ul>
  <p class="nota">Manifiestos leídos:
  <code>pyproject.toml</code>, <code>setup.py</code>, <code>requirements-dev.txt</code></p>
</section><section class="metodo"><h2>Metodología y límites</h2>
    <h3>Qué se leyó, exactamente</h3>
    <p>El repositorio se clonó con <code>--bare --filter=blob:none</code>: git
    trae el historial completo —autoría, fechas, qué archivo tocó cada commit—
    <b>sin descargar el contenido de ningún archivo</b>. El clon completo de este
    proyecto, con 4879 commits, ocupa 3,8&nbsp;MB.</p>
    <p>La única excepción son los manifiestos de dependencias, que el radar de
    fin de soporte necesita leer y que se listan arriba. <b>Ningún otro archivo
    de código fuente fue descargado ni abierto.</b></p>

    <h3>Reproducilo</h3>
    <p>Cada cifra de este reporte deriva de datos públicos. El repositorio es
    <code>psf/requests</code>;
    el corte de historia es
    2026-07-09 y el umbral de inactividad
    2025-08-29.</p>
    <pre class="cmd">git clone --bare --filter=blob:none https://github.com/psf/requests
python3 analizar.py --repo repo.git --salida datos.json --hoy 2026-08-24
python3 reporte.py  --datos datos.json --salida reporte.html</pre>

    <h3>Alcance del análisis</h3>
    <ul>
      <li>Se excluyen los <i>merges</i>: no son trabajo de autoría, y contarlos
      le atribuye a quien mergea el trabajo de otro.</li>
      <li>Se excluyen los bots (62 commits): contarlos como
      autores infla la dispersión y disimula la concentración real.</li>
      <li>Se analizan sólo los <b>archivos que existen hoy</b>. Sin este filtro
      aparecían como riesgo módulos borrados hace más de una década: en un
      documento que se lee en una negociación, un falso positivo cuesta más que
      una omisión.</li>
      <li>El historial de cada archivo se sigue <b>a través de renombres</b>.
      Este proyecto movió su código a otro directorio, y sin seguir renombres el
      archivo principal mostraba 18 commits en vez de 170.</li>
      <li>Inactividad: sin commits en los últimos 12 meses
      (corte: 2025-08-29).</li>
      <li>El impacto de dependencias completo —qué se rompe en cascada al cambiar
      un módulo— <b>no forma parte del pre-cierre</b>: requiere acceso al código
      y a la infraestructura, y se entrega en la modalidad post-cierre.</li>
    </ul>
    <p class="nota">Este análisis mapea riesgo de continuidad operativa. <b>No
    evalúa el desempeño individual de ninguna persona</b>, y no debe usarse con
    ese fin.</p>
    <h3>Deliberadamente fuera de alcance</h3>
    <ul>
      <li><b>Seguridad y cumplimiento</b> no se cubren: recomendamos un
      proveedor especializado.</li>
      <li><b>Calidad interna del código</b> no se evalúa, porque en esta
      modalidad el código fuente no se abre.</li>
      <li><b>Costo de nube e infraestructura</b> se ofrecen como trabajo
      post-cierre aparte.</li>
    </ul>
  <div class="limites"><span class="et">Límites declarados de esta corrida</span>
    <ul><li><b>Identidad.</b> El motor unifica automáticamente las identidades de git de una misma persona por correo y por nombre: en esta corrida detectó <b>41</b> casos, incluido el contribuyente principal, que commiteaba con cuatro correos distintos. La unificación por nombre <b>no es infalible</b> —dos personas homónimas se fusionarían— y con la planilla de nombres y correos del target pasa a ser exacta.</li><li><b>Origen.</b> Un dominio se cuenta como organización sólo si lo usan dos personas o más. Un dominio de una sola persona es personal, no un proveedor: sin este criterio, el dominio propio del autor principal aparecía como dos proveedores externos.</li><li><b>Granularidad.</b> <code>src/requests</code> concentra 2516 commits, más de la mitad del repositorio. Un bus factor calculado sobre un módulo de ese tamaño es un <b>promedio</b>, y puede tapar archivos individuales sostenidos por una sola persona. El análisis por archivo se entrega en la modalidad post-cierre.</li></ul>
  </div>
</section></div>
  <div class="en">
<section class="resumen">
  <h2>Investment committee summary</h2>
  <ul><li><b>57.7%</b> of the changes holding the system together were written by people who <b>no longer commit</b>.</li><li>The top contributor accounts for <b>46.0%</b> of all work; their last commit dates to <b>2019-09-23</b>.</li><li>Of <b>762</b> people who ever touched the code, only <b>22</b> remain active.</li><li><b>6</b> live modules are over 50% concentrated in someone inactive.</li><li>In the product's source module (<code>src/requests</code>) the primary author contributes <b>32.9%</b>, with a bus factor of <b>4</b>.</li></ul>
  <div class="implica"><span class="et">What this means for valuation</span><p>Knowledge transfer is not a post-close task here: it is a pricing condition. The knowledge has already left the organisation and there is no one to retain — what remains is documenting and rebuilding, which carries a cost and a timeline that belongs in the valuation, not in the post-close budget.</p></div>
  <p class="nota moneda">Effort is expressed here in modules and people, not in currency. An acquirer knows its own internal rate; converting the finding to a dollar figure would invite an argument about the rate instead of about the finding.</p>
</section>
<section class="contexto">
  <h2>Reading this sample against a real target</h2>
    <p>This is an open-source project, and that shapes the numbers in two ways
    worth naming.</p>
    <p><b>First</b>, the contributor count is inflated by drive-by
    participation: most of those 762 people made one or two commits. A
    privately held software company will have a denominator of ten or twenty, and
    the same analysis will read very differently.</p>
    <p><b>Second</b> — and this cuts toward the risk rather than away from it — a
    community project <b>absorbs</b> the departure of its principal author
    because there is a community to absorb it. This project lost the contributor
    behind 46.0% of its history in 2019 and continued to
    function. A private company with eight engineers has no such reservoir. When
    the person holding a module leaves, the knowledge leaves with them.</p>
</section>
<section>
  <h2>Findings</h2>
  <h3><span class="num">1</span>The system was written by people who no longer maintain it</h3>
  <table>
    <thead><tr><th>Author</th><th class="n">Commits</th>
    <th class="n">Share</th><th class="n">Last commit</th>
    <th>Status</th></tr></thead>
    <tbody><tr class="inact"><td>Contributor A</td><td class="n">2214</td><td class="n">46.0%</td><td class="n">2019-09-23</td><td><span class="pill malo">Inactive</span></td></tr><tr class="inact"><td>Contributor B</td><td class="n">329</td><td class="n">6.8%</td><td class="n">2017-08-27</td><td><span class="pill malo">Inactive</span></td></tr><tr class=""><td>Contributor C</td><td class="n">233</td><td class="n">4.8%</td><td class="n">2026-06-24</td><td><span class="pill bien">Active</span></td></tr><tr class=""><td>Contributor D</td><td class="n">224</td><td class="n">4.7%</td><td class="n">2026-05-31</td><td><span class="pill bien">Active</span></td></tr><tr class="inact"><td>Contributor E</td><td class="n">45</td><td class="n">0.9%</td><td class="n">2013-01-17</td><td><span class="pill malo">Inactive</span></td></tr><tr class="inact"><td>Contributor F</td><td class="n">42</td><td class="n">0.9%</td><td class="n">2016-04-11</td><td><span class="pill malo">Inactive</span></td></tr><tr class="inact"><td>Contributor G</td><td class="n">31</td><td class="n">0.6%</td><td class="n">2015-06-29</td><td><span class="pill malo">Inactive</span></td></tr><tr class="inact"><td>Contributor H</td><td class="n">28</td><td class="n">0.6%</td><td class="n">2016-04-21</td><td><span class="pill malo">Inactive</span></td></tr><tr class="inact"><td>Contributor I</td><td class="n">27</td><td class="n">0.6%</td><td class="n">2012-03-08</td><td><span class="pill malo">Inactive</span></td></tr><tr class="inact"><td>Contributor J</td><td class="n">24</td><td class="n">0.5%</td><td class="n">2014-12-16</td><td><span class="pill malo">Inactive</span></td></tr><tr class="inact"><td>Contributor K</td><td class="n">21</td><td class="n">0.4%</td><td class="n">2013-11-06</td><td><span class="pill malo">Inactive</span></td></tr><tr class="inact"><td>Contributor L</td><td class="n">18</td><td class="n">0.4%</td><td class="n">2018-12-29</td><td><span class="pill malo">Inactive</span></td></tr></tbody>
  </table>
</section>
<section>
  <h3><span class="num">2</span>Concentration by module</h3>
  <p class="nota"><i>Bus factor</i> is how many people you would have to lose to lose half the knowledge of that module. A 1 means a single person holds it.<br><br>The table is <b>split by module type</b>: mixing them put documentation and issue templates at the top of the concentration ranking and left the product code last, which reads the opposite of what the analysis says. Splitting it surfaces a finding that was hidden: <b>CI workflows are held by a single person</b> — and if no one else knows how deployment works, the new team cannot ship.</p>
  <h4 class="grupo-mod">Product code</h4><table><thead><tr><th>Module</th><th class="n">Commits</th><th class="n">Bus factor</th><th class="n">Concentration</th><th>Primary author</th><th>Status</th></tr></thead><tbody><tr class="inact"><td><code>(root)</code></td><td class="n">909</td><td class="n">2</td><td class="n">47.9%</td><td>Contributor A</td><td><span class="pill malo">Inactive</span></td></tr><tr class="inact"><td><code>src/requests</code></td><td class="n">2516</td><td class="n">4</td><td class="n">32.9%</td><td>Contributor A</td><td><span class="pill malo">Inactive</span></td></tr></tbody></table><h4 class="grupo-mod">CI and deployment</h4><table><thead><tr><th>Module</th><th class="n">Commits</th><th class="n">Bus factor</th><th class="n">Concentration</th><th>Primary author</th><th>Status</th></tr></thead><tbody><tr class="inact"><td><code>.github/ISSUE_TEMPLATE</code></td><td class="n">15</td><td class="n">1</td><td class="n">73.3%</td><td>Contributor A</td><td><span class="pill malo">Inactive</span></td></tr><tr class=""><td><code>.github/workflows</code></td><td class="n">70</td><td class="n">1</td><td class="n">65.7%</td><td>Contributor C</td><td><span class="pill bien">Active</span></td></tr></tbody></table><h4 class="grupo-mod">Tests</h4><table><thead><tr><th>Module</th><th class="n">Commits</th><th class="n">Bus factor</th><th class="n">Concentration</th><th>Primary author</th><th>Status</th></tr></thead><tbody><tr class=""><td><code>tests/certs</code></td><td class="n">42</td><td class="n">1</td><td class="n">64.3%</td><td>Contributor D</td><td><span class="pill bien">Active</span></td></tr><tr class="inact"><td><code>tests/testserver</code></td><td class="n">33</td><td class="n">1</td><td class="n">57.6%</td><td>Contributor F</td><td><span class="pill malo">Inactive</span></td></tr><tr class=""><td><code>tests/test_lowlevel.py</code></td><td class="n">25</td><td class="n">2</td><td class="n">44.0%</td><td>Contributor C</td><td><span class="pill bien">Active</span></td></tr><tr class=""><td><code>tests/test_testserver.py</code></td><td class="n">16</td><td class="n">2</td><td class="n">37.5%</td><td>Contributor C</td><td><span class="pill bien">Active</span></td></tr><tr class=""><td><code>tests/test_utils.py</code></td><td class="n">70</td><td class="n">5</td><td class="n">25.7%</td><td>Contributor C</td><td><span class="pill bien">Active</span></td></tr><tr class="inact"><td><code>tests/test_requests.py</code></td><td class="n">537</td><td class="n">10</td><td class="n">19.9%</td><td>Contributor A</td><td><span class="pill malo">Inactive</span></td></tr></tbody></table><h4 class="grupo-mod">Documentation</h4><table><thead><tr><th>Module</th><th class="n">Commits</th><th class="n">Bus factor</th><th class="n">Concentration</th><th>Primary author</th><th>Status</th></tr></thead><tbody><tr class="inact"><td><code>docs/index.rst</code></td><td class="n">187</td><td class="n">1</td><td class="n">79.7%</td><td>Contributor A</td><td><span class="pill malo">Inactive</span></td></tr><tr class="inact"><td><code>docs/dev</code></td><td class="n">48</td><td class="n">1</td><td class="n">62.5%</td><td>Contributor A</td><td><span class="pill malo">Inactive</span></td></tr><tr class="inact"><td><code>docs/conf.py</code></td><td class="n">40</td><td class="n">1</td><td class="n">60.0%</td><td>Contributor A</td><td><span class="pill malo">Inactive</span></td></tr><tr class="inact"><td><code>docs/_static</code></td><td class="n">16</td><td class="n">1</td><td class="n">50.0%</td><td>Contributor A</td><td><span class="pill malo">Inactive</span></td></tr><tr class="inact"><td><code>docs/community</code></td><td class="n">137</td><td class="n">3</td><td class="n">33.6%</td><td>Contributor A</td><td><span class="pill malo">Inactive</span></td></tr><tr class="inact"><td><code>docs/api.rst</code></td><td class="n">58</td><td class="n">3</td><td class="n">32.8%</td><td>Contributor A</td><td><span class="pill malo">Inactive</span></td></tr><tr class="inact"><td><code>docs/user</code></td><td class="n">460</td><td class="n">12</td><td class="n">21.5%</td><td>Contributor A</td><td><span class="pill malo">Inactive</span></td></tr></tbody></table>
</section>
<section>
  <h3><span class="num">3</span>Code origin</h3>
  <p class="nota">Without the target's technical directory, origin is
      inferred from email domain. <b>86.5%</b> of
      commits <b>cannot be attributed to any organisation</b>: they come from
      free email providers, or from a person's <b>own domain</b> — the common
      developer practice of registering a domain in one's own name and using it
      as a personal address. That is this analysis's ambiguity margin, stated
      rather than hidden.
      <br><br>An institutional domain with a single committer <b>does</b>
      attribute: it is that institution even if only one person took part. The
      table lists the main attributing domains; it does not sum to the total,
      because the remainder are domains with one or two commits. With a
      name-and-email roster from the target this becomes nominal — and on a
      corporate target the share of personal addresses is far lower.</p>
  <table><thead><tr><th>Domain</th>
  <th class="n">Commits</th>
  <th class="n">People</th></tr></thead>
  <tbody><tr><td><code>cs.stanford.edu</code></td><td class="n">45</td><td class="n">1</td></tr><tr><td><code>rackspace.com</code></td><td class="n">21</td><td class="n">2</td></tr><tr><td><code>gilt.com</code></td><td class="n">17</td><td class="n">1</td></tr><tr><td><code>sonymobile.com</code></td><td class="n">14</td><td class="n">1</td></tr><tr><td><code>bloomberg.net</code></td><td class="n">12</td><td class="n">1</td></tr><tr><td><code>zopatista.com</code></td><td class="n">12</td><td class="n">1</td></tr><tr><td><code>twilio.com</code></td><td class="n">11</td><td class="n">1</td></tr><tr><td><code>luc.edu</code></td><td class="n">10</td><td class="n">1</td></tr></tbody></table>
</section>
<section>
  <h3><span class="num">4</span>End-of-support radar <span class="pill malo">High risk</span></h3>
  <ul><li>Python 3.10: end of support on 2026-10-31, within the next 18 months</li></ul>
  <p class="nota">Manifests read:
  <code>pyproject.toml</code>, <code>setup.py</code>, <code>requirements-dev.txt</code></p>
</section><section class="metodo"><h2>Methodology and limits</h2>
    <h3>What was read, exactly</h3>
    <p>The repository was cloned with <code>--bare --filter=blob:none</code>: git
    fetches the full history —authorship, dates, which file each commit touched—
    <b>without downloading the contents of any file</b>. The complete clone of
    this project, with 4879 commits, takes 3.8&nbsp;MB.</p>
    <p>The only exception are the dependency manifests, which the end-of-support
    radar must read and which are listed above. <b>No other source file was
    downloaded or opened.</b></p>

    <h3>Reproduce it</h3>
    <p>Every figure in this report derives from public data. The repository is
    <code>psf/requests</code>;
    the history cut-off is
    2026-07-09 and the inactivity threshold is
    2025-08-29.</p>
    <pre class="cmd">git clone --bare --filter=blob:none https://github.com/psf/requests
python3 analizar.py --repo repo.git --salida datos.json --hoy 2026-08-24
python3 reporte.py  --datos datos.json --salida reporte.html</pre>

    <h3>Scope of the analysis</h3>
    <ul>
      <li>Merges are excluded: they are not authorship, and counting them credits
      the merger with someone else's work.</li>
      <li>Bots are excluded (62 commits): counting them as authors
      inflates dispersion and masks real concentration.</li>
      <li>Only <b>files that exist today</b> are analysed. Without this filter,
      modules deleted over a decade ago showed up as risk: in a document read
      during a negotiation, a false positive costs more than an omission.</li>
      <li>Each file's history is followed <b>across renames</b>. This project
      moved its code to a different directory; without rename tracking the main
      source file showed 18 commits instead of 170.</li>
      <li>Inactivity: no commits in the last 12 months
      (cut-off: 2025-08-29).</li>
      <li>Full dependency impact —what breaks downstream when a module changes—
      <b>is not part of the pre-close scope</b>: it requires code and
      infrastructure access, and is delivered in the post-close engagement.</li>
    </ul>
    <p class="nota">This analysis maps operational continuity risk. <b>It does not
    assess any individual's performance</b> and must not be used for that.</p>
    <h3>Deliberately out of scope</h3>
    <ul>
      <li><b>Security and compliance posture</b> is not covered — we recommend a
      specialist provider.</li>
      <li><b>Internal code quality</b> is not assessed, because source code is
      not opened in this modality.</li>
      <li><b>Cloud cost and infrastructure analysis</b> are available as a
      separate post-close engagement.</li>
    </ul>
  <div class="limites"><span class="et">Declared limits of this run</span>
    <ul><li><b>Identity.</b> The engine automatically merges a person's multiple git identities by email and by name: this run detected <b>41</b> cases, including the top contributor, who committed under four different addresses. Name-based merging <b>is not infallible</b> — two people sharing a name would be merged — and becomes exact with the target's name-and-email roster.</li><li><b>Origin.</b> A domain counts as an organisation only if two or more people use it. A single-person domain is personal, not a vendor: without this rule, the top author's own domain showed up as two external vendors.</li><li><b>Granularity.</b> <code>src/requests</code> holds 2516 commits, over half the repository. A bus factor computed over a module that size is an <b>average</b> and can mask individual files held by one person. Per-file analysis is delivered in the post-close engagement.</li></ul>
  </div>
</section></div>

  <div class="cierre">
    <h3 class="es">¿Querés esto sobre tu propio repositorio?</h3>
    <h3 class="en">Want this run on your own repository?</h3>
    <p class="es">Veinte minutos. Te muestro el análisis corriendo sobre
      datos tuyos.</p>
    <p class="en">Twenty minutes. I'll show you the analysis running on
      your own data.</p>
    <a class="cta" href="https://calendly.com/contact-canonplatform"
       target="_blank" rel="noopener"><span class="es">Agendar una llamada</span><span class="en">Schedule a call</span></a>
    <span class="mail"><span class="es">O escribinos a</span><span class="en">Or email</span>
      <a href="mailto:contact@canonplatform.com">contact@canonplatform.com</a></span>
  </div>

  <footer>
    <span class="es">Construido sobre ZeroDrift, la plataforma de análisis
      continuo y de solo lectura para código e infraestructura de Canon
      Platform.</span>
    <span class="en">Built on ZeroDrift, Canon Platform's continuous read-only
      analysis platform for code and infrastructure.</span>
    <br><a href="https://github.com/psf/requests" target="_blank" rel="noopener noreferrer">github.com/psf/requests</a>
  </footer>
</div>
`

export default async function Page() {
  // Match the root layout's cookie/Accept-Language detection so the report's
  // initial data-lang agrees with the site header on first paint — the client
  // sync below only needs to take over once the visitor toggles languages.
  const cookieStore = await cookies()
  const cookieLang = cookieStore.get(LANG_COOKIE)?.value
  const browserLanguage = (await headers()).get('accept-language')?.toLowerCase() ?? ''
  const browserLang: Lang = browserLanguage.startsWith('es') ? 'es' : 'en'
  const initialLang: Lang =
    cookieLang === 'en' || cookieLang === 'es' ? cookieLang : browserLanguage ? browserLang : DEFAULT_LANG

  return (
    <>
      <SampleReportHeader />

      <main className="min-h-screen" style={{ background: '#F7F6F1' }}>
        <style dangerouslySetInnerHTML={{ __html: REPORT_CSS }} />
        <div className="zd-report" data-lang={initialLang} dangerouslySetInnerHTML={{ __html: REPORT_HTML }} />
        <ReportLanguageSync />
      </main>
    </>
  )
}
