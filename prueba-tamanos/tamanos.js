// Revisión de tamaños. Ver: ?w=390&h=844&p=inicio,pedidos&toca=Ver pedido 1|Editar datos&baja=600
// Medir todo: ?medir=1
const q = new URLSearchParams(location.search);
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
const abrir = async (p, w, h, z = 1) => {
  const f = document.createElement('iframe');
  f.width = w;
  f.height = h;
  f.src = `${q.get("b") ?? ""}index.html?${q.get("v")}#${encodeURIComponent(p)}`;
  if (z < 1) {
    const caja = document.createElement('div');
    caja.style.cssText = `width:${w * z}px;height:${h * z}px;overflow:hidden;display:inline-block;margin:4px`;
    f.style.cssText = `transform:scale(${z});transform-origin:0 0;margin:0;max-width:none`;
    caja.append(f);
    document.body.style.display = 'block';
    document.body.append(caja);
  } else document.body.append(f);
  await new Promise((r) => f.addEventListener('load', r));
  for (let i = 0; i < 40 && !f.contentDocument.querySelector('main'); i++) await esperar(100);
  await esperar(500);
  f.contentDocument.querySelector('[data-close-button]')?.click();
  await esperar(400);
  return f;
};
const nombre = (e) => (e.getAttribute('aria-label') || e.textContent || '').trim().replace(/\s+/g, ' ');
const tocar = async (doc, texto) => {
  const todos = [...doc.querySelectorAll('button,a,[role=radio],summary')];
  const e = todos.find((x) => nombre(x) === texto) ?? todos.find((x) => nombre(x).includes(texto));
  if (!e) return `NO ENCONTRÉ «${texto}»`;
  e.click();
  await esperar(700);
};
const medir = (f) => {
  const doc = f.contentDocument, v = f.contentWindow, mal = new Set();
  if (doc.documentElement.scrollWidth > v.innerWidth) mal.add(`la página se corre de lado (${doc.documentElement.scrollWidth} > ${v.innerWidth})`);
  const zona = doc.querySelector('[role=dialog],[role=alertdialog]') ?? doc.body;
  for (const e of zona.querySelectorAll('*')) {
    if (e.closest('svg') && e.tagName !== 'svg') continue;
    const r = e.getBoundingClientRect(), c = v.getComputedStyle(e);
    if (!r.width || !r.height || c.visibility === 'hidden' || (r.width <= 1 && r.height <= 1)) continue;
    const quien = `<${e.tagName.toLowerCase()}> «${nombre(e).slice(0, 40)}»`;
    if (e.closest('.sr-only') || (e.tagName === 'INPUT' && e.getAttribute('aria-hidden') === 'true')) continue;
    if (r.right > v.innerWidth + 1 || r.left < -1) mal.add(`fuera de la pantalla: ${quien} ${Math.round(r.left)}–${Math.round(r.right)}`);
    if (e.matches('button,select,input:not([type=hidden]),a') && c.display !== 'inline' && Math.min(r.width, r.height) < 43 && !e.disabled) mal.add(`difícil de tocar: ${quien} ${Math.round(r.width)}×${Math.round(r.height)}`);
    const propio = [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.data).join(' ').trim();
    if (!propio) continue;
    if (parseFloat(c.fontSize) < 12) mal.add(`letra chica: ${quien} ${c.fontSize}`);
    if (e.scrollWidth > e.clientWidth + 1 && c.display !== 'inline') mal.add(`texto cortado: ${quien}`);
    for (const n of e.childNodes) {
      if (n.nodeType !== 3) continue;
      const larga = n.data.split(/\s+/).sort((x, y) => y.length - x.length)[0];
      if (!larga || larga.length < 2) continue;
      const i = n.data.indexOf(larga), rango = doc.createRange();
      rango.setStart(n, i);
      rango.setEnd(n, i + larga.length);
      const altos = new Set([...rango.getClientRects()].map((x) => Math.round(x.top)));
      if (altos.size > 1 && !/[-/,]/.test(larga)) mal.add(`palabra partida: ${quien} (${larga})`);
    }
  }
  return [...mal];
};
const TAMANOS = [['celular chico', 360, 640], ['celular', 390, 844], ['celular echado', 844, 390], ['celular chico echado', 667, 375], ['tablet parada', 768, 1024], ['tablet parada', 820, 1180], ['tablet echada', 1024, 768], ['tablet echada', 1180, 820], ['tablet grande', 1024, 1366], ['laptop', 1280, 720], ['PC', 1440, 900], ['PC grande', 1920, 1080], ['PC muy grande', 2560, 1440]];
const PANTALLAS = [['inicio'], ['inicio', 'Más'], ['fabricar'], ['fabricar', 'Crear pedido'], ['fabricar', 'Cambiar mis costos'], ['pedidos'], ['pedidos', 'Ver pedido 1'], ['pedidos', 'Ver pedido 1', 'Editar datos'], ['pedidos', 'Ver pedido 1', 'Eliminar pedido'], ['produccion'], ['produccion', 'Trabajos y pagos'], ['produccion', 'Trabajos y pagos', 'Agregar trabajo'], ['produccion', 'Cambiar encargado de Estructura'], ['almacen'], ['almacen', 'Agregar material'], ['almacen', 'Mover stock'], ['almacen', 'Tipos de material'], ['muebles'], ['muebles', 'Agregar mueble'], ['muebles', 'Editar Sofá de 3', 'Agregar material'], ['muebles', 'Escanear mueble', 'Probar con un escaneo inventado'], ['modelos'], ['modelos', 'Editar París'], ['historial'], ['historial', 'Deshacer'], ['ajustes'], ['ajustes', 'Ver la guía'], ['presentacion']];
const CUENTAS = {
  nadie: [['inicio'], ['inicio', 'Crear mi cuenta'], ['inicio', 'Ingresar']],
  'maestra@muestra.example': [['inicio'], ['inicio', 'Dar acceso a una empresa'], ['inicio', 'Accesos de Muebles Andino'], ['inicio', 'Responder'], ['inicio', 'Suspender Muebles Andino'], ['inicio', 'Ver Muebles Andino']],
  'ana@andino.example': [['ajustes'], ['fabricar'], ['inicio'], ['inicio', 'Más'], ['pedidos', 'Ver pedido 1']],
};
const quien = q.get('quien');
const lista = quien ? CUENTAS[quien] : PANTALLAS;
await esperar(4000);
if (quien) {
  localStorage.removeItem('proyecto-mueble-muestra-3');
  const f = await abrir('inicio', 900, 700);
  if (quien !== 'nadie') {
    const s = f.contentDocument.querySelector('select');
    Object.getOwnPropertyDescriptor(f.contentWindow.HTMLSelectElement.prototype, 'value').set.call(s, quien);
    s.dispatchEvent(new f.contentWindow.Event('change', { bubbles: true }));
    await esperar(1200);
  }
  f.remove();
}
if (q.get('medir')) {
  const hoja = document.createElement('pre');
  document.body.append(hoja);
  await Promise.all(TAMANOS.slice(Number(q.get('desde') ?? 0), Number(q.get('hasta') ?? 99)).map(async ([equipo, w, h]) => {
    let texto = '';
    for (const [p, ...toques] of lista) {
      const f = await abrir(p, w, h);
      const notas = [];
      for (const t of toques) { const n = await tocar(f.contentDocument, t); if (n) notas.push(n); }
      const mal = [...notas, ...medir(f)];
      if (mal.length) texto += ` [${[p, ...toques].join(' › ')}] ${mal.slice(0, 8).join(' ; ')}\n`;
      f.remove();
    }
    hoja.append(`${equipo} ${w}×${h}: ${lista.length} pantallas\n${texto || ' todo bien\n'}`);
  }));
  hoja.append('TERMINÓ');
} else {
  // Galería: ?s=1,4,7&w=768&h=1024&z=0.6, o una pantalla suelta con p y toca.
  const elegidas = q.get('s') ? q.get('s').split(',').map((n) => lista[n]) : (q.get('p') || 'inicio').split(',').map((p) => [p, ...(q.get('toca') ?? '').split('|').filter(Boolean)]);
  for (const [p, ...toques] of elegidas) {
    const f = await abrir(p, Number(q.get('w')) || 390, Number(q.get('h')) || 844, Number(q.get('z') ?? 1));
    for (const t of toques) await tocar(f.contentDocument, t);
    const baja = Number(q.get('baja') ?? 0);
    if (baja) { f.contentWindow.scrollTo(0, baja); f.contentDocument.querySelector('[role=dialog] .overflow-y-auto')?.scrollTo(0, baja); }
  }
}
