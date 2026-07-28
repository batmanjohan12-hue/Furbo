// ============================================================
// FURBO - Datos para la creación de personaje
// ============================================================

const COUNTRIES = [
  { code: "ARG", name: "Argentina", flag: "🇦🇷" },
  { code: "BRA", name: "Brasil", flag: "🇧🇷" },
  { code: "ESP", name: "España", flag: "🇪🇸" },
  { code: "ENG", name: "Inglaterra", flag: "🏴" },
  { code: "FRA", name: "Francia", flag: "🇫🇷" },
  { code: "GER", name: "Alemania", flag: "🇩🇪" },
  { code: "ITA", name: "Italia", flag: "🇮🇹" },
  { code: "POR", name: "Portugal", flag: "🇵🇹" },
  { code: "NED", name: "Países Bajos", flag: "🇳🇱" },
  { code: "BEL", name: "Bélgica", flag: "🇧🇪" },
  { code: "CRO", name: "Croacia", flag: "🇭🇷" },
  { code: "URU", name: "Uruguay", flag: "🇺🇾" },
  { code: "COL", name: "Colombia", flag: "🇨🇴" },
  { code: "MEX", name: "México", flag: "🇲🇽" },
  { code: "USA", name: "Estados Unidos", flag: "🇺🇸" },
  { code: "JPN", name: "Japón", flag: "🇯🇵" },
  { code: "KOR", name: "Corea del Sur", flag: "🇰🇷" },
  { code: "MAR", name: "Marruecos", flag: "🇲🇦" },
  { code: "SEN", name: "Senegal", flag: "🇸🇳" },
  { code: "NGA", name: "Nigeria", flag: "🇳🇬" },
  { code: "GHA", name: "Ghana", flag: "🇬🇭" },
  { code: "EGY", name: "Egipto", flag: "🇪🇬" },
  { code: "KSA", name: "Arabia Saudita", flag: "🇸🇦" },
  { code: "AUS", name: "Australia", flag: "🇦🇺" },
  { code: "CAN", name: "Canadá", flag: "🇨🇦" },
  { code: "CHI", name: "Chile", flag: "🇨🇱" },
  { code: "PAR", name: "Paraguay", flag: "🇵🇾" },
  { code: "ECU", name: "Ecuador", flag: "🇪🇨" },
  { code: "PER", name: "Perú", flag: "🇵🇪" },
  { code: "TUR", name: "Turquía", flag: "🇹🇷" },
  { code: "POL", name: "Polonia", flag: "🇵🇱" },
  { code: "SUI", name: "Suiza", flag: "🇨🇭" },
  { code: "DEN", name: "Dinamarca", flag: "🇩🇰" },
  { code: "SWE", name: "Suecia", flag: "🇸🇪" },
  { code: "NOR", name: "Noruega", flag: "🇳🇴" },
  { code: "SRB", name: "Serbia", flag: "🇷🇸" },
];

// x,y son coordenadas dentro del viewBox del SVG de la cancha (300 x 430)
const POSITIONS = [
  { id: "DC", label: "Delantero Centro", short: "DC", x: 150, y: 55 },
  { id: "EI", label: "Extremo Izquierdo", short: "EI", x: 55, y: 105 },
  { id: "ED", label: "Extremo Derecho", short: "ED", x: 245, y: 105 },
  { id: "MCO", label: "Mediapunta", short: "MCO", x: 150, y: 160 },
  { id: "MC", label: "Mediocentro", short: "MC", x: 150, y: 228 },
  { id: "MCD", label: "Mediocentro Defensivo", short: "MCD", x: 150, y: 290 },
  { id: "LI", label: "Lateral Izquierdo", short: "LI", x: 48, y: 335 },
  { id: "LD", label: "Lateral Derecho", short: "LD", x: 252, y: 335 },
  { id: "DFC1", label: "Defensa Central", short: "DFC", x: 108, y: 360 },
  { id: "DFC2", label: "Defensa Central", short: "DFC", x: 192, y: 360 },
  { id: "POR", label: "Portero", short: "POR", x: 150, y: 402 },
];

const STEP_LABELS = ["País", "Nombre", "Dorsal", "Pie hábil", "Posición", "Confirmar"];
const STARTING_OVR = 50;
const STORAGE_KEY = "furbo_player_profile";
