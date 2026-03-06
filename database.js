const { v4: uuidv4 } = require('uuid');

const cars = [
  {
    id: "car-001", make: "Lamborghini", model: "Aventador SVJ", year: 2022, price: 520000,
    category: "lamborghini", status: "featured", color: "Arancio Borealis",
    hp: 770, torque: "720 Nm", engine: "V12 6.5L Atmosphérique", transmission: "7-DCT",
    speed: "350 km/h", acceleration: "2.8s", seats: 2, drive: "AWD", weight: "1525 kg",
    image: "images/car1.jpg",
    desc: "L'Aventador SVJ incarne le summum de l'ingénierie Lamborghini. Son V12 de 6,5 L développant 770 ch, combiné au système ALA 2.0, offre des sensations incomparables sur route et circuit.",
    features: ["ALA 2.0 Aérodynamique Active", "Carbone Forgé", "Pack Sport Exhaust", "Intérieur Alcantara", "Freins Céramique"],
    createdAt: new Date("2024-01-15").toISOString()
  },
  {
    id: "car-002", make: "Lamborghini", model: "Huracán Tecnica", year: 2023, price: 285000,
    category: "lamborghini", status: "new", color: "Blu Nethuns",
    hp: 640, torque: "565 Nm", engine: "V10 5.2L Atmosphérique", transmission: "7-DCT",
    speed: "325 km/h", acceleration: "3.2s", seats: 2, drive: "RWD", weight: "1379 kg",
    image: "images/car2.jpg",
    desc: "La Huracán Tecnica est la quintessence de la supercar moderne. Son V10 atmosphérique de 5,2 L chante jusqu'à 8 500 tr/min avec une agilité redoutable.",
    features: ["Propulsion Arrière", "LDVI Vectorisation", "Magnéto-Rhéologiques", "Pack Performante", "Échappement Titane"],
    createdAt: new Date("2024-02-01").toISOString()
  },
  {
    id: "car-003", make: "Lamborghini", model: "Huracán EVO Spyder", year: 2021, price: 248000,
    category: "lamborghini", status: "available", color: "Verde Mantis",
    hp: 610, torque: "560 Nm", engine: "V10 5.2L Atmosphérique", transmission: "7-DCT",
    speed: "324 km/h", acceleration: "3.1s", seats: 2, drive: "AWD", weight: "1422 kg",
    image: "images/car3.jpg",
    desc: "La Huracán EVO Spyder allie la performance extrême du V10 à l'ivresse du ciel ouvert. Son toit électrique s'ouvre en 17 secondes.",
    features: ["Toit Électrique", "LDVI Intégré", "4WD Intelligent", "Rear Wheel Steering", "Pack Hiver"],
    createdAt: new Date("2024-01-20").toISOString()
  },
  {
    id: "car-004", make: "Ferrari", model: "488 Pista", year: 2021, price: 395000,
    category: "ferrari", status: "featured", color: "Giallo Modena",
    hp: 720, torque: "770 Nm", engine: "V8 3.9L Biturbo", transmission: "F1 DCT 7 rapports",
    speed: "340 km/h", acceleration: "2.85s", seats: 2, drive: "RWD", weight: "1385 kg",
    image: "images/car4.jpg",
    desc: "La Ferrari 488 Pista est le cheval de bataille de la gamme. Son V8 biturbo de 720 ch propulse cette icône à 340 km/h avec 90 kg de charge aérodynamique.",
    features: ["Pack Aérodynamique Pista", "Freins Céramique CCM-R", "Différentiel E-Diff3", "Side Slip Control 6.0", "Carbone Intégral"],
    createdAt: new Date("2024-01-10").toISOString()
  },
  {
    id: "car-005", make: "Ferrari", model: "California T HS", year: 2022, price: 335000,
    category: "ferrari", status: "new", color: "Marrone Scuro",
    hp: 560, torque: "755 Nm", engine: "V8 3.9L Biturbo", transmission: "F1 DCT 7 rapports",
    speed: "316 km/h", acceleration: "3.6s", seats: 4, drive: "RWD", weight: "1730 kg",
    image: "images/car5.jpg",
    desc: "La Ferrari California T Handling Speciale est la grand tourisme ultime. Son toit rétractable transforme ce coupé en cabriolet en 14 secondes.",
    features: ["Pack Handling Speciale", "Toit Aluminium Rétractable", "Sièges 2+2 Cuir", "Navigation Ferrari", "Pack Luxe"],
    createdAt: new Date("2024-02-10").toISOString()
  },
  {
    id: "car-006", make: "Ferrari", model: "599 GTO", year: 2020, price: 320000,
    category: "ferrari", status: "featured", color: "Rosso Scuderia",
    hp: 670, torque: "620 Nm", engine: "V12 6.0L Atmosphérique", transmission: "F1 SuperFast2",
    speed: "335 km/h", acceleration: "3.35s", seats: 2, drive: "RWD", weight: "1495 kg",
    image: "images/car6.jpg",
    desc: "La Ferrari 599 GTO est une légende vivante. Édition ultra-limitée à 599 exemplaires, elle est la Ferrari de route la plus rapide jamais produite à son époque.",
    features: ["Édition Limitée 599 ex.", "V12 Atmosphérique Pure", "Carbone Carrosserie", "Racing Harness Option", "Livrée Scuderia"],
    createdAt: new Date("2024-01-05").toISOString()
  }
];

const services = [
  { id: "svc-001", icon: "fa-screwdriver-wrench", title: "Entretien & Révision",  price: "Sur devis",    desc: "Atelier agréé Ferrari et Lamborghini. Techniciens certifiés, pièces d'origine, diagnostics de dernière génération." },
  { id: "svc-002", icon: "fa-file-invoice-dollar", title: "Financement Premium",  price: "Dès 0.9%",    desc: "Solutions de financement personnalisées avec nos partenaires bancaires. Leasing, LOA, crédit-bail." },
  { id: "svc-003", icon: "fa-rotate",              title: "Reprise & Évaluation", price: "Gratuit",      desc: "Expertise gratuite de votre véhicule par nos spécialistes. Estimation en 24h, reprise au meilleur prix." },
  { id: "svc-004", icon: "fa-shield-halved",        title: "Garantie Étendue",    price: "Dès 2500€",   desc: "Couverture complète jusqu'à 5 ans. Assistance 24h/7j, véhicule de remplacement, zéro franchise." },
  { id: "svc-005", icon: "fa-truck-fast",           title: "Transport Sécurisé",  price: "Sur devis",   desc: "Livraison porte-à-porte en Europe via plateaux fermés climatisés. Assurance tous risques incluse." },
  { id: "svc-006", icon: "fa-star",                 title: "Club YounsCars",      price: "Sur invitation", desc: "Programme VIP : invitations aux previews mondiales, essais privés sur circuit, conciergerie 7j/7." }
];

const testimonials = [
  { id: "t1", name: "Alexandre M.", role: "Entrepreneur",        avatar: "AM", rating: 5, car: "Lamborghini Aventador SVJ", text: "Service exceptionnel du début à la fin. Mon Aventador a été livré en parfait état. YounsCars c'est vraiment le haut de gamme." },
  { id: "t2", name: "Nadia B.",     role: "Directrice Générale", avatar: "NB", rating: 5, car: "Ferrari 488 Pista",         text: "Équipe professionnelle et à l'écoute. Ils ont trouvé la Ferrari de mes rêves en moins d'une semaine. Je recommande !" },
  { id: "t3", name: "Karim D.",     role: "Investisseur",        avatar: "KD", rating: 5, car: "Lamborghini Huracán Tecnica", text: "Le financement proposé était parfaitement adapté. Transaction fluide, transparente et rapide. Une référence premium." }
];

const messages = [];

module.exports = {
  getCars({ filter = 'all', search = '', sort = 'newest', minPrice, maxPrice } = {}) {
    let r = [...cars];
    if (filter !== 'all') {
      if (['lamborghini','ferrari'].includes(filter)) r = r.filter(c => c.category === filter);
      else if (['new','featured','available'].includes(filter)) r = r.filter(c => c.status === filter);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      r = r.filter(c => c.make.toLowerCase().includes(q) || c.model.toLowerCase().includes(q) ||
        c.color.toLowerCase().includes(q) || String(c.year).includes(q) || c.engine.toLowerCase().includes(q));
    }
    if (minPrice) r = r.filter(c => c.price >= Number(minPrice));
    if (maxPrice) r = r.filter(c => c.price <= Number(maxPrice));
    if (sort === 'price_asc')  r.sort((a,b) => a.price - b.price);
    if (sort === 'price_desc') r.sort((a,b) => b.price - a.price);
    if (sort === 'newest')     r.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));
    if (sort === 'hp')         r.sort((a,b) => b.hp - a.hp);
    return r;
  },
  getCarById(id)   { return cars.find(c => c.id === id) || null; },
  createCar(data)  { const c = { id: `car-${uuidv4().slice(0,8)}`, ...data, createdAt: new Date().toISOString() }; cars.push(c); return c; },
  updateCar(id, d) { const i = cars.findIndex(c => c.id === id); if (i===-1) return null; cars[i] = { ...cars[i], ...d, id: cars[i].id }; return cars[i]; },
  deleteCar(id)    { const i = cars.findIndex(c => c.id === id); if (i===-1) return false; cars.splice(i,1); return true; },
  getServices()    { return services; },
  getTestimonials(){ return testimonials; },
  createMessage(d) { const m = { id: `msg-${uuidv4().slice(0,8)}`, ...d, read: false, createdAt: new Date().toISOString() }; messages.push(m); return m; },
  getMessages()    { return [...messages].sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)); },
  markMessageRead(id) { const m = messages.find(m => m.id === id); if (m) m.read = true; return m || null; },
  getStats()       { return { totalCars: cars.length, ferrari: cars.filter(c=>c.category==='ferrari').length, lamborghini: cars.filter(c=>c.category==='lamborghini').length }; }
};
