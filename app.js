const defaultInspections = [
  { id:'INS-1048', plate:'KCM-452', type:'Carro', owner:'Carlos Vélez', date:'Hoy, 09:42', defects:'0 leves / 0 graves', status:'Aprobado' },
  { id:'INS-1047', plate:'MTP-318', type:'Motocicleta', owner:'Ana Restrepo', date:'Hoy, 09:15', defects:'2 leves / 0 graves', status:'En proceso' },
  { id:'INS-1046', plate:'ABC-921', type:'Carro', owner:'Jorge Pérez', date:'Hoy, 08:50', defects:'1 leve / 2 graves', status:'Rechazado' },
  { id:'INS-1045', plate:'ZXF-740', type:'Carro', owner:'Mariana Díaz', date:'Hoy, 08:26', defects:'1 leve / 0 graves', status:'Aprobado' }
];

const defaultParts = [
  { code:'FRN-120', name:'Pastillas de freno', category:'Frenos', stock:4 },
  { code:'ACE-085', name:'Aceite 15W40', category:'Motor', stock:7 },
  { code:'FIL-304', name:'Filtro de aceite', category:'Filtros', stock:3 },
  { code:'BAL-210', name:'Balata trasera', category:'Frenos', stock:12 },
  { code:'LAM-118', name:'Bombillo H4', category:'Eléctrico', stock:18 }
];

const carComponents = ['Luces','Llantas','Frenos','Suspensión','Dirección','Espejos','Emisiones','Parabrisas','Limpiaparabrisas','Cinturones','Puertas','Pito'];
const motorcycleComponents = ['Luces','Llantas','Frenos','Suspensión','Dirección','Espejos','Emisiones','Pito','Velocímetro','Chasis'];

let inspections = JSON.parse(localStorage.getItem('motocontrol_inspections')) || defaultInspections;
let parts = JSON.parse(localStorage.getItem('motocontrol_parts')) || defaultParts;

function saveData(){
  localStorage.setItem('motocontrol_inspections', JSON.stringify(inspections));
  localStorage.setItem('motocontrol_parts', JSON.stringify(parts));
}

function statusBadge(status){
  const cls = status === 'Aprobado' ? 'approved' : status === 'Rechazado' ? 'rejected' : 'process';
  return `<span class="badge ${cls}">${status}</span>`;
}

function renderRecent(){
  document.getElementById('recentTable').innerHTML = inspections.slice(0,4).map(item => `
    <tr><td><div class="vehicle-name"><strong>${item.plate}</strong><small>${item.id}</small></div></td>
    <td>${item.type}</td><td>${item.date}</td><td>${statusBadge(item.status)}</td></tr>`).join('');
}

function renderInspections(filter='all', search=''){
  const query = search.toLowerCase();
  const filtered = inspections.filter(item => (filter === 'all' || item.status === filter) && (`${item.plate} ${item.owner} ${item.id}`.toLowerCase().includes(query)));
  document.getElementById('inspectionsTable').innerHTML = filtered.map(item => `
    <tr><td><strong>${item.id}</strong></td><td><div class="vehicle-name"><strong>${item.plate}</strong><small>${item.type}</small></div></td>
    <td>${item.owner}</td><td>${item.date}</td><td>${item.defects}</td><td>${statusBadge(item.status)}</td><td><button class="action-button" onclick="showToast('Detalle listo para integrar')">Ver detalle</button></td></tr>`).join('') || `<tr><td colspan="7" style="text-align:center;color:var(--muted)">No hay inspecciones para mostrar</td></tr>`;
}

function renderInventory(search=''){
  const query = search.toLowerCase();
  const filtered = parts.filter(part => `${part.code} ${part.name} ${part.category}`.toLowerCase().includes(query));
  document.getElementById('inventoryTable').innerHTML = filtered.map(part => {
    const state = part.stock <= 5 ? 'stock-low' : 'stock-ok';
    const stateName = part.stock <= 5 ? 'Stock bajo' : 'Disponible';
    return `<tr><td><strong>${part.code}</strong></td><td>${part.name}</td><td>${part.category}</td><td><strong>${part.stock}</strong></td><td><span class="badge ${state === 'stock-low' ? 'rejected' : 'approved'}">${stateName}</span></td><td><button class="action-button" onclick="adjustStock('${part.code}')">+ Agregar</button></td></tr>`;
  }).join('') || `<tr><td colspan="6" style="text-align:center;color:var(--muted)">No hay repuestos registrados</td></tr>`;

  document.getElementById('lowStockList').innerHTML = parts.filter(p => p.stock <= 5).slice(0,3).map(p => `
    <div class="stock-item"><div class="stock-icon">▣</div><div><strong>${p.name}</strong><small>Código ${p.code}</small></div><b>${p.stock} und.</b></div>`).join('') || `<div class="stock-item"><div class="stock-icon">✓</div><div><strong>Inventario estable</strong><small>No hay alertas críticas</small></div></div>`;
}

function adjustStock(code){
  const part = parts.find(p => p.code === code);
  if(part){ part.stock += 1; saveData(); renderInventory(document.getElementById('inventorySearch').value); showToast(`${part.name}: stock actualizado`); }
}

function switchView(view){
  document.querySelectorAll('.view').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(el => el.classList.toggle('active', el.dataset.view === view));
  document.getElementById(`${view}View`).classList.add('active');
  const titles = { dashboard:'Panel principal', inspections:'Inspecciones', inventory:'Inventario', reports:'Reportes' };
  document.getElementById('pageTitle').textContent = titles[view];
  document.getElementById('todayLabel').textContent = view === 'dashboard' ? 'CENTRO DE DIAGNÓSTICO AUTOMOTOR' : titles[view].toUpperCase();
  document.querySelector('.sidebar').classList.remove('open');
}

function openModal(id){ document.getElementById(id).classList.add('open'); document.getElementById(id).setAttribute('aria-hidden','false'); }
function closeModal(id){ document.getElementById(id).classList.remove('open'); document.getElementById(id).setAttribute('aria-hidden','true'); }

function showToast(message){
  const toast = document.getElementById('toast'); toast.querySelector('p').textContent = message; toast.classList.add('show');
  clearTimeout(showToast.timer); showToast.timer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function renderComponents(){
  const isCar = document.getElementById('vehicleType').value === 'car';
  const components = isCar ? carComponents : motorcycleComponents;
  document.getElementById('componentCount').textContent = `${components.length} componentes`;
  document.getElementById('componentList').innerHTML = components.map((name, index) => `
    <div class="component-row"><span>${name}</span><select class="component-status" data-index="${index}"><option value="buena">Buena</option><option value="regular">Regular</option><option value="mala">Mala</option></select></div>`).join('');
  calculateResult();
}

function calculateResult(){
  const statuses = [...document.querySelectorAll('.component-status')].map(el => el.value);
  const leves = statuses.filter(status => status === 'regular').length;
  const graves = statuses.filter(status => status === 'mala').length;
  document.getElementById('formLeves').textContent = leves;
  document.getElementById('formGraves').textContent = graves;
  const fails = graves >= 1 || leves >= 5;
  const result = document.getElementById('formResult');
  result.textContent = fails ? 'NO PASA' : 'SI PASA';
  result.className = fails ? 'fail' : 'pass';
}

function renderReports(){
  const months = [['Jun',18,15],['Jul',21,17],['Ago',23,18],['Sep',20,16],['Oct',25,22],['Nov',24,21]];
  document.getElementById('barChart').innerHTML = months.map(([month,approved,rejected]) => `
    <div class="bar-column"><div class="bars"><i style="height:${approved*3.1}px"></i><i style="height:${rejected*2.8}px"></i></div><span>${month}</span></div>`).join('');
}

document.querySelectorAll('.nav-item').forEach(button => button.addEventListener('click', () => switchView(button.dataset.view)));
document.querySelectorAll('[data-go]').forEach(button => button.addEventListener('click', () => switchView(button.dataset.go)));
document.getElementById('menuButton').addEventListener('click', () => document.querySelector('.sidebar').classList.toggle('open'));
document.getElementById('themeButton').addEventListener('click', () => document.body.classList.toggle('dark'));

document.getElementById('newInspection').addEventListener('click', () => openModal('inspectionModal'));
document.getElementById('addPartButton').addEventListener('click', () => openModal('partModal'));
document.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => closeModal(button.dataset.close)));
document.querySelectorAll('.modal-backdrop').forEach(backdrop => backdrop.addEventListener('click', event => { if(event.target === backdrop) closeModal(backdrop.id); }));

document.getElementById('vehicleType').addEventListener('change', renderComponents);
document.getElementById('componentList').addEventListener('change', calculateResult);
document.getElementById('inspectionSearch').addEventListener('input', event => renderInspections(document.getElementById('statusFilter').value, event.target.value));
document.getElementById('statusFilter').addEventListener('change', event => renderInspections(event.target.value, document.getElementById('inspectionSearch').value));
document.getElementById('inventorySearch').addEventListener('input', event => renderInventory(event.target.value));

document.getElementById('inspectionForm').addEventListener('submit', event => {
  event.preventDefault();
});

document.getElementById('partForm').addEventListener('submit', event => {
  event.preventDefault();
  parts.push({ code:document.getElementById('partCode').value.toUpperCase(), name:document.getElementById('partName').value, category:document.getElementById('partCategory').value, stock:Number(document.getElementById('partStock').value) });
  saveData(); renderInventory(document.getElementById('inventorySearch').value); closeModal('partModal'); event.target.reset(); showToast('Repuesto agregado al inventario');
});

const now = new Date();
document.getElementById('inspectionDate').value = now.toISOString().slice(0,10);
renderRecent(); renderInspections(); renderInventory(); renderComponents(); renderReports();