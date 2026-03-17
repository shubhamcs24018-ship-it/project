// GroundFinder — Shared Data & Utilities

const GROUNDS_DATA = [
  // Cricket Grounds
  { id: 1, name: 'Wankhede Practice Nets', sport: 'cricket', city: 'Mumbai', address: 'D Rd, Churchgate, Mumbai, Maharashtra 400020', lat: 18.9388, lng: 72.8258, surface: 'Turf', size: 'Full Size', price: 600, rating: 4.8, reviews: 234, amenities: ['💡 Floodlights', '🚿 Changing Rooms', '🅿️ Parking'], available: true },
  { id: 2, name: 'Azad Maidan Cricket Club', sport: 'cricket', city: 'Mumbai', address: 'Azad Maidan, Marine Lines, Mumbai, Maharashtra 400001', lat: 18.9353, lng: 72.8313, surface: 'Natural Grass', size: 'Full Size', price: 400, rating: 4.5, reviews: 189, amenities: ['🅿️ Parking', '☕ Cafeteria'], available: true },
  { id: 3, name: 'D.Y. Patil Academy Nets', sport: 'cricket', city: 'Pune', address: 'Sector 7, Nerul, Navi Mumbai, Maharashtra 400706', lat: 19.0330, lng: 73.0297, surface: 'Turf', size: 'Full Size', price: 500, rating: 4.9, reviews: 312, amenities: ['💡 Floodlights', '🚿 Changing Rooms', '🅿️ Parking', '🎒 Equipment Rental'], available: false },
  { id: 4, name: 'Feroz Shah Kotla Nets', sport: 'cricket', city: 'Delhi', address: 'Bahadur Shah Zafar Marg, Delhi 110002', lat: 28.6362, lng: 77.2410, surface: 'Turf', size: 'Full Size', price: 700, rating: 4.7, reviews: 156, amenities: ['💡 Floodlights', '🚿 Changing Rooms', '☕ Cafeteria'], available: true },
  { id: 5, name: 'Chinnaswamy Net Zone', sport: 'cricket', city: 'Bangalore', address: 'MG Road, Cubbon Park, Bengaluru, Karnataka 560001', lat: 12.9792, lng: 77.5996, surface: 'Matting', size: 'Half Pitch', price: 300, rating: 4.3, reviews: 98, amenities: ['🅿️ Parking', '🎒 Equipment Rental'], available: true },
  { id: 6, name: 'Eden Gardens Practice', sport: 'cricket', city: 'Kolkata', address: 'BBD Bagh, Kolkata, West Bengal 700001', lat: 22.5645, lng: 88.3433, surface: 'Natural Grass', size: 'Full Size', price: 450, rating: 4.6, reviews: 201, amenities: ['💡 Floodlights', '🅿️ Parking', '☕ Cafeteria'], available: true },
  { id: 7, name: 'MA Chidambaram Side Nets', sport: 'cricket', city: 'Chennai', address: 'Victoria Hostel Rd, Chepauk, Chennai, Tamil Nadu 600005', lat: 13.0627, lng: 80.2789, surface: 'Turf', size: 'Full Size', price: 550, rating: 4.7, reviews: 143, amenities: ['💡 Floodlights', '🚿 Changing Rooms', '🅿️ Parking'], available: false },
  { id: 8, name: 'Rajiv Gandhi Cricket Ground', sport: 'cricket', city: 'Hyderabad', address: 'Uppal, Hyderabad, Telangana 500039', lat: 17.4065, lng: 78.5519, surface: 'Turf', size: 'Full Size', price: 480, rating: 4.4, reviews: 87, amenities: ['🅿️ Parking', '🚿 Changing Rooms'], available: true },
  { id: 9, name: 'Lal Bahadur Stadium Nets', sport: 'cricket', city: 'Hyderabad', address: 'Fateh Maidan Rd, Hyderabad, Telangana 500004', lat: 17.3968, lng: 78.4772, surface: 'Matting', size: 'Half Pitch', price: 250, rating: 4.1, reviews: 64, amenities: ['🅿️ Parking'], available: true },
  { id: 10, name: 'Cross Maidan Cricket', sport: 'cricket', city: 'Mumbai', address: 'Cross Maidan, Churchgate, Mumbai, Maharashtra 400020', lat: 18.9341, lng: 72.8277, surface: 'Concrete', size: 'Full Size', price: 200, rating: 3.9, reviews: 42, amenities: ['🅿️ Parking'], available: true },
  { id: 11, name: 'BPCL Sports Complex', sport: 'cricket', city: 'Mumbai', address: 'Sewri, Mumbai, Maharashtra 400015', lat: 18.9965, lng: 72.8545, surface: 'Turf', size: 'Full Size', price: 750, rating: 4.8, reviews: 178, amenities: ['💡 Floodlights', '🚿 Changing Rooms', '🅿️ Parking', '☕ Cafeteria', '🎒 Equipment Rental'], available: true },
  { id: 12, name: 'Delhi University Sports', sport: 'cricket', city: 'Delhi', address: 'University Rd, Delhi 110007', lat: 28.6889, lng: 77.2090, surface: 'Natural Grass', size: 'Full Size', price: 350, rating: 4.2, reviews: 73, amenities: ['🅿️ Parking', '🚿 Changing Rooms'], available: false },

  // Football Grounds
  { id: 13, name: 'Koramangala Turf Arena', sport: 'football', city: 'Bangalore', address: '80 Feet Rd, Koramangala, Bengaluru, Karnataka 560034', lat: 12.9352, lng: 77.6245, surface: 'Turf', size: '5-a-side', price: 500, rating: 4.9, reviews: 421, amenities: ['💡 Floodlights', '🚿 Changing Rooms', '🅿️ Parking'], available: true },
  { id: 14, name: 'Andheri Sports Complex', sport: 'football', city: 'Mumbai', address: 'MHADA Colony, Andheri West, Mumbai, Maharashtra 400058', lat: 19.1189, lng: 72.8468, surface: 'Natural Grass', size: 'Full Size', price: 800, rating: 4.6, reviews: 256, amenities: ['💡 Floodlights', '🚿 Changing Rooms', '🅿️ Parking', '☕ Cafeteria'], available: true },
  { id: 15, name: 'Siri Fort Sports Centre', sport: 'football', city: 'Delhi', address: 'August Kranti Marg, Siri Fort, Delhi 110049', lat: 28.5494, lng: 77.2200, surface: 'Turf', size: '7-a-side', price: 600, rating: 4.7, reviews: 189, amenities: ['💡 Floodlights', '🅿️ Parking', '🚿 Changing Rooms'], available: false },
  { id: 16, name: 'FC Pune City Ground', sport: 'football', city: 'Pune', address: 'Balewadi Sports Complex, Pune, Maharashtra 411045', lat: 18.5679, lng: 73.7732, surface: 'Natural Grass', size: 'Full Size', price: 700, rating: 4.8, reviews: 312, amenities: ['💡 Floodlights', '🚿 Changing Rooms', '🅿️ Parking', '☕ Cafeteria'], available: true },
  { id: 17, name: 'Fatorda Mini Futsal', sport: 'football', city: 'Hyderabad', address: 'Gachibowli, Hyderabad, Telangana 500032', lat: 17.4399, lng: 78.3489, surface: 'Futsal', size: '5-a-side', price: 350, rating: 4.3, reviews: 94, amenities: ['💡 Floodlights', '🎒 Equipment Rental'], available: true },
  { id: 18, name: 'Salt Lake Stadium Annex', sport: 'football', city: 'Kolkata', address: 'Salt Lake, Bidhannagar, Kolkata, West Bengal 700064', lat: 22.5786, lng: 88.3997, surface: 'Natural Grass', size: 'Full Size', price: 900, rating: 4.9, reviews: 367, amenities: ['💡 Floodlights', '🚿 Changing Rooms', '🅿️ Parking', '☕ Cafeteria', '🎒 Equipment Rental'], available: true },
  { id: 19, name: 'Chennai FC Practice Pitch', sport: 'football', city: 'Chennai', address: 'Nehru Stadium, Periamet, Chennai, Tamil Nadu 600003', lat: 13.0816, lng: 80.2758, surface: 'Turf', size: '7-a-side', price: 450, rating: 4.4, reviews: 112, amenities: ['💡 Floodlights', '🅿️ Parking'], available: true },
  { id: 20, name: 'HSR Layout Turf Club', sport: 'football', city: 'Bangalore', address: 'Sector 1, HSR Layout, Bengaluru, Karnataka 560102', lat: 12.9081, lng: 77.6476, surface: 'Turf', size: '5-a-side', price: 480, rating: 4.5, reviews: 203, amenities: ['💡 Floodlights', '🚿 Changing Rooms', '🅿️ Parking'], available: false },
  { id: 21, name: 'Bandra Turf Ground', sport: 'football', city: 'Mumbai', address: 'Turner Rd, Bandra West, Mumbai, Maharashtra 400050', lat: 19.0600, lng: 72.8295, surface: 'Turf', size: '7-a-side', price: 650, rating: 4.6, reviews: 167, amenities: ['💡 Floodlights', '🅿️ Parking', '☕ Cafeteria'], available: true },
  { id: 22, name: 'GTB Nagar Football', sport: 'football', city: 'Delhi', address: 'Model Town, GTB Nagar, Delhi 110009', lat: 28.7005, lng: 77.2055, surface: 'Natural Grass', size: 'Full Size', price: 400, rating: 4.1, reviews: 58, amenities: ['🅿️ Parking'], available: true },
  { id: 23, name: 'Jubilee Hills Sports Hub', sport: 'football', city: 'Hyderabad', address: 'Road No. 36, Jubilee Hills, Hyderabad, Telangana 500033', lat: 17.4316, lng: 78.4071, surface: 'Turf', size: '7-a-side', price: 520, rating: 4.7, reviews: 145, amenities: ['💡 Floodlights', '🚿 Changing Rooms', '🅿️ Parking'], available: true },
  { id: 24, name: 'Viman Nagar Futsal Zone', sport: 'football', city: 'Pune', address: 'Viman Nagar, Pune, Maharashtra 411014', lat: 18.5679, lng: 73.9143, surface: 'Futsal', size: '5-a-side', price: 300, rating: 4.2, reviews: 76, amenities: ['💡 Floodlights', '🎒 Equipment Rental'], available: true },
];

function getGrounds() {
  return GROUNDS_DATA;
}

function getGroundById(id) {
  return GROUNDS_DATA.find(g => g.id === +id) || null;
}

function searchGrounds({ sport, city, surface, maxPrice, query }) {
  let results = [...GROUNDS_DATA];
  if (sport && sport !== 'all') results = results.filter(g => g.sport === sport);
  if (city) results = results.filter(g => g.city === city);
  if (surface) results = results.filter(g => g.surface === surface);
  if (maxPrice) results = results.filter(g => g.price <= maxPrice);
  if (query) {
    const q = query.toLowerCase();
    results = results.filter(g => g.name.toLowerCase().includes(q) || g.city.toLowerCase().includes(q));
  }
  return results;
}
