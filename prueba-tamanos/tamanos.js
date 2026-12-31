// Abre varias pantallas de la app, cada una del tamaño de un equipo: ?w=390&h=844&p=inicio,pedidos
const q = new URLSearchParams(location.search);
for (const p of (q.get('p') || 'inicio').split(',')) {
  const f = document.createElement('iframe');
  f.width = Number(q.get('w')) || 390;
  f.height = Number(q.get('h')) || 844;
  f.title = p;
  f.src = `index.html#${encodeURIComponent(p)}`;
  document.body.append(f);
}
