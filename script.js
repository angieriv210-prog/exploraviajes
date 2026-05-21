// datos
const heroImages = [
  'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&q=80&w=2000',
  'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=2000',
  'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&q=80&w=2000',
  'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=2000',
  'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&q=80&w=2000'
];

const hotelPackageImages = [
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1500',
  'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=1500',
  'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=1500',
  'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80&w=1500'
];

const destinations = [
  { id: 1, title: 'Cancún', subtitle: 'Playa, sol y diversión', location: 'Quintana Roo, México', price: 299, image: 'https://images.unsplash.com/photo-1552074284-5e88ef1aef18?auto=format&fit=crop&q=80&w=800', description: 'Disfruta de las playas de arena blanca, aguas cristalinas del Mar Caribe y la vibrante vida nocturna. Ideal para relajarse y vivir aventuras acuáticas inolvidables.' },
  { id: 2, title: 'Machu Picchu', subtitle: 'Historia y aventura', location: 'Cusco, Perú', price: 499, image: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&q=80&w=800', description: 'La antigua ciudadela inca ubicada en lo alto de los Andes peruanos, reconocida por su impresionante arquitectura de piedra y sus paisajes montañosos. Considerada una de las maravillas del mundo moderno.' },
  { id: 3, title: 'Islas Galápagos', subtitle: 'Santuario natural de evolución', location: 'Galápagos, Ecuador', price: 549, image: 'https://images.unsplash.com/photo-1551085254-e96b210db58a?auto=format&fit=crop&q=80&w=800', description: 'Explora el asombroso archipiélago donde el tiempo parece haberse detenido. Camina junto a tortugas gigantes prehistóricas, iguanas marinas y coloridos leones de mar en playas volcánicas de ensueño.' },
  { id: 4, title: 'Miami', subtitle: 'Compras y entretenimiento', location: 'Florida, EE. UU.', price: 399, image: 'https://images.unsplash.com/photo-1514214246283-d427a95c5d2f?auto=format&fit=crop&q=80&w=800', description: 'Experimenta la mezcla perfecta de hermosas playas, arte moderno en Wynwood, vida nocturna en South Beach y el mejor paraíso para ir de compras.' },
  { id: 5, title: 'París', subtitle: 'Romance y cultura', location: 'Isla de Francia, Francia', price: 899, image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=800', description: 'La Ciudad de la Luz te espera con la Torre Eiffel, el Museo del Louvre, románticos paseos por el Sena y una repostería inigualable.' },
  { id: 6, title: 'Tokio', subtitle: 'Modernidad y tradición', location: 'Región de Kantō, Japón', price: 1150, image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&q=80&w=800', description: 'Una metrópolis fascinante donde rascacielos iluminados con neón se entrelazan con templos históricos y tranquilos jardines zen.' },
  { id: 7, title: 'Roma', subtitle: 'Historia antigua', location: 'Lacio, Italia', price: 750, image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&q=80&w=800', description: 'Camina por las calles que albergaron al Imperio Romano. Descubre el Coliseo, el Panteón y disfruta de la mejor pizza y pasta del mundo.' },
  { id: 8, title: 'Nueva York', subtitle: 'La ciudad que nunca duerme', location: 'Nueva York, EE. UU.', price: 650, image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&q=80&w=800', description: 'Pasea por Central Park, deslúmbrate con las luces de Times Square y disfruta de espectáculos de Broadway en esta metrópolis icónica.' },
  { id: 9, title: 'Londres', subtitle: 'Elegancia clásica', location: 'Inglaterra, Reino Unido', price: 820, image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=2000', description: 'Visita el majestuoso Big Ben, el Palacio de Buckingham, sube al London Eye y disfruta de la rica historia y la diversidad cultural de la capital británica.' },
  { id: 10, title: 'Sídney', subtitle: 'Aventura y playas', location: 'Nueva Gales del Sur, Australia', price: 1200, image: 'https://images.unsplash.com/photo-1528072164453-f4e8ef0d475a?auto=format&fit=crop&q=80&w=800', description: 'Famosa por su impresionante Casa de la Ópera, el puente del puerto y playas ideales para surfear como Bondi Beach.' },
  { id: 11, title: 'Dubái', subtitle: 'Lujo y arquitectura', location: 'Emiratos Árabes Unidos', price: 980, image: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&q=80&w=2000', description: 'Un oasis de ultra-lujo en el desierto. Sorpréndete con el rascacielos Burj Khalifa, enormes centros comerciales e islas artificiales.' },
  { id: 12, title: 'Río de Janeiro', subtitle: 'Carnaval y naturaleza', location: 'Río de Janeiro, Brasil', price: 420, image: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&q=80&w=800', description: 'Relájate en Copacabana, sube para ver de cerca al Cristo Redentor y siente el vibrante ritmo de la samba en cada esquina.' },
  { id: 13, title: 'Ciudad del Cabo', subtitle: 'Paisajes increíbles', location: 'Cabo Occidental, Sudáfrica', price: 890, image: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&q=80&w=800', description: 'Ubicada a los pies de la imponente Table Mountain, ofrece espectaculares vistas al océano, viñedos de clase mundial and rica historia.' },
  { id: 14, title: 'Bali', subtitle: 'Paraíso tropical', location: 'Bali, Indonesia', price: 1050, image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=800', description: 'La isla de los dioses. Un lugar para encontrar la paz interior entre arrozales terrazados, templos milenarios y playas místicas.' },
  { id: 15, title: 'Santorini', subtitle: 'Vistas al mar Egeo', location: 'Islas Cícladas, Grecia', price: 950, image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&q=80&w=800', description: 'Famosa por sus idílicas casas blancas con cúpulas azules aferradas a los acantilados y por tener uno de los atardeceres más hermosos del mundo.' },
  { id: 16, title: 'Ámsterdam', subtitle: 'Canales y bicicletas', location: 'Holanda Septentrional, Países Bajos', price: 780, image: 'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?auto=format&fit=crop&q=80&w=800', description: 'Descubre su legado artístico, su elaborada red de canales y su estilo de vida relajado donde la bicicleta es la reina.' },
  { id: 17, title: 'Praga', subtitle: 'Arquitectura de cuento', location: 'Bohemia Central, República Checa', price: 640, image: 'https://images.unsplash.com/photo-1513805959324-96eb66ca8713?auto=format&fit=crop&q=80&w=800', description: 'La ciudad de las cien cúpulas te encantará con su Castillo milenario, el famoso Puente de Carlos y un casco antiguo que parece salido de un cuento.' },
  { id: 18, title: 'Bangkok', subtitle: 'Cultura y gastronomía', location: 'Tailandia Central, Tailandia', price: 920, image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&q=80&w=800', description: 'Una capital vibrante conocida por sus santuarios ornamentados y su activa vida en las calles, llena de aromas y comida callejera espectacular.' },
  { id: 19, title: 'Buenos Aires', subtitle: 'Tango y pasión', location: 'Buenos Aires, Argentina', price: 380, image: 'https://images.unsplash.com/photo-1589909202802-8f4aadce1849?auto=format&fit=crop&q=80&w=800', description: 'Disfruta de la arquitectura de estilo europeo, la intensa pasión por el fútbol y el tango, y los mejores cortes de carne asada del continente.' },
  { id: 20, title: 'Madrid', subtitle: 'Arte y tapas', location: 'Comunidad de Madrid, España', price: 690, image: 'https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&q=80&w=800', description: 'Pasea por el Parque del Retiro, visita el Museo del Prado y disfruta de tapas en los concurridos barrios madrileños.' }
];

const services = [
  { icon: '✈️', title: 'Vuelos', desc: 'Encuentra las mejores opciones de vuelo.' },
  { icon: '🏨', title: 'Hoteles', desc: 'Hospedajes para todos los gustos y presupuestos.' },
  { icon: '🗺️', title: 'Tours y actividades', desc: 'Vive experiencias inolvidables.' },
  { icon: '🛡️', title: 'Seguros de viaje', desc: 'Viaja tranquilo, nosotros te protegemos.' },
  { icon: '🎧', title: 'Atención 24/7', desc: 'Estamos contigo antes, durante y después de tu viaje.' },
  { icon: '📦', title: 'Paquetes Viajeros', desc: 'Las mejores combinaciones al mejor precio.' }
];

const addonPackagesData = {
  hotel: { id: 'hotel', title: 'Solo Hotel (4 Estrellas)', price: 150, icon: '🏨' },
  tour: { id: 'tour', title: 'Solo Tour & Actividades', price: 80, icon: '🗺️' },
  bundle: { id: 'bundle', title: 'Paquete Completo (Hotel + Tour)', price: 200, icon: '⛺' }
};

const countries = [
  { code: '+51', name: 'Perú', flag: '🇵🇪', length: 9, startDigits: ['9'] },
  { code: '+52', name: 'México', flag: '🇲🇽', length: 10 },
  { code: '+57', name: 'Colombia', flag: '🇨🇴', length: 10, startDigits: ['3'] },
  { code: '+54', name: 'Argentina', flag: '🇦🇷', length: 10 },
  { code: '+56', name: 'Chile', flag: '🇨🇱', length: 9, startDigits: ['9'] },
  { code: '+34', name: 'España', flag: '🇪🇸', length: 9, startDigits: ['6', '7'] },
  { code: '+1', name: 'EE. UU. / Canadá', flag: '🇺🇸', length: 10 },
  { code: '+55', name: 'Brasil', flag: '🇧🇷', length: 11 },
  { code: '+593', name: 'Ecuador', flag: '🇪🇨', length: 9, startDigits: ['9'] },
  { code: '+507', name: 'Panamá', flag: '🇵🇦', length: 8, startDigits: ['6'] }
];

// estado
const app = document.getElementById('app');

let state = {
  view: 'home',
  currentHero: 0,
  currentHotel: 0,
  selectedDest: null,
  searchParams: null,
  searchDraft: { destination: '', departureDate: '', returnDate: '', adults: 1, children: 0 },
  flightAvailabilityCache: JSON.parse(localStorage.getItem('flightAvailabilityCache') || '{}'),
  usersDb: JSON.parse(localStorage.getItem('usersDb') || '[]'),
  user: JSON.parse(localStorage.getItem('activeUser') || 'null'),
  bookings: JSON.parse(localStorage.getItem('bookings') || '[]').map(b => ({ ...b, date: new Date(b.date) })),
  cards: JSON.parse(localStorage.getItem('cards') || '[]'),
  authOpen: false,
  authTab: 'login',
  termsOpen: false,
  reclamacionesOpen: false,
  trabajaOpen: false,
  bookingOpen: false,
  bookingStep: 1,
  selectedAddon: 'none',
  suitcases: 1,
  extraWeight: 0,
  cardNumber: '',
  cardExp: '',
  latestBookingId: '',
  receiptData: null,
  mobileMenu: false,
  flights: [],
  suggestedDate: null,
  isFlightAvailable: true,
  chatbotOpen: false,
  chatMessages: [
    { role: 'assistant', text: '¡Hola! Soy Expli, tu guía personal de Explora Viajes. ¿Buscas playa, montaña o una ciudad histórica?' }
  ],
  chatInput: '',
  claimSubmitted: false,
  claimTicket: '',
  jobSubmitted: false,
  packageCode: '',
  packageMsg: '',
  lastMinuteDiscount: false,
  activeAccountTab: 'viajes'
};

function saveState() {
  localStorage.setItem('usersDb', JSON.stringify(state.usersDb));
  localStorage.setItem('activeUser', JSON.stringify(state.user));
  localStorage.setItem('bookings', JSON.stringify(state.bookings));
  localStorage.setItem('cards', JSON.stringify(state.cards));
  localStorage.setItem('flightAvailabilityCache', JSON.stringify(state.flightAvailabilityCache));
}

function setState(patch, shouldScroll = false) {
  // redibuja sin perder foco
  const active = document.activeElement;
  const activeId = active && active.id ? active.id : null;
  const cursorStart = active && typeof active.selectionStart === 'number' ? active.selectionStart : null;
  const cursorEnd = active && typeof active.selectionEnd === 'number' ? active.selectionEnd : null;

  state = { ...state, ...patch };
  saveState();
  render();

  if (activeId) {
    const restored = document.getElementById(activeId);
    if (restored) {
      restored.focus();
      if (cursorStart !== null && typeof restored.setSelectionRange === 'function') {
        const max = restored.value.length;
        restored.setSelectionRange(Math.min(cursorStart, max), Math.min(cursorEnd, max));
      }
    }
  }

  if (shouldScroll) window.scrollTo({ top: 0, behavior: 'smooth' });
}

function h(text) {
  return String(text ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function money(n) {
  return Number(n || 0).toFixed(2);
}

function todayISO() {
  return new Date().toISOString().split('T')[0];
}

function dateToISO(date) {
  return new Date(date).toISOString().split('T')[0];
}

function formatDate(date) {
  if (!date) return '';
  return new Date(date).toLocaleDateString('es-PE');
}

function parseMarkdownLite(text) {
  return h(text).replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>');
}

// validaciones
function checkCardStatus(num) {
  const cleanNum = String(num || '').replace(/\D/g, '');
  if (!cleanNum) return { logo: null, invalid: false, brand: '' };
  if (/^4/.test(cleanNum)) return { logo: 'https://img.icons8.com/color/48/000000/visa.png', invalid: false, brand: 'Visa' };
  if (/^5[1-5]/.test(cleanNum) || /^2(2[2-9][1-9]|[3-6][0-9]{2}|7[0-1][0-9]|720)/.test(cleanNum)) return { logo: 'https://img.icons8.com/color/48/000000/mastercard.png', invalid: false, brand: 'Mastercard' };
  if (/^3[47]/.test(cleanNum)) return { logo: 'https://img.icons8.com/color/48/000000/amex.png', invalid: false, brand: 'American Express' };
  if (/^6(?:011|5)/.test(cleanNum)) return { logo: 'https://img.icons8.com/color/48/000000/discover.png', invalid: false, brand: 'Discover' };
  if (/^5$/.test(cleanNum) || /^2$/.test(cleanNum) || /^3$/.test(cleanNum) || /^6(?:0|01)?$/.test(cleanNum)) {
    return { logo: null, invalid: false, brand: '' };
  }
  return { logo: null, invalid: true, brand: '' };
}

function validateCardExpiration(exp) {
  if (!/^\d{2}\/\d{2}$/.test(exp)) return false;
  const [mm, yy] = exp.split('/').map(Number);
  if (mm < 1 || mm > 12) return false;
  const now = new Date();
  const currentYearShort = Number(String(now.getFullYear()).slice(-2));
  const currentMonth = now.getMonth() + 1;
  if (yy < currentYearShort) return false;
  if (yy === currentYearShort && mm < currentMonth) return false;
  return true;
}

async function verifyDniReal(dniNum, enteredName) {
  // validación simple
  const normalize = (str) => String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z\s]/g, '')
    .trim();

  const mockDniDb = {
    '44444444': 'Juan Carlos Perez',
    '12345678': 'Jose Alberto Garcia',
    '87654321': 'Maria Elena Rodriguez'
  };

  if (mockDniDb[dniNum]) {
    const enteredWords = normalize(enteredName).split(/\s+/).filter(w => w.length > 1);
    const dbWords = normalize(mockDniDb[dniNum]).split(/\s+/).filter(w => w.length > 1);
    const matches = enteredWords.filter(w => dbWords.includes(w)).length;
    if (matches >= 1) return { success: true, realName: mockDniDb[dniNum] };
    return { success: false, error: `El nombre ingresado no coincide con el DNI de prueba (${mockDniDb[dniNum]}).` };
  }

  const namePattern = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ']+(\s+[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ']+)+$/;
  if (String(dniNum).length === 8 && namePattern.test(enteredName.trim())) {
    return { success: true, realName: enteredName.trim() };
  }

  return { success: false, error: 'Ingrese un DNI peruano de 8 dígitos y un nombre completo real.' };
}

// navegación
function navigateTo(view, sectionId = null) {
  setState({ view, mobileMenu: false }, true);
  if (sectionId) {
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  }
}

function openAuth(tab = 'login') {
  setState({ authOpen: true, authTab: tab });
}

function closeAuth() {
  setState({ authOpen: false });
}

function selectDestination(id) {
  const dest = destinations.find(d => d.id === Number(id));
  setState({ selectedDest: dest, view: 'detail' }, true);
}

function updateSearchDraft(field, value) {
  // guarda buscador
  state.searchDraft = { ...state.searchDraft, [field]: value };
}

function updateDepartureDate(input) {
  // ajusta regreso
  const value = input.value;
  updateSearchDraft('departureDate', value);
  const form = input.closest('form');
  const returnInput = form ? form.querySelector('[name="returnDate"]') : null;
  if (returnInput) {
    returnInput.min = value || todayISO();
    if (returnInput.value && value && new Date(returnInput.value) < new Date(value)) {
      returnInput.value = '';
      updateSearchDraft('returnDate', '');
    }
  }
}

function searchFlightsFromForm(form) {
  const data = new FormData(form);
  const destination = data.get('destination');
  const departureDate = data.get('departureDate');
  const returnDate = data.get('returnDate');
  const adults = Number(data.get('adults') || 1);
  const children = Number(data.get('children') || 0);

  if (!destination || !departureDate || !returnDate) {
    alert('Por favor, selecciona un destino y las fechas de ida y vuelta para buscar vuelos.');
    return false;
  }

  if (new Date(returnDate) < new Date(departureDate)) {
    alert('La fecha de regreso no puede ser anterior a la fecha de salida.');
    return false;
  }

  const params = {
    destination,
    departureDate: new Date(departureDate),
    returnDate: new Date(returnDate),
    adults,
    children
  };

  const draft = { destination, departureDate, returnDate, adults, children };
  state.searchDraft = draft;
  generateFlights(params);
  setState({ searchParams: params, searchDraft: draft, view: 'flights' }, true);
  return false;
}

function generateFlights(params) {
  const cacheKey = `${params.destination}_${dateToISO(params.departureDate)}_${dateToISO(params.returnDate)}`;
  const destData = destinations.find(d => d.title === params.destination);
  let availability = state.flightAvailabilityCache[cacheKey];

  if (typeof availability === 'undefined') {
    availability = Math.random() > 0.2;
    state.flightAvailabilityCache[cacheKey] = availability;
  }

  const airlines = ['Explora Air', 'AeroLatina', 'Global Wings', 'SkyConnect'];
  const basePrice = destData ? destData.price : 450;
  const generated = Array.from({ length: 4 }).map((_, i) => {
    const hour = 6 + (i * 4) + Math.floor(Math.random() * 3);
    const min = Math.floor(Math.random() * 60);
    const depTime = `${String(hour).padStart(2, '0')}:${String(min).padStart(2, '0')}`;
    const durationHours = 2 + Math.floor(Math.random() * 5);
    const arrHour = (hour + durationHours) % 24;
    const arrTime = `${String(arrHour).padStart(2, '0')}:${String(min).padStart(2, '0')}`;
    return {
      id: `FL-${Math.floor(1000 + Math.random() * 9000)}`,
      airline: airlines[Math.floor(Math.random() * airlines.length)],
      departureTime: depTime,
      arrivalTime: arrTime,
      duration: `${durationHours}h ${Math.floor(Math.random() * 60)}m`,
      price: basePrice + Math.floor(Math.random() * 120 - 40)
    };
  });

  let suggestedDate = null;
  if (!availability) {
    suggestedDate = new Date(params.departureDate);
    suggestedDate.setDate(suggestedDate.getDate() + 1);
  }

  state.flights = generated;
  state.isFlightAvailable = availability;
  state.suggestedDate = suggestedDate;
}

// acceso
async function handleAuthSubmit(form) {
  const data = new FormData(form);
  const email = String(data.get('email') || '').trim();
  const password = String(data.get('password') || '').trim();

  if (state.authTab === 'login') {
    const user = state.usersDb.find(u => u.email === email && u.password === password);
    if (!user) {
      document.getElementById('auth-error').textContent = 'Correo o contraseña incorrectos.';
      return false;
    }
    setState({ user: { name: user.name, email: user.email, dni: user.dni }, authOpen: false });
    return false;
  }

  const name = String(data.get('name') || '').trim();
  const dni = String(data.get('dni') || '').replace(/\D/g, '');

  if (state.usersDb.find(u => u.email === email)) {
    document.getElementById('auth-error').textContent = 'Este correo ya está registrado.';
    return false;
  }

  if (dni.length !== 8) {
    document.getElementById('auth-error').textContent = 'El DNI peruano debe tener exactamente 8 dígitos.';
    return false;
  }

  const check = await verifyDniReal(dni, name);
  if (!check.success) {
    document.getElementById('auth-error').textContent = check.error;
    return false;
  }

  const newUser = { name: check.realName || name, dni, email, password };
  state.usersDb.push(newUser);
  setState({ user: { name: newUser.name, email: newUser.email, dni }, authOpen: false });
  return false;
}

function logout() {
  setState({ user: null, activeAccountTab: 'viajes', view: 'home' }, true);
}

// reservas
const EXTRA_WEIGHT_PRICE = 15;

function getCurrentPriceData() {
  const dest = state.selectedDest;
  const addonPrice = state.selectedAddon !== 'none' ? addonPackagesData[state.selectedAddon].price * 0.75 : 0;
  const baggagePrice = Number(state.extraWeight || 0) * EXTRA_WEIGHT_PRICE;
  const subtotal = (dest ? dest.price : 0) + addonPrice + baggagePrice;
  const tax = subtotal * 0.16;
  const total = subtotal + tax;
  return { addonPrice, baggagePrice, subtotal, tax, total };
}

function updateCardPaymentUI() {
  // no pierde foco
  const cardStatus = checkCardStatus(state.cardNumber);
  const wrap = document.getElementById('cardInputWrap');
  const logo = document.getElementById('cardLogo');
  const error = document.getElementById('cardErrorInline');
  const payButton = document.getElementById('payButton');

  if (wrap) wrap.classList.toggle('invalid', cardStatus.invalid);
  if (logo) {
    logo.innerHTML = cardStatus.logo
      ? `<img src="${cardStatus.logo}" alt="${cardStatus.brand}">`
      : '💳';
  }
  if (error) {
    error.textContent = cardStatus.invalid ? 'Tarjeta no válida' : '';
    error.style.display = cardStatus.invalid ? 'block' : 'none';
  }
  if (payButton) payButton.disabled = cardStatus.invalid;
}

function updateBookingField(field, value) {
  if (field === 'cardNumber') {
    value = String(value).replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim().substring(0, 19);
    state.cardNumber = value;
    const input = document.getElementById('cardNumberInput');
    if (input && input.value !== value) input.value = value;
    updateCardPaymentUI();
    return;
  }

  if (field === 'cardExp') {
    value = String(value).replace(/\D/g, '');
    if (value.length >= 2) value = value.substring(0, 2) + '/' + value.substring(2, 4);
    state.cardExp = value;
    const input = document.getElementById('cardExpInput');
    if (input && input.value !== value) input.value = value;
    return;
  }

  if (field === 'extraWeight') value = Math.max(0, Number(value || 0));
  if (field === 'suitcases') value = Number(value || 0);
  setState({ [field]: value });
}

function openBooking() {
  if (!state.selectedDest) return;
  setState({
    bookingOpen: true,
    bookingStep: 1,
    selectedAddon: 'none',
    suitcases: 1,
    extraWeight: 0,
    cardNumber: '',
    cardExp: ''
  });
}

function closeBooking() {
  setState({ bookingOpen: false, bookingStep: 1 });
}

function submitPayment(form) {
  const data = new FormData(form);
  const formName = String(data.get('name') || '').trim();
  const formEmail = String(data.get('email') || '').trim();
  const phone = String(data.get('phone') || '').trim();
  const cvc = String(data.get('cvc') || '').replace(/\D/g, '');
  const status = checkCardStatus(state.cardNumber);

  if (status.invalid) {
    alert('Tarjeta no válida.');
    return false;
  }

  if (!validateCardExpiration(state.cardExp)) {
    alert('Expiración inválida o tarjeta vencida.');
    return false;
  }

  if (cvc.length < 3) {
    alert('Ingresa un CVC válido.');
    return false;
  }

  const price = getCurrentPriceData();
  const newId = 'RV-' + Math.floor(1000 + Math.random() * 9000);
  const booking = {
    id: newId,
    destination: state.selectedDest.title,
    date: new Date(Date.now() + 20 * 86400000),
    price: money(price.total),
    status: 'Activo',
    createdAt: Date.now(),
    addonType: state.selectedAddon,
    userEmail: state.user ? state.user.email : 'guest',
    customerName: formName,
    customerEmail: formEmail,
    phone
  };

  const cardInfo = checkCardStatus(state.cardNumber);
  const last4 = state.cardNumber.replace(/\D/g, '').slice(-4);
  if (last4 && !state.cards.find(c => c.last4 === last4 && c.userEmail === booking.userEmail)) {
    state.cards.push({
      id: Date.now(),
      brand: cardInfo.brand || 'Visa',
      last4,
      exp: state.cardExp,
      userEmail: booking.userEmail
    });
  }

  state.bookings.unshift(booking);
  state.receiptData = { booking, price, formName, formEmail };
  setState({ latestBookingId: newId, bookingStep: 3 });
  return false;
}

function cancelBooking(id) {
  const booking = state.bookings.find(b => b.id === id);
  if (!booking) return;
  const canCancel = Date.now() - Number(booking.createdAt) <= 4 * 60 * 60 * 1000;
  if (!canCancel) {
    alert('Ya pasaron las 4 horas. Esta reserva no es reembolsable.');
    return;
  }
  booking.status = 'Cancelado';
  setState({ bookings: state.bookings });
}

function removeCard(id) {
  setState({ cards: state.cards.filter(c => c.id !== Number(id)) });
}

// modales
function submitClaim(form) {
  const code = 'REC-' + Math.floor(100000 + Math.random() * 900000);
  setState({ claimSubmitted: true, claimTicket: code });
  return false;
}

function resetClaim() {
  setState({ reclamacionesOpen: false, claimSubmitted: false, claimTicket: '' });
}

function submitJob(form) {
  setState({ jobSubmitted: true });
  return false;
}

function resetJob() {
  setState({ trabajaOpen: false, jobSubmitted: false });
}

function validatePackageCode() {
  const code = state.packageCode.toUpperCase().trim();
  if (/^RV-\d{4}$/.test(code)) {
    setState({ lastMinuteDiscount: true, packageMsg: '¡ID Validado! Tienes 20% de descuento extra en estos paquetes.' });
  } else {
    setState({ lastMinuteDiscount: false, packageMsg: 'El código ingresado no es válido.' });
  }
}

function sendChatMessage(form) {
  const data = new FormData(form);
  const text = String(data.get('chat') || '').trim();
  if (!text) return false;

  state.chatMessages.push({ role: 'user', text });
  const lower = text.toLowerCase();
  let answer = 'Puedo ayudarte a elegir un destino. ¿Prefieres playa, ciudad, aventura o cultura?';

  if (lower.includes('playa') || lower.includes('mar')) {
    answer = 'Para playa te recomiendo Cancún, Bali, Santorini o Río de Janeiro. ¿Quieres algo relajado o con vida nocturna?';
  } else if (lower.includes('montaña') || lower.includes('historia') || lower.includes('ruinas')) {
    answer = 'Machu Picchu es ideal para historia y aventura. También Praga o Roma funcionan muy bien si quieres cultura.';
  } else if (lower.includes('barato') || lower.includes('económico')) {
    answer = 'Buenos Aires, Miami y Río suelen tener precios más accesibles en esta maqueta. Puedes revisar vuelos desde el buscador.';
  } else if (lower.includes('lujo') || lower.includes('hotel')) {
    answer = 'Dubái, Santorini y nuestros paquetes de hotel/tour son buenas opciones si buscas una experiencia más premium.';
  }

  state.chatMessages.push({ role: 'assistant', text: answer });
  setState({ chatInput: '' });
  setTimeout(() => {
    const box = document.querySelector('.chat-messages');
    if (box) box.scrollTop = box.scrollHeight;
  }, 50);
  return false;
}

// plantillas
function icon(name) {
  const icons = {
    mapPin: '📍',
    calendar: '📅',
    user: '👤',
    plane: '✈️',
    globe: '🌐',
    package: '📦',
    back: '←',
    check: '✓',
    close: '×',
    card: '💳',
    alert: '⚠️',
    logout: '↪',
    trash: '🗑️',
    bot: '🤖',
    book: '📖',
    heart: '♡',
    award: '🏅',
    briefcase: '💼',
    phone: '☎',
    star: '★',
    clock: '⏰',
    download: '⬇',
    qr: '▦'
  };
  return icons[name] || '';
}

function navbar() {
  return `
    <nav class="navbar no-print">
      <div class="nav-inner">
        <button class="brand" onclick="navigateTo('home')" aria-label="Ir al inicio">
          <img src="https://i.postimg.cc/BbSR9GrT/DISENO-WEB-ESTRUCTURA.png" alt="Explora Viajes">
        </button>

        <div class="desktop-nav">
          <button onclick="navigateTo('home')">Inicio</button>
          <button onclick="navigateTo('nosotros')">Nosotros</button>
          <button onclick="navigateTo('home','servicios')">Servicios</button>
          <button onclick="navigateTo('all')">${icon('globe')} Destinos</button>
          <button onclick="navigateTo('packages')">${icon('package')} Paquetes</button>
          ${
            state.user
              ? `<button class="login-pill solid" onclick="navigateTo('account')">${icon('user')} Mi Perfil</button>`
              : `<button class="login-pill" onclick="openAuth('login')">${icon('user')} Iniciar sesión</button>`
          }
        </div>

        <button class="mobile-trigger" onclick="setState({mobileMenu: !state.mobileMenu})" aria-label="Abrir menú">
          ${state.mobileMenu ? '×' : '☰'}
        </button>
      </div>

      ${state.mobileMenu ? `
        <div class="mobile-menu">
          <button onclick="navigateTo('home')">Inicio</button>
          <button onclick="navigateTo('nosotros')">Nosotros</button>
          <button onclick="navigateTo('home','servicios')">Servicios</button>
          <button onclick="navigateTo('all')">${icon('globe')} Destinos</button>
          <button onclick="navigateTo('packages')">${icon('package')} Paquetes</button>
          ${
            state.user
              ? `<button class="solid" onclick="navigateTo('account')">${icon('user')} Mi Perfil</button>`
              : `<button onclick="openAuth('login')">${icon('user')} Iniciar sesión</button>`
          }
        </div>
      ` : ''}
    </nav>
  `;
}

function searchBar() {
  const draft = state.searchDraft || {};
  const dep = draft.departureDate || (state.searchParams ? dateToISO(state.searchParams.departureDate) : '');
  const ret = draft.returnDate || (state.searchParams ? dateToISO(state.searchParams.returnDate) : '');
  const destValue = draft.destination || (state.searchParams ? state.searchParams.destination : '');
  const adults = draft.adults || (state.searchParams ? state.searchParams.adults : 1);
  const children = typeof draft.children !== 'undefined' ? draft.children : (state.searchParams ? state.searchParams.children : 0);

  return `
    <form class="search-card" onsubmit="return searchFlightsFromForm(this)">
      <!-- buscador -->
      <div class="form-group">
        <label>Destino</label>
        <div class="input-icon">${icon('mapPin')}
          <select name="destination" required onchange="updateSearchDraft('destination',this.value)">
            <option value="">¿A dónde quieres ir?</option>
            ${destinations.map(d => `<option value="${h(d.title)}" ${destValue === d.title ? 'selected' : ''}>${h(d.title)} - ${h(d.location)}</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="form-group">
        <label>Fecha de salida</label>
        <div class="input-icon">${icon('calendar')}
          <input type="date" name="departureDate" min="${todayISO()}" value="${dep}" required onchange="updateDepartureDate(this)">
        </div>
      </div>

      <div class="form-group">
        <label>Fecha de regreso</label>
        <div class="input-icon">${icon('calendar')}
          <input type="date" name="returnDate" min="${dep || todayISO()}" value="${ret}" required onchange="updateSearchDraft('returnDate',this.value)">
        </div>
      </div>

      <div class="form-group travelers-group">
        <label>Viajeros</label>
        <div class="travelers-grid">
          <div class="traveler-box">
            <span>Adultos</span>
            <input type="number" name="adults" min="1" value="${adults}" oninput="updateSearchDraft('adults',Number(this.value || 1))">
          </div>
          <div class="traveler-box">
            <span>Niños</span>
            <input type="number" name="children" min="0" value="${children}" oninput="updateSearchDraft('children',Number(this.value || 0))">
          </div>
        </div>
      </div>

      <button class="search-button" type="submit">Buscar</button>
    </form>
  `;
}

function destinationCard(dest) {
  return `
    <article class="destination-card" onclick="selectDestination(${dest.id})">
      <div class="dest-img">
        <img src="${h(dest.image)}" alt="${h(dest.title)}">
        <div class="overlay"><span>Ver más</span></div>
      </div>
      <div class="dest-content">
        <h4>${h(dest.title)}</h4>
        <p>${h(dest.subtitle)}</p>
        <small>Desde</small>
        <strong>$${h(dest.price)} USD</strong>
      </div>
    </article>
  `;
}

function homeView() {
  return `
    <section class="home fade">
      <div class="hero">
        ${heroImages.map((img, idx) => `
          <div class="hero-slide ${idx === state.currentHero ? 'active' : ''}" data-hero-slide="${idx}">
            <img src="${img}" alt="Destino ${idx + 1}">
          </div>
        `).join('')}
        <div class="hero-content">
          <h1>Descubre tu <br>próxima aventura</h1>
          <p>Viajes increíbles a los mejores destinos con la mejor atención y al mejor precio del mercado.</p>
          ${
            state.user
              ? `<button class="hero-btn" onclick="navigateTo('all')">¡Explora con nosotros!</button>`
              : `<button class="hero-btn" onclick="openAuth('register')">¡Regístrate!</button>`
          }
        </div>
        <div class="hero-dots">
          ${heroImages.map((_, idx) => `<button class="${idx === state.currentHero ? 'active' : ''}" data-hero-dot="${idx}" onclick="setHeroImage(${idx})"></button>`).join('')}
        </div>
      </div>

      <div class="sticky-search">
        ${searchBar()}
      </div>

      <section class="section container">
        <div class="section-head">
          <h2>Destinos populares</h2>
          <button onclick="navigateTo('all')">Ver todos</button>
        </div>
        <div class="cards-grid four">
          ${destinations.slice(0, 4).map(destinationCard).join('')}
        </div>
      </section>

      <section id="servicios" class="services-section">
        <div class="container center">
          <h2 class="underlined">Nuestros servicios</h2>
          <div class="services-grid">
            ${services.map(s => `
              <div class="service-card">
                <div class="service-icon">${s.icon}</div>
                <h3>${h(s.title)}</h3>
                <p>${h(s.desc)}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <section class="section container">
        <h2 class="section-title">Ofertas destacadas</h2>
        <div class="offers-grid">
          <div class="offer-card blue" onclick="navigateTo('all')">
            <img src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&q=80&w=1200" alt="Playa">
            <div>
              <span class="round-icon">%</span>
              <h3>Verano 2026</h3>
              <p>Hasta 30% de descuentos en destinos de playa con nuestros vuelos exclusivos.</p>
              <button>Ver vuelos</button>
            </div>
          </div>
          <div class="offer-card green" onclick="navigateTo('packages')">
            <img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=1200" alt="Hotel">
            <div>
              <span class="round-icon">⛺</span>
              <h3>Agrega tu Hotel / Tour</h3>
              <p>¿Ya viajaste con nosotros? Añade hospedaje o tours a cualquier viaje con un <strong>25% de descuento exclusivo</strong>.</p>
              <button>Ver paquetes</button>
            </div>
          </div>
        </div>
      </section>
    </section>
  `;
}

function nosotrosView() {
  return `
    <section class="page fade">
      <div class="page-hero">
        <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2000" alt="Cordillera">
        <div>
          <button class="back-btn light" onclick="navigateTo('home')">${icon('back')} Volver al inicio</button>
          <h1>Nosotros</h1>
          <p>Conoce más sobre nuestra pasión por viajar</p>
        </div>
      </div>

      <div class="container about">
        <div class="about-grid">
          <div>
            <span class="tag">Nuestra Identidad</span>
            <h2>Explora Viajes</h2>
            <blockquote>"Porque creemos que viajar no solo significa conocer lugares, sino vivir experiencias que permanecen para siempre."</blockquote>
          </div>
          <div class="photo-grid">
            <img src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&q=80&w=600" alt="Excursionistas">
            <img src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=600" alt="Hospedaje">
          </div>
        </div>

        <div class="mission-grid">
          <div class="info-box">
            <div class="box-icon">🌐</div>
            <h3>Misión</h3>
            <p>Brindar a las personas una plataforma confiable e inspiradora donde puedan descubrir hoteles, restaurantes y experiencias únicas en el Perú, haciendo de cada viaje algo inolvidable.</p>
          </div>
          <div class="info-box">
            <div class="box-icon blue">✨</div>
            <h3>Visión</h3>
            <p>Convertirnos en la plataforma turística de referencia en el Perú, conectando viajeros con experiencias auténticas y memorables en cada destino.</p>
          </div>
        </div>

        <div class="values">
          <h2>Nuestros Valores</h2>
          <div class="values-grid">
            ${[
              ['♡','Honestidad'],
              ['🛡️','Seguridad'],
              ['🏅','Calidad'],
              ['✨','Pasión'],
              ['💼','Profesionalismo']
            ].map(v => `
              <div>
                <span>${v[0]}</span>
                <strong>${v[1]}</strong>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="quote-banner">
          <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1200" alt="Atardecer">
          <p>"Cada destino guarda una historia esperando ser descubierta."</p>
        </div>
      </div>
    </section>
  `;
}

function allDestinationsView() {
  return `
    <section class="list-page fade">
      <div class="blue-strip"></div>
      <div class="container top-search">
        <div class="list-head">
          <button class="back-btn light" onclick="navigateTo('home')">${icon('back')} Volver al inicio</button>
          <h1>Todos los Destinos</h1>
        </div>
        ${searchBar()}
      </div>

      <div class="container section">
        <div class="cards-grid four">
          ${destinations.map(destinationCard).join('')}
        </div>
      </div>
    </section>
  `;
}

function flightsView() {
  if (!state.searchParams) return allDestinationsView();
  const params = state.searchParams;
  const titleDate = `${formatDate(params.departureDate)} - ${formatDate(params.returnDate)}`;

  return `
    <section class="list-page fade">
      <div class="blue-strip"></div>
      <div class="container flights-container">
        <button class="back-btn light" onclick="navigateTo('home')">${icon('back')} Volver al buscador</button>

        <div class="summary-card">
          <div class="summary-icon">🛫</div>
          <div>
            <h1>Vuelos a ${h(params.destination)}</h1>
            <p>${h(titleDate)} • ${params.adults + params.children} Viajeros</p>
          </div>
        </div>

        ${!state.isFlightAvailable ? `
          <div class="alert-box">
            <strong>¡Vuelos Agotados!</strong>
            <p>No hay disponibilidad para el ${formatDate(params.departureDate)}. Te mostramos opciones cercanas para el <b>${formatDate(state.suggestedDate)}</b>.</p>
          </div>
        ` : ''}

        <h2 class="mini-title">${state.isFlightAvailable ? 'Vuelos Disponibles' : `Vuelos Alternativos (${formatDate(state.suggestedDate)})`}</h2>

        <div class="flights-list">
          ${state.flights.map(f => `
            <article class="flight-card">
              <div class="airline">
                <span>✈️</span>
                <div>
                  <strong>${h(f.airline)}</strong>
                  <small>Vuelo ${h(f.id)}</small>
                </div>
              </div>
              <div class="flight-route">
                <div><b>${h(f.departureTime)}</b><small>Origen</small></div>
                <div class="route-line"><small>${h(f.duration)}</small><span></span><small>Directo</small></div>
                <div><b>${h(f.arrivalTime)}</b><small>Destino</small></div>
              </div>
              <div class="flight-price">
                <small>Precio por pasajero</small>
                <strong>$${h(f.price)}</strong>
                <button onclick="selectDestination(destinations.find(d=>d.title==='${h(params.destination)}').id)">Seleccionar</button>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

function packagesView() {
  const hasDiscount = state.bookings.filter(b => b.userEmail === (state.user ? state.user.email : 'guest')).length > 0;
  const finalMultiplier = state.lastMinuteDiscount ? 0.8 : (hasDiscount ? 0.75 : 1);

  return `
    <section class="page fade">
      <div class="page-hero packages-hero">
        ${hotelPackageImages.map((img, idx) => `
          <img class="${idx === state.currentHotel ? 'active' : ''}" data-hotel-slide="${idx}" src="${img}" alt="Hotel">
        `).join('')}
        <div>
          <button class="back-btn light" onclick="navigateTo('home')">${icon('back')} Volver al inicio</button>
          <h1>Hospedajes & Experiencias de Lujo</h1>
          <p>Explora las estancias hoteleras de 4 y 5 estrellas mejor valoradas del mundo.</p>
        </div>
      </div>

      <div class="container packages-content">
        ${hasDiscount && !state.lastMinuteDiscount ? `<div class="discount-pill">¡Felicidades! Tienes 25% de descuento activado por ser cliente.</div>` : ''}

        <div class="code-box">
          <div>
            <h3>${icon('clock')} Paquetes de Última Hora</h3>
            <p>Ingresa el ID de tu vuelo (Ej. RV-1234) para obtener un <strong>20% de descuento</strong> adicional.</p>
          </div>
          <div>
            <div class="inline-form">
              <input value="${h(state.packageCode)}" oninput="setState({packageCode:this.value})" placeholder="RV-XXXX">
              <button onclick="validatePackageCode()">Validar</button>
            </div>
            ${state.packageMsg ? `<small class="${state.lastMinuteDiscount ? 'ok' : 'bad'}">${h(state.packageMsg)}</small>` : ''}
          </div>
        </div>

        <div class="cards-grid three">
          ${Object.values(addonPackagesData).map(pkg => {
            const finalPrice = pkg.price * finalMultiplier;
            return `
              <article class="package-card">
                <div class="package-icon">${pkg.icon}</div>
                <h3>${h(pkg.title)}</h3>
                <p>${pkg.id === 'hotel' ? 'Solo alojamiento premium de primera categoría.' : pkg.id === 'tour' ? 'Excursiones completas guiadas y organizadas.' : 'La combinación perfecta de hospedaje y aventuras garantizadas.'}</p>
                <div class="price-box">
                  <small>Precio por día/persona</small>
                  <strong>$${money(finalPrice)} <span>USD</span></strong>
                  ${(hasDiscount || state.lastMinuteDiscount) ? `<del>$${pkg.price} USD precio regular</del>` : ''}
                </div>
                <button>Reservar Independiente</button>
              </article>
            `;
          }).join('')}
        </div>

        <div class="notice">
          <span>🛡️</span>
          <div>
            <h4>Sobre la contratación separada</h4>
            <p>Al reservar nuestros paquetes de manera independiente, tú eres el encargado de coordinar que las fechas del hotel/tour coincidan con los vuelos que adquiriste con otras empresas.</p>
          </div>
        </div>
      </div>
    </section>
  `;
}

function detailView() {
  const dest = state.selectedDest;
  if (!dest) return homeView();

  return `
    <section class="detail-page fade">
      <div class="blue-strip"></div>
      <div class="container detail-top">
        <button class="back-btn" onclick="navigateTo('all')">${icon('back')} Volver a los destinos</button>
      </div>

      <div class="container detail-grid">
        <article class="detail-main">
          <div class="detail-image">
            <img src="${h(dest.image)}" alt="${h(dest.title)}">
            <span>Destino Exclusivo</span>
          </div>
          <div class="detail-body">
            <h1>${h(dest.title)}</h1>
            <p class="location">${icon('mapPin')} ${h(dest.location)}</p>
            <hr>
            <h2>Acerca de este destino</h2>
            <p>${h(dest.description)}</p>
          </div>
        </article>

        <aside class="price-panel">
          <small>Precio del paquete</small>
          <p>Desde <strong>$${h(dest.price)}</strong> <b>USD</b></p>
          <span>por persona</span>
          <h3>¿Qué incluye el vuelo?</h3>
          <ul>
            <li>${icon('check')} Vuelo programado de ida y vuelta</li>
            <li>${icon('check')} Equipaje de mano</li>
            <li>${icon('check')} Atención en aeropuerto</li>
          </ul>
          <button onclick="openBooking()">Reservar ahora</button>
        </aside>
      </div>
    </section>
  `;
}

function accountView() {
  if (!state.user) {
    return `
      <section class="login-required">
        <div>
          <span>👤</span>
          <h1>Inicia sesión para ver tu perfil</h1>
          <button onclick="openAuth('login')">Iniciar Sesión</button>
        </div>
      </section>
    `;
  }

  const email = state.user.email;
  const userBookings = state.bookings.filter(b => b.userEmail === email);
  const userCards = state.cards.filter(c => c.userEmail === email);

  return `
    <section class="account-page fade">
      <div class="blue-strip"></div>
      <div class="container account-container">
        <button class="back-btn light" onclick="navigateTo('home')">${icon('back')} Volver al inicio</button>

        <div class="account-grid">
          <aside class="profile-card">
            <div class="avatar">👤</div>
            <h2>${h(state.user.name)}</h2>
            <p>DNI: ${h(state.user.dni)}</p>
            <small>${h(state.user.email)}</small>
            <hr>
            <button class="${state.activeAccountTab === 'viajes' ? 'active' : ''}" onclick="setState({activeAccountTab:'viajes'})">✈️ Mis Viajes</button>
            <button class="${state.activeAccountTab === 'tarjetas' ? 'active' : ''}" onclick="setState({activeAccountTab:'tarjetas'})">💳 Mis Tarjetas</button>
            <button class="danger" onclick="logout()">↪ Cerrar Sesión</button>
          </aside>

          <main class="account-main">
            ${
              state.activeAccountTab === 'viajes'
              ? `
                <div class="panel">
                  <h2>Historial de Reservas</h2>
                  ${userBookings.length === 0 ? `<p class="empty">No tienes viajes registrados aún.</p>` : userBookings.map(booking => {
                    const canCancel = booking.status === 'Activo' && (Date.now() - Number(booking.createdAt) <= 4 * 60 * 60 * 1000);
                    const tooLate = booking.status === 'Activo' && !canCancel;
                    return `
                      <article class="booking-row">
                        <div class="booking-info">
                          <span>🗺️</span>
                          <div>
                            <small>Reserva #${h(booking.id)}</small>
                            <h3>${h(booking.destination)}</h3>
                            <p>Salida: <b>${formatDate(booking.date)}</b></p>
                            ${booking.addonType && booking.addonType !== 'none' ? `<em>Incluye: ${h(addonPackagesData[booking.addonType].title)}</em>` : ''}
                          </div>
                        </div>
                        <div class="booking-actions">
                          <strong>$${h(booking.price)} USD</strong>
                          <span class="status ${h(booking.status).toLowerCase()}">${h(booking.status)}</span>
                          ${canCancel ? `<button onclick="cancelBooking('${h(booking.id)}')">× Cancelar Viaje</button>` : ''}
                          ${tooLate ? `<small>⚠ Pasadas 4 hrs. No reembolsable.</small>` : ''}
                        </div>
                      </article>
                    `;
                  }).join('')}
                </div>
              `
              : `
                <div class="panel">
                  <h2>Mis Tarjetas</h2>
                  ${userCards.length === 0 ? `<p class="empty">No tienes tarjetas guardadas.</p>` : `
                    <div class="cards-grid two">
                      ${userCards.map(card => `
                        <article class="saved-card">
                          <button onclick="removeCard(${card.id})">🗑️</button>
                          <b>${h(card.brand)}</b>
                          <p>**** **** **** ${h(card.last4)}</p>
                          <small>Exp: ${h(card.exp)}</small>
                        </article>
                      `).join('')}
                    </div>
                  `}
                </div>
              `
            }
          </main>
        </div>
      </div>
    </section>
  `;
}

function footer() {
  return `
    <footer class="footer no-print">
      <div class="container footer-grid">
        <div>
          <h4>Contáctanos en</h4>
          <b>Teléfono</b>
          <p>+51 987 654 321</p>
          <b>Redes sociales</b>
          <div class="socials">
            <a class="social-whatsapp" href="https://wa.me/51987654321" title="WhatsApp" aria-label="WhatsApp">
              <svg viewBox="0 0 24 24"><path d="M20 11.7a8.1 8.1 0 0 1-11.9 7.1L4 20l1.3-4A8.1 8.1 0 1 1 20 11.7Z"/><path d="M9.1 8.2c.2-.5.4-.5.7-.5h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4 0 .5l-.4.5c-.1.1-.2.3-.1.5.4.8 1.1 1.6 2.1 2.1.2.1.4.1.5 0l.6-.7c.1-.1.3-.2.5-.1l1.8.8c.3.1.4.3.4.5-.1.8-.7 1.5-1.5 1.6-1 .1-2.6-.3-4.3-1.7-1.9-1.6-3-3.6-3.1-4.7 0-.4.3-.8.6-.9Z"/></svg>
            </a>
            <a class="social-facebook" href="#" title="Facebook" aria-label="Facebook">f</a>
            <a class="social-instagram" href="#" title="Instagram" aria-label="Instagram">
              <svg viewBox="0 0 24 24"><rect x="5" y="5" width="14" height="14" rx="4"/><circle cx="12" cy="12" r="3.2"/><circle cx="16.5" cy="7.6" r=".8"/></svg>
            </a>
            <a class="social-tiktok" href="#" title="TikTok" aria-label="TikTok">
              <svg viewBox="0 0 24 24"><path d="M10 19a4 4 0 1 1 4-4V5c1.1 2.2 2.4 3.4 5 3.7"/></svg>
            </a>
          </div>
        </div>

        <div>
          <b>Dirección</b>
          <p>Av Siempre Viva 123, Cusco, Perú</p>
          <b>Horario de atención</b>
          <p>Lunes a Viernes<br>6:00 a.m - 10:00 p.m</p>
        </div>

        <div>
          <b>Soporte de ayuda</b>
          <button onclick="setState({trabajaOpen:true})">Trabaja con nosotros</button>
          <button onclick="setState({reclamacionesOpen:true})">Libro de Reclamaciones 📖</button>
        </div>
      </div>
      <div class="copyright">ExploraViajes - 2026 Derechos Reservados.</div>
    </footer>
  `;
}

function floatingTools() {
  return `
    <div class="whatsapp no-print">
      <a href="https://wa.me/51945468493" target="_blank" rel="noopener noreferrer">
        <img src="https://i.postimg.cc/Pr5tWbvM/vecteezy-whatsapp-logo-png-whatsapp-icon-png-whatsapp-transparent-18930748.png" alt="WhatsApp">
      </a>
    </div>

    <div class="chatbot no-print">
      ${state.chatbotOpen ? `
        <div class="chat-window">
          <header>
            <div><span>🤖</span><div><b>Expli</b><small>Asesor de Viajes Inteligente</small></div></div>
            <button onclick="setState({chatbotOpen:false})">×</button>
          </header>
          <div class="chat-messages">
            ${state.chatMessages.map(m => `
              <div class="chat-line ${m.role}">
                <p>${parseMarkdownLite(m.text)}</p>
              </div>
            `).join('')}
          </div>
          <form class="chat-form" onsubmit="return sendChatMessage(this)">
            <input name="chat" placeholder="Pregúntale a Expli o pídele sugerencias...">
            <button>➤</button>
          </form>
        </div>
      ` : `
        <button class="chat-toggle" onclick="setState({chatbotOpen:true})">🤖</button>
      `}
    </div>
  `;
}

function authModal() {
  if (!state.authOpen) return '';
  const isLogin = state.authTab === 'login';

  return `
    <div class="modal-layer no-print">
      <div class="auth-modal">
        <button class="modal-close" onclick="closeAuth()">×</button>
        <div class="auth-left">
          <img src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=1000" alt="Aventura">
          <div>
            <h2>Tu pasaporte a <br>momentos memorables</h2>
            <p>Únete a nuestra comunidad de viajeros para guardar reservas, revisar tu perfil y acceder a ofertas.</p>
          </div>
        </div>

        <div class="auth-right">
          <h2>${isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'}</h2>
          <p>${isLogin ? '¡Bienvenido viajero! Introduce tus datos para continuar.' : 'Introduce tus datos reales para registrar tu cuenta.'}</p>
          <div id="auth-error" class="form-error"></div>

          <form onsubmit="handleAuthSubmit(this); return false;">
            ${!isLogin ? `
              <label>Nombre Completo (como en DNI)</label>
              <input name="name" type="text" required placeholder="Ej. Juan Carlos Pérez" oninput="this.value=this.value.replace(/[0-9]/g,'')">
              <label>DNI</label>
              <input name="dni" type="text" maxlength="8" required placeholder="DNI de 8 dígitos" oninput="this.value=this.value.replace(/\\D/g,'')">
            ` : ''}

            <label>Email</label>
            <input name="email" type="email" required placeholder="correo@ejemplo.com">
            <label>Contraseña</label>
            <input name="password" type="password" required placeholder="••••••••">
            <button>${isLogin ? 'Entrar' : 'Registrarme'}</button>
          </form>

          <p class="switch-auth">
            ${isLogin ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}
            <button onclick="setState({authTab:'${isLogin ? 'register' : 'login'}'})">${isLogin ? 'Regístrate aquí' : 'Inicia Sesión'}</button>
          </p>
        </div>
      </div>
    </div>
  `;
}

function termsModal() {
  if (!state.termsOpen) return '';
  return `
    <div class="modal-layer no-print">
      <div class="simple-modal">
        <button class="modal-close" onclick="setState({termsOpen:false})">×</button>
        <h2>Términos y Condiciones Generales</h2>
        <section>
          <h3>1. Aceptación de los Términos</h3>
          <p>Al utilizar los servicios de Explora Viajes, usted acepta expresamente los presentes Términos y Condiciones.</p>
        </section>
        <section>
          <h3>2. Política de Cancelación (Regla de las 4 Horas)</h3>
          <p>Todo usuario puede cancelar su reserva sin penalización y obtener reembolso completo únicamente si la cancelación se realiza dentro de las cuatro horas posteriores a la confirmación.</p>
        </section>
        <section>
          <h3>3. Exención de Responsabilidad</h3>
          <p>Explora Viajes actúa como intermediario entre el cliente y proveedores finales como aerolíneas, hoteles y operadores turísticos.</p>
        </section>
        <button class="primary" onclick="setState({termsOpen:false})">Entendido y Cerrar</button>
      </div>
    </div>
  `;
}

function reclamacionesModal() {
  if (!state.reclamacionesOpen) return '';
  return `
    <div class="modal-layer no-print">
      <div class="simple-modal">
        <button class="modal-close" onclick="resetClaim()">×</button>
        ${!state.claimSubmitted ? `
          <form onsubmit="return submitClaim(this)">
            <div class="center">
              <div class="big-icon">📄</div>
              <h2>Libro de Reclamaciones</h2>
              <p>Conforme al Código de Protección y Defensa del Consumidor de Perú.</p>
            </div>
            <label>Nombre Completo</label>
            <input required type="text" oninput="this.value=this.value.replace(/[0-9]/g,'')" placeholder="Nombres y Apellidos">
            <div class="split">
              <div><label>DNI / Pasaporte</label><input required maxlength="8" oninput="this.value=this.value.replace(/\\D/g,'')" placeholder="Documento"></div>
              <div><label>Teléfono</label><input required type="tel" placeholder="Número de contacto"></div>
            </div>
            <label>Email</label>
            <input required type="email" placeholder="correo@ejemplo.com">
            <label>Tipo de Reclamación</label>
            <div class="radio-row">
              <label><input type="radio" name="claim_type" checked> Reclamo</label>
              <label><input type="radio" name="claim_type"> Queja</label>
            </div>
            <label>Detalle del Reclamo/Queja</label>
            <textarea required rows="4" placeholder="Describe detalladamente lo ocurrido..."></textarea>
            <button class="primary">Enviar Reclamo</button>
          </form>
        ` : `
          <div class="success-box">
            <div class="success-icon">✓</div>
            <h2>Reclamo Registrado</h2>
            <p>Hemos recibido tu solicitud. Te responderemos en un plazo máximo de 15 días hábiles.</p>
            <div class="ticket">${h(state.claimTicket)}</div>
            <button class="primary" onclick="resetClaim()">Aceptar</button>
          </div>
        `}
      </div>
    </div>
  `;
}

function trabajaModal() {
  if (!state.trabajaOpen) return '';
  return `
    <div class="modal-layer no-print">
      <div class="simple-modal wide">
        <button class="modal-close" onclick="resetJob()">×</button>
        ${!state.jobSubmitted ? `
          <form onsubmit="return submitJob(this)">
            <div class="center">
              <div class="big-icon">💼</div>
              <h2>Trabaja con Nosotros</h2>
              <p>Buscamos personas apasionadas, competentes y con ganas de crecer.</p>
            </div>

            <div class="benefits">
              <div>
                <h4>★ ¿Qué ofrecemos?</h4>
                <ul><li>Excelente clima laboral</li><li>Modalidad híbrida flexible</li><li>Capacitación turística constante</li></ul>
              </div>
              <div>
                <h4>🏅 Beneficios Top</h4>
                <ul><li>Seguro de salud</li><li>Línea de carrera</li><li>Bonos de ventas en USD</li></ul>
              </div>
            </div>

            <div class="split">
              <div><label>Nombre Completo</label><input required oninput="this.value=this.value.replace(/[0-9]/g,'')" placeholder="Nombres y Apellidos"></div>
              <div><label>Correo Electrónico</label><input required type="email" placeholder="correo@ejemplo.com"></div>
            </div>

            <div class="split">
              <div>
                <label>Puesto de Interés</label>
                <select><option>Asesor de Viajes Senior</option><option>Especialista en Atención al Cliente</option><option>Creador de Contenido Turístico</option><option>Coordinador de Alianzas Hoteleras</option></select>
              </div>
              <div>
                <label>Experiencia en Turismo</label>
                <select><option>Sin experiencia</option><option>Menos de 1 año</option><option>1-3 años</option><option>Más de 3 años</option></select>
              </div>
            </div>

            <label>¿Por qué quieres ser parte de Explora Viajes?</label>
            <textarea required rows="3" maxlength="400" placeholder="Cuéntanos brevemente qué te motiva..."></textarea>
            <label class="check-line"><input type="checkbox" required> Confirmo que los datos ingresados son verídicos.</label>
            <button class="primary">Postular Ahora</button>
          </form>
        ` : `
          <div class="success-box">
            <div class="success-icon">✓</div>
            <h2>¡Candidatura Recibida con Éxito!</h2>
            <p>Nuestro equipo evaluará tu perfil y responderá vía correo en 3-5 días hábiles.</p>
            <button class="primary" onclick="resetJob()">Aceptar</button>
          </div>
        `}
      </div>
    </div>
  `;
}

function bookingModal() {
  if (!state.bookingOpen || !state.selectedDest) return '';
  const dest = state.selectedDest;
  const price = getCurrentPriceData();
  const cardStatus = checkCardStatus(state.cardNumber);
  const currentUserName = state.user ? state.user.name : '';
  const currentUserEmail = state.user ? state.user.email : '';

  return `
    <div class="modal-layer no-print">
      <div class="booking-modal">
        ${state.bookingStep !== 3 ? `<button class="modal-close" onclick="closeBooking()">×</button>` : ''}

        ${state.bookingStep === 1 ? `
          <div>
            <h2>Confirma tu reserva</h2>
            <div class="booking-dest">
              <span>✈️</span>
              <div><b>Vuelo a ${h(dest.title)}</b><small>Precio base: $${h(dest.price)} USD</small></div>
            </div>

            <h3>📦 Equipaje</h3>
            <div class="split small">
              <div>
                <label>Maletas de bodega</label>
                <select onchange="updateBookingField('suitcases',this.value)">
                  <option value="0" ${state.suitcases === 0 ? 'selected' : ''}>0 Maletas</option>
                  <option value="1" ${state.suitcases === 1 ? 'selected' : ''}>1 Maleta (Incluida)</option>
                  <option value="2" ${state.suitcases === 2 ? 'selected' : ''}>2 Maletas</option>
                  <option value="3" ${state.suitcases === 3 ? 'selected' : ''}>3 Maletas (Máximo)</option>
                </select>
              </div>
              <div>
                <label>Peso extra (kg) - $${EXTRA_WEIGHT_PRICE}/kg</label>
                <input type="number" min="0" value="${state.extraWeight}" oninput="updateBookingField('extraWeight',this.value)">
              </div>
            </div>

            <h3>⛺ Añadir Extras a tu viaje</h3>
            <p class="promo">¡Tienes 25% de descuento activado al reservar aquí!</p>
            <div class="addon-list">
              <label class="${state.selectedAddon === 'none' ? 'selected' : ''}">
                <span><input type="radio" name="addon" ${state.selectedAddon === 'none' ? 'checked' : ''} onchange="setState({selectedAddon:'none'})"> Sin extras (Solo Vuelo)</span>
              </label>
              ${Object.values(addonPackagesData).map(pkg => `
                <label class="${state.selectedAddon === pkg.id ? 'selected' : ''}">
                  <span><input type="radio" name="addon" ${state.selectedAddon === pkg.id ? 'checked' : ''} onchange="setState({selectedAddon:'${pkg.id}'})"> ${h(pkg.title)}</span>
                  <b>+$${money(pkg.price * 0.75)} <del>$${pkg.price}</del></b>
                </label>
              `).join('')}
            </div>

            <div class="price-summary">
              <p><span>Vuelo</span><b>$${dest.price} USD</b></p>
              ${state.extraWeight > 0 ? `<p><span>Peso extra (${state.extraWeight}kg)</span><b>+$${money(price.baggagePrice)} USD</b></p>` : ''}
              ${state.selectedAddon !== 'none' ? `<p><span>${h(addonPackagesData[state.selectedAddon].title)} (Promo 25%)</span><b>+$${money(price.addonPrice)} USD</b></p>` : ''}
              <p><span>Impuestos (16%)</span><b>$${money(price.tax)} USD</b></p>
              <p class="total"><span>Total Estimado</span><b>$${money(price.total)} USD</b></p>
            </div>

            <button class="primary" onclick="setState({bookingStep:2})">Continuar</button>
          </div>
        ` : ''}

        ${state.bookingStep === 2 ? `
          <div>
            <div class="step-head">
              <button onclick="setState({bookingStep:1})">←</button>
              <h2>Tus Datos</h2>
            </div>

            ${!state.user ? `
              <div class="notice slim">
                <span>⚠️</span>
                <p><b>¿Quieres guardar un registro de tu viaje?</b> <button onclick="openAuth('login')">Inicia sesión o crea una cuenta</button>.</p>
              </div>
            ` : ''}

            <form onsubmit="return submitPayment(this)">
              <label>Nombre Completo</label>
              <input name="name" required type="text" value="${h(currentUserName)}" oninput="this.value=this.value.replace(/[0-9]/g,'')" placeholder="Ej. Juan Pérez">
              <div class="split">
                <div>
                  <label>Email</label>
                  <input name="email" required type="email" value="${h(currentUserEmail)}" placeholder="correo@ejemplo.com">
                </div>
                <div>
                  <label>Teléfono</label>
                  <div class="phone-row">
                    <select onchange="this.nextElementSibling.placeholder=this.value+' 999999999'">
                      ${countries.map(c => `<option value="${c.code}">${c.flag} ${c.code}</option>`).join('')}
                    </select>
                    <input name="phone" required type="tel" placeholder="+51 999999999">
                  </div>
                </div>
              </div>

              <h3>💳 Método de Pago</h3>
              <div id="cardInputWrap" class="card-input ${cardStatus.invalid ? 'invalid' : ''}">
                <span id="cardLogo">${cardStatus.logo ? `<img src="${cardStatus.logo}" alt="${cardStatus.brand}">` : '💳'}</span>
                <input id="cardNumberInput" required type="text" value="${h(state.cardNumber)}" oninput="updateBookingField('cardNumber',this.value)" placeholder="Número de Tarjeta">
              </div>
              <small id="cardErrorInline" class="bad" style="display:${cardStatus.invalid ? 'block' : 'none'}">${cardStatus.invalid ? 'Tarjeta no válida' : ''}</small>

              <div class="split">
                <input id="cardExpInput" required type="text" value="${h(state.cardExp)}" maxlength="5" oninput="updateBookingField('cardExp',this.value)" placeholder="MM/AA">
                <input id="cardCvcInput" name="cvc" required type="text" maxlength="4" oninput="this.value=this.value.replace(/\D/g,'')" placeholder="CVC">
              </div>

              <button id="payButton" class="primary" ${cardStatus.invalid ? 'disabled' : ''}>Pagar y Reservar</button>
              <p class="terms-line">Al realizar la compra, aceptas nuestros <button type="button" onclick="setState({termsOpen:true})">términos y condiciones</button>.</p>
            </form>
          </div>
        ` : ''}

        ${state.bookingStep === 3 ? `
          <div class="success-box">
            <div class="success-icon">✓</div>
            <h2>¡Reserva Exitosa!</h2>
            <p>Tu viaje a <b>${h(dest.title)}</b> está confirmado.</p>
            <button class="primary" onclick="window.print()">⬇ Descargar Resumen (PDF)</button>
            <button class="secondary" onclick="closeBooking(); navigateTo('account')">Ver en Mi Cuenta</button>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

function printableReceipt() {
  if (!state.receiptData || !state.selectedDest) return '';
  const dest = state.selectedDest;
  const { booking, price, formName, formEmail } = state.receiptData;

  return `
    <div id="printable-receipt">
      <div class="receipt-head">
        <img src="https://i.postimg.cc/BbSR9GrT/DISENO-WEB-ESTRUCTURA.png" alt="Logo">
        <div>
          <h1>RESUMEN DE RESERVA</h1>
          <p>Reserva #${h(booking.id)}</p>
          <p>Fecha de emisión: ${formatDate(new Date())}</p>
        </div>
      </div>

      <section>
        <h2>Datos del Cliente</h2>
        <p><strong>Nombre:</strong> ${h(formName)}</p>
        <p><strong>Email:</strong> ${h(formEmail)}</p>
      </section>

      <section>
        <h2>Detalles del Viaje</h2>
        <p><strong>Destino:</strong> ${h(dest.title)}, ${h(dest.location)}</p>
        <p><strong>Salida Programada:</strong> ${formatDate(booking.date)}</p>
        <p><strong>Equipaje:</strong> ${state.suitcases} Maletas | <strong>Peso Extra:</strong> ${state.extraWeight} kg</p>
      </section>

      <section>
        <h2>Resumen de Pago</h2>
        <table>
          <tr><td>Precio Base de Vuelo</td><td>$${h(dest.price)} USD</td></tr>
          ${state.extraWeight > 0 ? `<tr><td>Exceso de equipaje (${state.extraWeight}kg)</td><td>$${money(price.baggagePrice)} USD</td></tr>` : ''}
          ${state.selectedAddon !== 'none' ? `<tr><td>Adicional (con 25% desc.)</td><td>$${money(price.addonPrice)} USD</td></tr>` : ''}
          <tr><td>Impuestos (16%)</td><td>$${money(price.tax)} USD</td></tr>
          <tr class="receipt-total"><td>Total Pagado</td><td>$${money(price.total)} USD</td></tr>
        </table>
      </section>

      <div class="receipt-foot">
        <p>Gracias por confiar en Explora Viajes.</p>
        <div><span>▦</span><small>VALIDADOR<br>BOARDING</small></div>
      </div>
    </div>
  `;
}

function viewRouter() {
  if (state.view === 'nosotros') return nosotrosView();
  if (state.view === 'all') return allDestinationsView();
  if (state.view === 'packages') return packagesView();
  if (state.view === 'flights') return flightsView();
  if (state.view === 'detail') return detailView();
  if (state.view === 'account') return accountView();
  return homeView();
}

function setHeroImage(index) {
  // carrusel
  state.currentHero = index;
  updateHeroCarousel();
}

function updateHeroCarousel() {
  document.querySelectorAll('[data-hero-slide]').forEach(el => {
    el.classList.toggle('active', Number(el.dataset.heroSlide) === state.currentHero);
  });
  document.querySelectorAll('[data-hero-dot]').forEach(el => {
    el.classList.toggle('active', Number(el.dataset.heroDot) === state.currentHero);
  });
}

function setHotelImage(index) {
  // carrusel hotel
  state.currentHotel = index;
  document.querySelectorAll('[data-hotel-slide]').forEach(el => {
    el.classList.toggle('active', Number(el.dataset.hotelSlide) === state.currentHotel);
  });
}

// render
function render() {
  app.innerHTML = `
    ${navbar()}
    <main>${viewRouter()}</main>
    ${footer()}
    ${floatingTools()}
    ${authModal()}
    ${termsModal()}
    ${reclamacionesModal()}
    ${trabajaModal()}
    ${bookingModal()}
    ${printableReceipt()}
  `;
}

// carrusel
setInterval(() => {
  if (state.view === 'home') {
    setHeroImage((state.currentHero + 1) % heroImages.length);
  }
}, 5000);

setInterval(() => {
  if (state.view === 'packages') {
    setHotelImage((state.currentHotel + 1) % hotelPackageImages.length);
  }
}, 4000);

render();
