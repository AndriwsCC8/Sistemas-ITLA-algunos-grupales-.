let articulos = [];

const formulario = document.getElementById('formulario');
const lista = document.getElementById('lista-articulos');
const ordenarSelect = document.getElementById('ordenar');

formulario.addEventListener('submit', (e) => {
  e.preventDefault();
  const nuevo = {
    codigo: document.getElementById('codigo').value,
    nombre: document.getElementById('nombre').value,
    foto: document.getElementById('foto').value,
    descripcion: document.getElementById('descripcion').value,
    cantidad: parseInt(document.getElementById('cantidad').value),
    precio: parseFloat(document.getElementById('precio').value)
  };
  articulos.push(nuevo);
  formulario.reset();
  renderizar();
});

ordenarSelect.addEventListener('change', renderizar);

function renderizar() {
  const orden = ordenarSelect.value;
  const articulosOrdenados = [...articulos].sort((a, b) => {
    if (orden === 'nombre') return a.nombre.localeCompare(b.nombre);
    if (orden === 'precio') return a.precio - b.precio;
    if (orden === 'cantidad') return a.cantidad - b.cantidad;
  });

  lista.innerHTML = '';
  articulosOrdenados.forEach(a => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${a.foto || 'https://via.placeholder.com/280x160?text=Sin+Foto'}" alt="${a.nombre}">
      <h3>${a.nombre}</h3>
      <p>${a.descripcion}</p>
      <small><strong>Código:</strong> ${a.codigo}</small><br>
      <small><strong>Precio:</strong> $${a.precio.toFixed(2)}</small><br>
      <small><strong>Disponibles:</strong> ${a.cantidad}</small>
    `;
    lista.appendChild(card);
  });
}

// para exportar PDF
document.getElementById('btn-pdf').addEventListener('click', () => {
  const element = document.getElementById('lista-articulos');
  const opt = {
    margin: 0.5,
    filename: 'inventario_tienda.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
  };
  html2pdf().set(opt).from(element).save();
});
