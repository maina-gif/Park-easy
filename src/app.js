import {
  MAX_SPOTS,
  calculateCharge,
  formatCurrency,
  formatDuration,
  formatPlate,
  getAvailability,
  normalizePlate,
} from './parking.js';

const STORAGE_KEY = 'estaciona-facil-state';
const initialState = { vehicles: [], history: [], revenue: 0 };
let state = loadState();
let toastTimer;

const $ = (selector) => document.querySelector(selector);
const entryForm = $('#entry-form');
const exitForm = $('#exit-form');

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved ? { ...initialState, ...saved } : structuredClone(initialState);
  } catch {
    return structuredClone(initialState);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function showMessage(selector, text, type = 'info') {
  const message = $(selector);
  message.textContent = text;
  message.className = `inline-message visible ${type}`;
}

function clearMessage(selector) {
  const message = $(selector);
  message.textContent = '';
  message.className = 'inline-message';
}

function showToast(text) {
  $('#toast-text').textContent = text;
  $('#toast').classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('#toast').classList.remove('show'), 3200);
}

function updateDate() {
  const formatted = new Intl.DateTimeFormat('pt-BR', { weekday: 'short', day: '2-digit', month: 'short' }).format(new Date());
  $('#current-date').textContent = formatted.replace('.', '').replace(/^./, (letter) => letter.toUpperCase());
}

function renderStats() {
  const { occupied, available } = getAvailability(state.vehicles);
  $('#available-spots').textContent = available;
  $('#occupied-spots').textContent = occupied;
  $('#lot-occupied').textContent = occupied;
  $('#shift-revenue').textContent = formatCurrency(state.revenue);
  $('#completed-count').textContent = `${state.history.filter((item) => item.kind === 'exit').length} saídas concluídas`;
  $('#availability-caption').textContent = `de ${MAX_SPOTS} vagas totais`;
  $('#availability-bar').style.width = `${(available / MAX_SPOTS) * 100}%`;
  $('#last-movement').textContent = state.history[0]?.plate || 'Nenhuma';
  $('#last-movement-time').textContent = state.history[0] ? state.history[0].label : 'aguardando operação';
}

function renderLot() {
  const occupiedPlates = new Set(state.vehicles.map((vehicle) => vehicle.plate));
  $('#parking-grid').innerHTML = Array.from({ length: MAX_SPOTS }, (_, index) => {
    const spot = `A${String(index + 1).padStart(2, '0')}`;
    const vehicle = state.vehicles[index];
    const isOccupied = Boolean(vehicle && occupiedPlates.has(vehicle.plate));
    return `<div class="parking-spot ${isOccupied ? 'occupied' : ''}" title="${isOccupied ? `Ocupada por ${vehicle.plate}` : 'Vaga disponível'}">${spot}</div>`;
  }).join('');
}

function renderHistory() {
  const list = $('#activity-list');
  $('#activity-count').textContent = `${state.history.length} registro${state.history.length === 1 ? '' : 's'}`;
  if (!state.history.length) {
    list.innerHTML = '<div class="empty-state"><span>⊙</span><p>Nenhuma movimentação registrada.</p><small>As entradas e saídas aparecerão aqui.</small></div>';
    return;
  }
  list.innerHTML = state.history.slice(0, 8).map((item) => `
    <div class="activity-item ${item.kind}">
      <div class="activity-icon">${item.kind === 'exit' ? '↗' : '＋'}</div>
      <div class="activity-info"><strong>${item.plate}</strong><small>${item.label} · ${item.vehicleType}</small></div>
      <span class="activity-price">${item.amount ? formatCurrency(item.amount) : 'Entrada'}</span>
    </div>`).join('');
}

function render() {
  renderStats();
  renderLot();
  renderHistory();
}

entryForm.addEventListener('submit', (event) => {
  event.preventDefault();
  clearMessage('#entry-message');
  const plate = normalizePlate($('#plate').value);
  const vehicleType = $('#vehicle-type').value;
  const availability = getAvailability(state.vehicles);

  if (plate.length < 6) {
    showMessage('#entry-message', 'Informe uma placa válida para continuar.', 'error');
    return;
  }
  if (availability.isFull) {
    showMessage('#entry-message', 'Estacionamento lotado. Não há vagas disponíveis.', 'error');
    showToast('Estacionamento lotado.');
    return;
  }
  if (state.vehicles.some((vehicle) => vehicle.plate === plate)) {
    showMessage('#entry-message', 'Este veículo já está registrado no estacionamento.', 'error');
    return;
  }

  const vehicle = { id: crypto.randomUUID(), plate, vehicleType, entryAt: Date.now() };
  state.vehicles.unshift(vehicle);
  state.history.unshift({ kind: 'entry', plate, vehicleType, label: `Entrada às ${new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}` });
  saveState();
  render();
  entryForm.reset();
  showMessage('#entry-message', `Entrada registrada. Vaga liberada para ${formatPlate(plate)}.`, 'success');
  showToast('Entrada registrada com sucesso.');
});

exitForm.addEventListener('submit', (event) => {
  event.preventDefault();
  clearMessage('#exit-message');
  const plate = normalizePlate($('#exit-plate').value);
  const paymentMethod = $('#payment-method').value;
  const vehicleIndex = state.vehicles.findIndex((vehicle) => vehicle.plate === plate);

  if (plate.length < 6) {
    showMessage('#exit-message', 'Informe a placa para localizar o veículo.', 'error');
    return;
  }
  if (vehicleIndex === -1) {
    showMessage('#exit-message', 'Veículo não encontrado. Verifique a placa informada.', 'error');
    return;
  }
  if (paymentMethod === 'recusado') {
    showMessage('#exit-message', 'Pagamento não autorizado. A saída continua bloqueada.', 'error');
    showToast('Pagamento não autorizado.');
    return;
  }

  const vehicle = state.vehicles[vehicleIndex];
  const charge = calculateCharge(vehicle.entryAt);
  state.vehicles.splice(vehicleIndex, 1);
  state.revenue += charge.amount;
  state.history.unshift({ kind: 'exit', plate, vehicleType: vehicle.vehicleType, amount: charge.amount, label: `Saída às ${new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}` });
  saveState();
  render();
  exitForm.reset();
  showMessage('#exit-message', `Saída liberada. ${formatDuration(charge.hours)} estacionado · total de ${formatCurrency(charge.amount)}.`, 'success');
  showToast('Pagamento aprovado. Saída liberada.');
});

$('#plate').addEventListener('input', (event) => { event.target.value = formatPlate(event.target.value); });
$('#exit-plate').addEventListener('input', (event) => { event.target.value = formatPlate(event.target.value); });
updateDate();
render();
