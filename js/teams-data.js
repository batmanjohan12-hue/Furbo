// ============================================================
// FURBO - Base de datos de Países, Ligas y Equipos
// ============================================================
//
// Ver /docs/game_design.md para las reglas de negocio (ofertas,
// ventas forzadas, partidos por temporada, etc.)
// ============================================================

const LEAGUE_COUNTRIES = [
  { id: "esp", name: "España", confederation: "UEFA" },
  { id: "eng", name: "Inglaterra", confederation: "UEFA" },
  { id: "ita", name: "Italia", confederation: "UEFA" },
  { id: "ger", name: "Alemania", confederation: "UEFA" },
  { id: "fra", name: "Francia", confederation: "UEFA" },
  { id: "arg", name: "Argentina", confederation: "CONMEBOL" },
  { id: "bra", name: "Brasil", confederation: "CONMEBOL" },
  { id: "ksa", name: "Arabia Saudita", confederation: "AFC" },
];

const LEAGUES = [
  { id: "laliga", name: "LaLiga", countryId: "esp", continent: "Europa", tier: 1, matchesPerSeason: 38, reputation: 95 },
  { id: "epl", name: "Premier League", countryId: "eng", continent: "Europa", tier: 1, matchesPerSeason: 38, reputation: 98 },
  { id: "seriea", name: "Serie A", countryId: "ita", continent: "Europa", tier: 1, matchesPerSeason: 38, reputation: 90 },
  { id: "bundesliga", name: "Bundesliga", countryId: "ger", continent: "Europa", tier: 1, matchesPerSeason: 34, reputation: 91 },
  { id: "ligue1", name: "Ligue 1", countryId: "fra", continent: "Europa", tier: 1, matchesPerSeason: 34, reputation: 84 },
  { id: "arg1", name: "Liga Profesional Argentina", countryId: "arg", continent: "Sudamérica", tier: 1, matchesPerSeason: 27, reputation: 72 },
  { id: "brasileirao", name: "Brasileirão Série A", countryId: "bra", continent: "Sudamérica", tier: 1, matchesPerSeason: 38, reputation: 78 },
  { id: "spl", name: "Saudi Pro League", countryId: "ksa", continent: "Asia", tier: 1, matchesPerSeason: 34, reputation: 68 },
];

const TEAMS = [
  // ---------- LALIGA (España) ----------
  { id: "real_madrid", name: "Real Madrid", leagueId: "laliga", countryId: "esp", reputation: 97, tier: "elite" },
  { id: "barcelona", name: "Barcelona", leagueId: "laliga", countryId: "esp", reputation: 95, tier: "elite" },
  { id: "atletico_madrid", name: "Atlético Madrid", leagueId: "laliga", countryId: "esp", reputation: 86, tier: "grande" },
  { id: "athletic_bilbao", name: "Athletic Club", leagueId: "laliga", countryId: "esp", reputation: 76, tier: "medio" },
  { id: "real_sociedad", name: "Real Sociedad", leagueId: "laliga", countryId: "esp", reputation: 73, tier: "medio" },
  { id: "sevilla", name: "Sevilla", leagueId: "laliga", countryId: "esp", reputation: 74, tier: "medio" },
  { id: "villarreal", name: "Villarreal", leagueId: "laliga", countryId: "esp", reputation: 75, tier: "medio" },
  { id: "betis", name: "Real Betis", leagueId: "laliga", countryId: "esp", reputation: 70, tier: "medio" },
  { id: "valencia", name: "Valencia", leagueId: "laliga", countryId: "esp", reputation: 65, tier: "medio" },
  { id: "getafe", name: "Getafe", leagueId: "laliga", countryId: "esp", reputation: 48, tier: "chico" },

  // ---------- PREMIER LEAGUE (Inglaterra) ----------
  { id: "man_city", name: "Manchester City", leagueId: "epl", countryId: "eng", reputation: 97, tier: "elite" },
  { id: "liverpool", name: "Liverpool", leagueId: "epl", countryId: "eng", reputation: 95, tier: "elite" },
  { id: "arsenal", name: "Arsenal", leagueId: "epl", countryId: "eng", reputation: 90, tier: "elite" },
  { id: "man_united", name: "Manchester United", leagueId: "epl", countryId: "eng", reputation: 88, tier: "grande" },
  { id: "chelsea", name: "Chelsea", leagueId: "epl", countryId: "eng", reputation: 87, tier: "grande" },
  { id: "tottenham", name: "Tottenham", leagueId: "epl", countryId: "eng", reputation: 82, tier: "grande" },
  { id: "newcastle", name: "Newcastle United", leagueId: "epl", countryId: "eng", reputation: 79, tier: "grande" },
  { id: "aston_villa", name: "Aston Villa", leagueId: "epl", countryId: "eng", reputation: 76, tier: "medio" },
  { id: "west_ham", name: "West Ham", leagueId: "epl", countryId: "eng", reputation: 68, tier: "medio" },
  { id: "brighton", name: "Brighton", leagueId: "epl", countryId: "eng", reputation: 66, tier: "medio" },

  // ---------- SERIE A (Italia) ----------
  { id: "inter", name: "Inter de Milán", leagueId: "seriea", countryId: "ita", reputation: 90, tier: "elite" },
  { id: "juventus", name: "Juventus", leagueId: "seriea", countryId: "ita", reputation: 88, tier: "grande" },
  { id: "ac_milan", name: "AC Milan", leagueId: "seriea", countryId: "ita", reputation: 87, tier: "grande" },
  { id: "napoli", name: "Napoli", leagueId: "seriea", countryId: "ita", reputation: 84, tier: "grande" },
  { id: "roma", name: "AS Roma", leagueId: "seriea", countryId: "ita", reputation: 78, tier: "medio" },
  { id: "lazio", name: "Lazio", leagueId: "seriea", countryId: "ita", reputation: 75, tier: "medio" },
  { id: "atalanta", name: "Atalanta", leagueId: "seriea", countryId: "ita", reputation: 77, tier: "medio" },
  { id: "fiorentina", name: "Fiorentina", leagueId: "seriea", countryId: "ita", reputation: 68, tier: "medio" },

  // ---------- BUNDESLIGA (Alemania) ----------
  { id: "bayern", name: "Bayern Múnich", leagueId: "bundesliga", countryId: "ger", reputation: 96, tier: "elite" },
  { id: "leverkusen", name: "Bayer Leverkusen", leagueId: "bundesliga", countryId: "ger", reputation: 85, tier: "grande" },
  { id: "dortmund", name: "Borussia Dortmund", leagueId: "bundesliga", countryId: "ger", reputation: 84, tier: "grande" },
  { id: "rb_leipzig", name: "RB Leipzig", leagueId: "bundesliga", countryId: "ger", reputation: 81, tier: "grande" },
  { id: "frankfurt", name: "Eintracht Frankfurt", leagueId: "bundesliga", countryId: "ger", reputation: 70, tier: "medio" },
  { id: "wolfsburg", name: "Wolfsburg", leagueId: "bundesliga", countryId: "ger", reputation: 65, tier: "medio" },
  { id: "monchengladbach", name: "Borussia Mönchengladbach", leagueId: "bundesliga", countryId: "ger", reputation: 62, tier: "medio" },

  // ---------- LIGUE 1 (Francia) ----------
  { id: "psg", name: "Paris Saint-Germain", leagueId: "ligue1", countryId: "fra", reputation: 93, tier: "elite" },
  { id: "monaco", name: "AS Monaco", leagueId: "ligue1", countryId: "fra", reputation: 78, tier: "grande" },
  { id: "marseille", name: "Olympique de Marsella", leagueId: "ligue1", countryId: "fra", reputation: 76, tier: "medio" },
  { id: "lyon", name: "Olympique de Lyon", leagueId: "ligue1", countryId: "fra", reputation: 72, tier: "medio" },
  { id: "lille", name: "Lille", leagueId: "ligue1", countryId: "fra", reputation: 68, tier: "medio" },
  { id: "lens", name: "Lens", leagueId: "ligue1", countryId: "fra", reputation: 63, tier: "medio" },

  // ---------- LIGA PROFESIONAL (Argentina) ----------
  { id: "river_plate", name: "River Plate", leagueId: "arg1", countryId: "arg", reputation: 80, tier: "grande" },
  { id: "boca_juniors", name: "Boca Juniors", leagueId: "arg1", countryId: "arg", reputation: 80, tier: "grande" },
  { id: "racing", name: "Racing Club", leagueId: "arg1", countryId: "arg", reputation: 65, tier: "medio" },
  { id: "independiente", name: "Independiente", leagueId: "arg1", countryId: "arg", reputation: 60, tier: "medio" },
  { id: "san_lorenzo", name: "San Lorenzo", leagueId: "arg1", countryId: "arg", reputation: 55, tier: "medio" },
  { id: "estudiantes", name: "Estudiantes de La Plata", leagueId: "arg1", countryId: "arg", reputation: 58, tier: "medio" },

  // ---------- BRASILEIRÃO (Brasil) ----------
  { id: "flamengo", name: "Flamengo", leagueId: "brasileirao", countryId: "bra", reputation: 84, tier: "grande" },
  { id: "palmeiras", name: "Palmeiras", leagueId: "brasileirao", countryId: "bra", reputation: 83, tier: "grande" },
  { id: "sao_paulo", name: "São Paulo", leagueId: "brasileirao", countryId: "bra", reputation: 74, tier: "medio" },
  { id: "corinthians", name: "Corinthians", leagueId: "brasileirao", countryId: "bra", reputation: 73, tier: "medio" },
  { id: "gremio", name: "Grêmio", leagueId: "brasileirao", countryId: "bra", reputation: 70, tier: "medio" },
  { id: "internacional", name: "Internacional", leagueId: "brasileirao", countryId: "bra", reputation: 69, tier: "medio" },
  { id: "fluminense", name: "Fluminense", leagueId: "brasileirao", countryId: "bra", reputation: 68, tier: "medio" },

  // ---------- SAUDI PRO LEAGUE (Arabia Saudita) ----------
  { id: "al_hilal", name: "Al-Hilal", leagueId: "spl", countryId: "ksa", reputation: 75, tier: "grande" },
  { id: "al_nassr", name: "Al-Nassr", leagueId: "spl", countryId: "ksa", reputation: 74, tier: "grande" },
  { id: "al_ittihad", name: "Al-Ittihad", leagueId: "spl", countryId: "ksa", reputation: 70, tier: "medio" },
  { id: "al_ahli", name: "Al-Ahli", leagueId: "spl", countryId: "ksa", reputation: 68, tier: "medio" },
];

const CUPS = [
  { id: "champions_league", name: "UEFA Champions League", continent: "Europa", type: "club", reputation: 100 },
  { id: "europa_league", name: "UEFA Europa League", continent: "Europa", type: "club", reputation: 75 },
  { id: "copa_libertadores", name: "Copa Libertadores", continent: "Sudamérica", type: "club", reputation: 85 },
  { id: "mundial_clubes", name: "Mundial de Clubes", continent: "Mundial", type: "club", reputation: 95 },
  { id: "world_cup", name: "Copa del Mundo", continent: "Mundial", type: "seleccion", reputation: 100 },
  { id: "euro", name: "Eurocopa", continent: "Europa", type: "seleccion", reputation: 90 },
  { id: "copa_america", name: "Copa América", continent: "Sudamérica", type: "seleccion", reputation: 85 },
];

const INDIVIDUAL_AWARDS = [
  { id: "balon_de_oro", name: "Balón de Oro", description: "Mejor jugador de la temporada (incluye porteros)" },
  { id: "bota_de_oro", name: "Bota de Oro", description: "Máximo goleador de la temporada" },
  { id: "guante_de_oro", name: "Guante de Oro", description: "Portero con menos goles encajados" },
  { id: "mejor_joven", name: "Mejor Joven", description: "Mejor jugador sub-21 de la temporada" },
];
