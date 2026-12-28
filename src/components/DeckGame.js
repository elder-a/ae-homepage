import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';

// =============================================================================
// CURATED ONTARIO TRIVIA & ESTIMATION QUESTION BANK
// =============================================================================
const QUESTION_BANK = [
  {
    id: 1,
    category: 'HISTORY',
    question: 'In what year was the RMS Segwun, North America’s oldest operating coal-fired steamship, built?',
    answer: 1887,
    unit: 'Year',
    min: 1820,
    max: 1950,
    step: 1,
    fact: 'She began life as the SS Nipissing before being rebuilt in 1925 and sailing out of Gravenhurst Wharf.'
  },
  {
    id: 2,
    category: 'FOOD & CULTURE',
    question: 'In what year was Kawartha Dairy founded in Bobcaygeon, Ontario?',
    answer: 1937,
    unit: 'Year',
    min: 1900,
    max: 1975,
    step: 1,
    fact: 'Jack and Ila Crowe started it with just one delivery truck and now supply moose-sized scoops across cottage country.'
  },
  {
    id: 3,
    category: 'GEOGRAPHY',
    question: 'Approximately how many lakes are located in the District of Muskoka?',
    answer: 1600,
    unit: 'lakes',
    min: 200,
    max: 4000,
    step: 50,
    fact: 'That’s roughly 1,600 lakes spanning granite Canadian Shield country—more than enough for a lifetime of paddling.'
  },
  {
    id: 4,
    category: 'NATURE',
    question: 'What is the maximum depth of Lake Muskoka in metres?',
    answer: 66,
    unit: 'm',
    min: 15,
    max: 150,
    step: 1,
    fact: 'At 66 metres (216 feet) deep, Lake Muskoka stays chilly well into late June.'
  },
  {
    id: 5,
    category: 'GEOGRAPHY',
    question: 'Roughly how many kilometres is it by road from downtown Toronto to Bracebridge via Highway 400 & 11?',
    answer: 185,
    unit: 'km',
    min: 80,
    max: 320,
    step: 5,
    fact: 'On a sunny Friday afternoon in July, those 185 km can feel like a cross-country expedition.'
  },
  {
    id: 6,
    category: 'NATURE',
    question: 'In what year was Algonquin Provincial Park established as Ontario’s first provincial park?',
    answer: 1893,
    unit: 'Year',
    min: 1850,
    max: 1940,
    step: 1,
    fact: 'Algonquin covers roughly 7,635 square kilometres of maple hills, spruce bogs, and winding canoe routes.'
  },
  {
    id: 7,
    category: 'NATURE',
    question: 'How long can a Common Loon stay underwater during a single dive while hunting fish (in seconds)?',
    answer: 60,
    unit: 'sec',
    min: 15,
    max: 180,
    step: 5,
    fact: 'Loons have solid bones (unlike most flying birds), which helps them dive swiftly beneath the dock.'
  },
  {
    id: 8,
    category: 'GEOGRAPHY',
    question: 'What is the approximate total area of Algonquin Provincial Park in square kilometres?',
    answer: 7635,
    unit: 'km²',
    min: 1500,
    max: 15000,
    step: 50,
    fact: 'That makes Algonquin larger than the entire province of Prince Edward Island!'
  },
  {
    id: 9,
    category: 'HISTORY',
    question: 'In what year did Tom Thomson’s famous painting "The Jack Pine" get completed?',
    answer: 1917,
    unit: 'Year',
    min: 1895,
    max: 1945,
    step: 1,
    fact: 'Thomson sketched the windswept pine near Canoe Lake in Algonquin Park the year before.'
  },
  {
    id: 10,
    category: 'GEOGRAPHY',
    question: 'What is the surface area of Lake Muskoka in square kilometres?',
    answer: 122,
    unit: 'km²',
    min: 30,
    max: 300,
    step: 2,
    fact: 'Lake Muskoka is the largest of the "Big Three" Muskoka lakes, ahead of Rosseau and Joseph.'
  },
  {
    id: 11,
    category: 'FOOD & CULTURE',
    question: 'How many bakeries and stops are roughly featured along the famous Kawarthas Northumberland Butter Tart Tour?',
    answer: 50,
    unit: 'stops',
    min: 10,
    max: 120,
    step: 2,
    fact: 'With over 50 stops, the Great Debate—raisins, pecans, or plain—continues every summer weekend.'
  },
  {
    id: 12,
    category: 'HISTORY',
    question: 'What year was the Muskoka chair design (inspired by the Adirondack chair) first patented by Thomas Lee?',
    answer: 1903,
    unit: 'Year',
    min: 1870,
    max: 1945,
    step: 1,
    fact: 'Lee designed the wide armrests specifically so you could balance a cold drink on bumpy lakeside rock.'
  },
  {
    id: 13,
    category: 'NATURE',
    question: 'How far can a Common Loon’s haunting night call travel across a quiet lake (in kilometres)?',
    answer: 5,
    unit: 'km',
    min: 1,
    max: 15,
    step: 0.5,
    fact: 'A loon’s tremolo, wail, and yodel bounce off granite cliffs and can easily echo across the entire bay.'
  },
  {
    id: 14,
    category: 'GEOGRAPHY',
    question: 'How many kilometres of shoreline surround Lake Rosseau?',
    answer: 155,
    unit: 'km',
    min: 40,
    max: 350,
    step: 5,
    fact: 'Lake Rosseau’s winding bays and islands give it roughly 155 km of pine-lined shoreline.'
  },
  {
    id: 15,
    category: 'GEOGRAPHY',
    question: 'What is the elevation of the Muskoka / Algonquin Highlands peak region above sea level (in metres)?',
    answer: 580,
    unit: 'm',
    min: 200,
    max: 1000,
    step: 10,
    fact: 'That higher elevation is why cottage country often gets crisp autumn colours two weeks before Toronto.'
  },
  {
    id: 16,
    category: 'HISTORY',
    question: 'In what year was the historic Big Chute Marine Railway first built on the Trent-Severn Waterway?',
    answer: 1917,
    unit: 'Year',
    min: 1880,
    max: 1965,
    step: 1,
    fact: 'It is the only marine railway of its kind in North America, carrying entire boats overland on a giant steel carriage.'
  },
  {
    id: 17,
    category: 'GEOGRAPHY',
    question: 'Approximately how many kilometres long is the entire Trent-Severn Waterway from Lake Ontario to Georgian Bay?',
    answer: 386,
    unit: 'km',
    min: 150,
    max: 650,
    step: 2,
    fact: 'It links 44 locks and dozens of cottage lakes from Trenton all the way up to Port Severn.'
  },
  {
    id: 18,
    category: 'FOOD & CULTURE',
    question: 'In what year did Webers Hamburgers open along Highway 11 near Orillia?',
    answer: 1963,
    unit: 'Year',
    min: 1940,
    max: 1990,
    step: 1,
    fact: 'The lineups became so legendary that Webers built a pedestrian bridge over Highway 11 in 1983.'
  },
  {
    id: 19,
    category: 'NATURE',
    question: 'What is the approximate top speed of a beaver swimming underwater (in km/h)?',
    answer: 8,
    unit: 'km/h',
    min: 2,
    max: 25,
    step: 1,
    fact: 'With webbed hind feet and a flat paddle tail, a startled beaver can slap the water and vanish in a flash.'
  },
  {
    id: 20,
    category: 'GEOGRAPHY',
    question: 'How many islands are said to exist in the famous Thirty Thousand Islands of Georgian Bay (roughly)?',
    answer: 30000,
    unit: 'islands',
    min: 5000,
    max: 50000,
    step: 500,
    fact: 'It is the world’s largest freshwater archipelago, sculpted by retreating Ice Age glaciers.'
  },
  {
    id: 21,
    category: 'HISTORY',
    question: 'In what year did Gravenhurst become known as the official "Gateway to Muskoka" with the arrival of the railway?',
    answer: 1875,
    unit: 'Year',
    min: 1845,
    max: 1915,
    step: 1,
    fact: 'Once the Northern Railway reached Gravenhurst Wharf, steamships carried vacationers straight to their lodges.'
  },
  {
    id: 22,
    category: 'NATURE',
    question: 'How many species of blackflies and mosquitoes roughly call Ontario’s cottage country home? (Approx. mosquito species)',
    answer: 67,
    unit: 'species',
    min: 15,
    max: 150,
    step: 1,
    fact: 'Ontario has about 67 recorded mosquito species—and every single one seems to show up right at dusk.'
  },
  {
    id: 23,
    category: 'GEOGRAPHY',
    question: 'What is the approximate distance from Barrie to Huntsville along Highway 11 in kilometres?',
    answer: 120,
    unit: 'km',
    min: 50,
    max: 220,
    step: 5,
    fact: 'Passing the "45th Parallel" marker halfway north means you are officially halfway to the North Pole!'
  },
  {
    id: 24,
    category: 'HISTORY',
    question: 'In what year was the Canadian Canoe Museum founded (in Peterborough)?',
    answer: 1957,
    unit: 'Year',
    min: 1920,
    max: 1998,
    step: 1,
    fact: 'It holds the world’s largest collection of canoes, kayaks, and paddled watercraft.'
  },
  {
    id: 25,
    category: 'FOOD & CULTURE',
    question: 'How many litres of maple sap does it take, on average, to boil down into 1 litre of pure Ontario maple syrup?',
    answer: 40,
    unit: 'litres',
    min: 15,
    max: 80,
    step: 1,
    fact: 'That 40-to-1 ratio explains why sugar shacks across Muskoka steam away all March and April.'
  },
  {
    id: 26,
    category: 'GEOGRAPHY',
    question: 'How deep is Lake Joseph at its deepest point (in metres)?',
    answer: 93,
    unit: 'm',
    min: 30,
    max: 180,
    step: 1,
    fact: 'At 93 metres deep, Lake Joseph is renowned for its crystal-clear water and chilly spring swims.'
  },
  {
    id: 27,
    category: 'NATURE',
    question: 'Approximately how old is the ancient granite bedrock of the Canadian Shield in Muskoka (in billions of years)?',
    answer: 2.5,
    unit: 'B yrs',
    min: 0.5,
    max: 4.5,
    step: 0.1,
    fact: 'Those smooth pink-and-grey rocks you sunbathe on are older than almost any other surface rock on Earth.'
  },
  {
    id: 28,
    category: 'GEOGRAPHY',
    question: 'Roughly how many kilometres is it from Toronto to Parry Sound via Highway 400?',
    answer: 225,
    unit: 'km',
    min: 100,
    max: 380,
    step: 5,
    fact: 'Parry Sound sits right on Georgian Bay and is home to the world’s deepest freshwater bay.'
  },
  {
    id: 29,
    category: 'HISTORY',
    question: 'What year was Arrowhead Provincial Park opened near Huntsville?',
    answer: 1971,
    unit: 'Year',
    min: 1935,
    max: 1995,
    step: 1,
    fact: 'Today Arrowhead is just as famous in winter for its torch-lit 1.3 km ice skating trail through the pines.'
  },
  {
    id: 30,
    category: 'FOOD & CULTURE',
    question: 'What is the approximate cruising speed of a classic de Havilland DHC-2 Beaver floatplane (in km/h)?',
    answer: 200,
    unit: 'km/h',
    min: 100,
    max: 350,
    step: 5,
    fact: 'Designed in Toronto in 1947, the Beaver is the iconic bush plane of Northern Ontario lakes.'
  },
  {
    id: 31,
    category: 'NATURE',
    question: 'What is the typical wingspan of a Great Blue Heron often spotted wading in Muskoka marshes (in centimetres)?',
    answer: 185,
    unit: 'cm',
    min: 90,
    max: 260,
    step: 5,
    fact: 'Their massive wings beat slowly and majestically as they glide low over lily pads at sunrise.'
  },
  {
    id: 32,
    category: 'GEOGRAPHY',
    question: 'How many locks are along the historic Trent-Severn Waterway?',
    answer: 44,
    unit: 'locks',
    min: 15,
    max: 80,
    step: 1,
    fact: 'Including the world-famous Peterborough Lift Lock, which hoists boats 19.8 metres straight into the air.'
  },
  // --- TORONTO & GTA ---
  { id: 33, category: 'TORONTO & GTA', question: 'What is the height of the CN Tower in metres (to the tip of its antenna)?', answer: 553, unit: 'm', min: 300, max: 800, step: 1, fact: 'Completed in 1976, the CN Tower held the record as the world’s tallest free-standing structure for 32 years.' },
  { id: 34, category: 'TORONTO & GTA', question: 'In what year did the CN Tower officially open to the public?', answer: 1976, unit: 'Year', min: 1955, max: 1995, step: 1, fact: 'More than 2 million visitors take the glass-fronted elevators up to its observation decks every year.' },
  { id: 35, category: 'TORONTO & GTA', question: 'In what year did Toronto’s Yonge Street subway line—Canada’s first—open?', answer: 1954, unit: 'Year', min: 1930, max: 1980, step: 1, fact: 'The original Line 1 ran 7.4 kilometres between Union Station and Eglinton.' },
  { id: 36, category: 'TORONTO & GTA', question: 'Approximately how many islands make up the Toronto Islands archipelago in Lake Ontario?', answer: 15, unit: 'islands', min: 3, max: 40, step: 1, fact: 'The islands form one of the largest urban car-free communities in North America.' },
  { id: 37, category: 'TORONTO & GTA', question: 'In what year did Casa Loma open as Sir Henry Pellatt’s Gothic Revival castle?', answer: 1914, unit: 'Year', min: 1885, max: 1945, step: 1, fact: 'It contains 98 rooms, secret passageways, and an 800-foot underground tunnel to the stables.' },
  { id: 38, category: 'TORONTO & GTA', question: 'How many rooms are inside Toronto’s historic Casa Loma?', answer: 98, unit: 'rooms', min: 30, max: 200, step: 1, fact: 'At the time of its completion, it was the largest private residence in Canada.' },
  { id: 39, category: 'TORONTO & GTA', question: 'In what year did the Royal Ontario Museum (ROM) first open to the public?', answer: 1914, unit: 'Year', min: 1880, max: 1950, step: 1, fact: 'The iconic Michael Lee-Chin Crystal addition opened in 2007.' },
  { id: 40, category: 'TORONTO & GTA', question: 'What year was the St. Lawrence Market’s South Market building originally constructed?', answer: 1902, unit: 'Year', min: 1850, max: 1945, step: 1, fact: 'It incorporates the brick facade of Toronto’s second City Hall from 1845.' },
  { id: 41, category: 'TORONTO & GTA', question: 'In what year did the Toronto Zoo open in Scarborough?', answer: 1974, unit: 'Year', min: 1950, max: 1995, step: 1, fact: 'Covering 287 hectares, it is the largest zoo in Canada.' },
  { id: 42, category: 'TORONTO & GTA', question: 'Approximately how many hectares does the Toronto Zoo cover?', answer: 287, unit: 'ha', min: 50, max: 600, step: 5, fact: 'The zoo is divided into seven zoogeographic regions featuring over 5,000 animals.' },
  { id: 43, category: 'TORONTO & GTA', question: 'What year did the Rogers Centre (originally SkyDome) open with its retractable roof?', answer: 1989, unit: 'Year', min: 1970, max: 2005, step: 1, fact: 'It was the first stadium in the world with a fully retractable motorized roof.' },
  { id: 44, category: 'TORONTO & GTA', question: 'In what year was Toronto officially incorporated as a city?', answer: 1834, unit: 'Year', min: 1790, max: 1885, step: 1, fact: 'Previously known as the Town of York, its first mayor was William Lyon Mackenzie.' },
  { id: 45, category: 'TORONTO & GTA', question: 'What is the approximate length of Toronto’s PATH underground pedestrian network in kilometres?', answer: 30, unit: 'km', min: 5, max: 60, step: 1, fact: 'It links over 75 buildings and more than 1,200 shops beneath the downtown core.' },
  { id: 46, category: 'TORONTO & GTA', question: 'In what year did the first Toronto International Film Festival (TIFF) take place?', answer: 1976, unit: 'Year', min: 1955, max: 1995, step: 1, fact: 'Originally called the Festival of Festivals, it is now one of the largest public film festivals on Earth.' },
  { id: 47, category: 'TORONTO & GTA', question: 'In what year did High Park become a public park in Toronto?', answer: 1876, unit: 'Year', min: 1840, max: 1920, step: 1, fact: 'Its famous cherry blossom trees were gifted by the Japanese ambassador to Canada in 1959.' },
  { id: 48, category: 'TORONTO & GTA', question: 'How many steps does it take to climb the CN Tower’s emergency staircase during the charity climb?', answer: 1776, unit: 'steps', min: 800, max: 3000, step: 10, fact: 'The fastest climbers sprint all 144 flights in under 10 minutes!' },
  // --- OTTAWA & EASTERN ONTARIO ---
  { id: 49, category: 'OTTAWA', question: 'What is the height of the Peace Tower on Parliament Hill in Ottawa (in metres)?', answer: 92, unit: 'm', min: 40, max: 180, step: 1, fact: 'Its carillon houses 53 bronze bells ranging from 4.5 kilograms to over 10 tonnes.' },
  { id: 50, category: 'OTTAWA', question: 'How many bells are inside the Peace Tower Carillon in Ottawa?', answer: 53, unit: 'bells', min: 12, max: 100, step: 1, fact: 'The bells were cast in England and first rang out on Dominion Day in 1927.' },
  { id: 51, category: 'OTTAWA', question: 'In what year did Queen Victoria choose Ottawa as the capital of the Province of Canada?', answer: 1857, unit: 'Year', min: 1820, max: 1890, step: 1, fact: 'Its central location between Montreal and Toronto—and distance from the U.S. border—won the honour.' },
  { id: 52, category: 'OTTAWA', question: 'What is the total length of the Rideau Canal between Ottawa and Kingston (in kilometres)?', answer: 202, unit: 'km', min: 80, max: 380, step: 2, fact: 'Opened in 1832, it is the oldest continuously operated canal system in North America.' },
  { id: 53, category: 'OTTAWA', question: 'In what year was the Rideau Canal completed and opened?', answer: 1832, unit: 'Year', min: 1795, max: 1875, step: 1, fact: 'In winter, a 7.8 km stretch in Ottawa becomes the world’s largest naturally frozen skating rink.' },
  { id: 54, category: 'OTTAWA', question: 'How many locks are along the Rideau Canal system?', answer: 47, unit: 'locks', min: 15, max: 90, step: 1, fact: 'Many of the original hand-cranked stone locks are still operated manually by Parks Canada staff.' },
  { id: 55, category: 'OTTAWA', question: 'In what year was Ottawa’s iconic ByWard Market established by Lt.-Col. John By?', answer: 1826, unit: 'Year', min: 1795, max: 1875, step: 1, fact: 'It is one of Canada’s oldest and largest public markets.' },
  { id: 56, category: 'OTTAWA', question: 'Approximately how many tulip bulbs are planted across Ottawa every year for the Canadian Tulip Festival?', answer: 1000000, unit: 'tulips', min: 100000, max: 2500000, step: 50000, fact: 'The tradition began in 1945 when the Dutch royal family gifted bulbs to thank Canada for WWII refuge.' },
  { id: 57, category: 'OTTAWA', question: 'In what year was the Canadian Tulip Festival in Ottawa first officially held?', answer: 1953, unit: 'Year', min: 1935, max: 1980, step: 1, fact: 'It is now the largest tulip festival in the world.' },
  { id: 58, category: 'OTTAWA', question: 'In what year did the devastating fire destroy Parliament’s original Centre Block in Ottawa?', answer: 1916, unit: 'Year', min: 1885, max: 1945, step: 1, fact: 'The Library of Parliament survived thanks to a quick-thinking clerk who shut the heavy iron fire doors.' },
  { id: 59, category: 'OTTAWA', question: 'What year was the National Gallery of Canada’s current glass building in Ottawa opened?', answer: 1988, unit: 'Year', min: 1960, max: 2010, step: 1, fact: 'Designed by Moshe Safdie, its plaza is guarded by "Maman," a 9-metre bronze spider sculpture.' },
  { id: 60, category: 'OTTAWA', question: 'In what year was Queen’s University founded in Kingston, Ontario?', answer: 1841, unit: 'Year', min: 1805, max: 1885, step: 1, fact: 'It was established by royal charter from Queen Victoria.' },
  { id: 61, category: 'OTTAWA', question: 'How many islands roughly make up the Thousand Islands archipelago in the St. Lawrence River near Kingston?', answer: 1864, unit: 'islands', min: 600, max: 3500, step: 20, fact: 'To count as an island, it must stay above water year-round and support at least one living tree.' },
  { id: 62, category: 'OTTAWA', question: 'In what year was Old Fort Henry in Kingston originally built?', answer: 1813, unit: 'Year', min: 1780, max: 1865, step: 1, fact: 'The current limestone citadel was rebuilt between 1832 and 1837 to defend the naval dockyard.' },
  // --- NIAGARA ---
  { id: 63, category: 'NIAGARA', question: 'What is the vertical drop height of Niagara’s Horseshoe Falls in metres?', answer: 51, unit: 'm', min: 25, max: 110, step: 1, fact: 'Over 168,000 cubic metres of water thunder over the crestline every minute during peak daytime flow.' },
  { id: 64, category: 'NIAGARA', question: 'In what year did the first Welland Canal open, linking Lake Ontario and Lake Erie?', answer: 1829, unit: 'Year', min: 1790, max: 1875, step: 1, fact: 'It allowed ships to bypass the mighty barrier of Niagara Falls.' },
  { id: 65, category: 'NIAGARA', question: 'How many locks does the modern Welland Canal use to lift ships over the Niagara Escarpment?', answer: 8, unit: 'locks', min: 3, max: 20, step: 1, fact: 'The canal lifts vessels a total of 99.5 metres between Lake Ontario and Lake Erie.' },
  { id: 66, category: 'NIAGARA', question: 'In what year did daredevil Annie Edson Taylor become the first person to survive going over Niagara Falls in a barrel?', answer: 1901, unit: 'Year', min: 1875, max: 1935, step: 1, fact: 'She was a 63-year-old schoolteacher hoping to pay off her debts.' },
  { id: 67, category: 'NIAGARA', question: 'What is the height of the Skylon Tower overlooking Niagara Falls (in metres)?', answer: 160, unit: 'm', min: 80, max: 300, step: 2, fact: 'Its Yellow Bug elevators whisk visitors to the top in just 52 seconds.' },
  { id: 68, category: 'NIAGARA', question: 'In what year did the Maid of the Mist boat tours officially begin operating at Niagara Falls?', answer: 1846, unit: 'Year', min: 1815, max: 1895, step: 1, fact: 'The very first boat was a coal-fired ferry carrying mail, cargo, and passengers.' },
  { id: 69, category: 'NIAGARA', question: 'Approximately how many years ago were Niagara Falls formed by retreating glaciers?', answer: 12000, unit: 'years', min: 4000, max: 25000, step: 500, fact: 'Since then, erosion has carved the gorge roughly 11 kilometres back from Queenston.' },
  { id: 70, category: 'NIAGARA', question: 'In what year was the Niagara Parks Commission established?', answer: 1885, unit: 'Year', min: 1850, max: 1930, step: 1, fact: 'It was created to preserve the natural beauty of the falls from uncontrolled commercial development.' },
  { id: 71, category: 'NIAGARA', question: 'How many kilometres long is the entire Bruce Trail along the Niagara Escarpment?', answer: 900, unit: 'km', min: 400, max: 1500, step: 10, fact: 'It stretches from Queenston Heights all the way to Tobermory on the tip of the Bruce Peninsula.' },
  // --- SOUTHWESTERN ONTARIO ---
  { id: 72, category: 'SOUTHWEST', question: 'In what year was the first Stratford Festival held in Stratford, Ontario?', answer: 1953, unit: 'Year', min: 1925, max: 1980, step: 1, fact: 'Its inaugural season took place inside a massive canvas tent with Alec Guinness starring in Richard III.' },
  { id: 73, category: 'SOUTHWEST', question: 'In what year was Western University founded in London, Ontario?', answer: 1878, unit: 'Year', min: 1840, max: 1920, step: 1, fact: 'Originally called the Western University of London, it is home to the iconic University College tower.' },
  { id: 74, category: 'SOUTHWEST', question: 'In what year did Sir Frederick Banting co-discover insulin in London and Toronto?', answer: 1921, unit: 'Year', min: 1895, max: 1945, step: 1, fact: 'Banting famously woke up at 2 a.m. in his London, Ontario bedroom with the idea that saved millions of lives.' },
  { id: 75, category: 'SOUTHWEST', question: 'What is the approximate latitude of Point Pelee National Park—Canada’s southernmost mainland point (in degrees North)?', answer: 41.9, unit: '°N', min: 38, max: 46, step: 0.1, fact: 'That puts Point Pelee at roughly the same latitude as Rome, Italy and Northern California!' },
  { id: 76, category: 'SOUTHWEST', question: 'In what year was Point Pelee National Park established?', answer: 1918, unit: 'Year', min: 1885, max: 1955, step: 1, fact: 'It is one of the best birdwatching and monarch butterfly migration spots in North America.' },
  { id: 77, category: 'SOUTHWEST', question: 'In what year did the Ambassador Bridge between Windsor and Detroit open?', answer: 1929, unit: 'Year', min: 1900, max: 1960, step: 1, fact: 'It remains one of the busiest international border crossings in North America.' },
  { id: 78, category: 'SOUTHWEST', question: 'In what year was the University of Waterloo founded?', answer: 1957, unit: 'Year', min: 1925, max: 1985, step: 1, fact: 'It pioneered the world’s largest post-secondary co-operative education program.' },
  { id: 79, category: 'SOUTHWEST', question: 'Approximately how many people attend Kitchener-Waterloo’s Oktoberfest in a typical peak year?', answer: 700000, unit: 'visitors', min: 150000, max: 1500000, step: 25000, fact: 'It is the largest Bavarian festival in North America.' },
  { id: 80, category: 'SOUTHWEST', question: 'In what year was Canada’s first commercial oil well struck in Oil Springs, Ontario?', answer: 1858, unit: 'Year', min: 1825, max: 1900, step: 1, fact: 'James Miller Williams beat Pennsylvania’s famous Drake Well by a full year.' },
  { id: 81, category: 'SOUTHWEST', question: 'What is the approximate length of the Grand River flowing through Southern Ontario to Lake Erie (in kilometres)?', answer: 280, unit: 'km', min: 100, max: 500, step: 5, fact: 'It is the largest river flowing entirely within southern Ontario.' },
  { id: 82, category: 'SOUTHWEST', question: 'Approximately how many kilometres of sandy shoreline does Wasaga Beach have (the world’s longest freshwater beach)?', answer: 14, unit: 'km', min: 4, max: 35, step: 1, fact: 'On hot summer weekends, Wasaga Beach attracts tens of thousands of sunbathers to Georgian Bay.' },
  // --- NORTHERN ONTARIO ---
  { id: 83, category: 'NORTHERN ONT', question: 'In what year was Sudbury’s iconic "Big Nickel" monument built?', answer: 1964, unit: 'Year', min: 1940, max: 1990, step: 1, fact: 'Standing 9 metres tall, it is a replica of a 1951 Canadian five-cent coin.' },
  { id: 84, category: 'NORTHERN ONT', question: 'How tall is Sudbury’s famous Big Nickel statue (in metres)?', answer: 9, unit: 'm', min: 3, max: 25, step: 0.5, fact: 'It weighs over 13,000 kilograms and overlooks the Dynamic Earth science centre.' },
  { id: 85, category: 'NORTHERN ONT', question: 'Approximately how many years ago did the meteorite impact create the Sudbury Basin crater (in billions of years)?', answer: 1.85, unit: 'B yrs', min: 0.5, max: 3.5, step: 0.05, fact: 'It is the third-largest known impact crater on Earth and the source of Sudbury’s rich nickel deposits.' },
  { id: 86, category: 'NORTHERN ONT', question: 'What is the height of Kakabeka Falls—the "Niagara of the North"—near Thunder Bay (in metres)?', answer: 40, unit: 'm', min: 15, max: 90, step: 1, fact: 'The Kaministiquia River plunges over ancient shale rock packed with 1.6-billion-year-old fossils.' },
  { id: 87, category: 'NORTHERN ONT', question: 'In what year was the giant Terry Fox Memorial unveiled overlooking Thunder Bay?', answer: 1982, unit: 'Year', min: 1975, max: 2000, step: 1, fact: 'The 2.7-metre bronze statue stands just east of where Terry was forced to end his Marathon of Hope.' },
  { id: 88, category: 'NORTHERN ONT', question: 'In what year did the Ontario towns of Fort William and Port Arthur merge to become Thunder Bay?', answer: 1970, unit: 'Year', min: 1945, max: 1990, step: 1, fact: 'Residents voted on the new name in a 1969 plebiscite—choosing Thunder Bay over Lakehead.' },
  { id: 89, category: 'NORTHERN ONT', question: 'In what year was the original Wawa Goose statue first erected along the Trans-Canada Highway?', answer: 1960, unit: 'Year', min: 1935, max: 1990, step: 1, fact: 'Built to attract highway travellers after the bypass opened, it has become one of Ontario’s top roadside icons.' },
  { id: 90, category: 'NORTHERN ONT', question: 'What is the maximum depth of Lake Superior, bordering Northern Ontario (in metres)?', answer: 406, unit: 'm', min: 150, max: 700, step: 2, fact: 'Lake Superior holds 10% of all the world’s fresh surface water.' },
  { id: 91, category: 'NORTHERN ONT', question: 'In what year was Science North opened in Sudbury?', answer: 1984, unit: 'Year', min: 1960, max: 2005, step: 1, fact: 'Its two buildings are shaped like giant snowflakes resting on the granite shoreline of Ramsey Lake.' },
  { id: 92, category: 'NORTHERN ONT', question: 'Roughly how many kilometres long is the Trans-Canada Highway stretch through Ontario?', answer: 1960, unit: 'km', min: 900, max: 3200, step: 20, fact: 'Driving from the Manitoba border to the Quebec border takes roughly 22 hours of pure highway.' },
  { id: 93, category: 'NORTHERN ONT', question: 'What is the approximate area of Polar Bear Provincial Park on Hudson Bay (in km²)?', answer: 23552, unit: 'km²', min: 5000, max: 45000, step: 200, fact: 'Accessible only by air or boat, it is the largest provincial park in Ontario.' },
  { id: 94, category: 'NORTHERN ONT', question: 'Approximately how many lakes are estimated to exist across the entire province of Ontario?', answer: 250000, unit: 'lakes', min: 50000, max: 500000, step: 5000, fact: 'Ontario contains roughly one-fifth of the world’s fresh water!' },
  // --- SPORTS ---
  { id: 95, category: 'SPORTS', question: 'In what year did the Toronto Maple Leafs win their most recent Stanley Cup?', answer: 1967, unit: 'Year', min: 1945, max: 1995, step: 1, fact: 'They defeated the Montreal Canadiens in six games on May 2, 1967.' },
  { id: 96, category: 'SPORTS', question: 'How many Stanley Cup championships have the Toronto Maple Leafs won in franchise history?', answer: 13, unit: 'Cups', min: 5, max: 28, step: 1, fact: 'That ranks second all-time in NHL history behind only the Montreal Canadiens.' },
  { id: 97, category: 'SPORTS', question: 'In what year did the Toronto Blue Jays win their first World Series?', answer: 1992, unit: 'Year', min: 1977, max: 2010, step: 1, fact: 'They followed it up with Joe Carter’s walk-off home run to repeat in 1993.' },
  { id: 98, category: 'SPORTS', question: 'In what year did the Toronto Raptors win their first NBA Championship?', answer: 2019, unit: 'Year', min: 2000, max: 2026, step: 1, fact: 'Kawhi Leonard’s four-bounce buzzer beater in Game 7 against Philadelphia remains an iconic Canadian sports moment.' },
  { id: 99, category: 'SPORTS', question: 'In what year did the Toronto Raptors play their very first NBA regular-season game?', answer: 1995, unit: 'Year', min: 1980, max: 2010, step: 1, fact: 'They defeated the New Jersey Nets at the SkyDome on November 3, 1995.' },
  { id: 100, category: 'SPORTS', question: 'In what year was the Hockey Hall of Fame originally founded in Kingston, Ontario (before moving to Toronto)?', answer: 1943, unit: 'Year', min: 1915, max: 1970, step: 1, fact: 'It permanently opened in Toronto in 1961 and moved into its current historic bank building in 1993.' },
  { id: 101, category: 'SPORTS', question: 'In what year did the modern Ottawa Senators play their first NHL game back in the league?', answer: 1992, unit: 'Year', min: 1975, max: 2008, step: 1, fact: 'The original Ottawa Senators won 11 Stanley Cups between 1903 and 1927.' },
  { id: 102, category: 'SPORTS', question: 'How many career NHL points did Brantford-born legend Wayne Gretzky record?', answer: 2857, unit: 'points', min: 1500, max: 3600, step: 1, fact: 'Even if Gretzky had never scored a single goal, his 1,963 assists would still make him the NHL’s all-time points leader.' },
  { id: 103, category: 'SPORTS', question: 'In what year did Toronto’s Marilyn Bell become the first person to swim across Lake Ontario?', answer: 1954, unit: 'Year', min: 1925, max: 1980, step: 1, fact: 'She was just 16 years old when she completed the gruelling 51-kilometre swim in 20 hours and 59 minutes.' },
  { id: 104, category: 'SPORTS', question: 'In what year did the Hamilton Tiger-Cats franchise officially form from a merger?', answer: 1950, unit: 'Year', min: 1920, max: 1980, step: 1, fact: 'The Tigers and Wildcats merged to unite Hamilton’s proud football heritage.' },
  { id: 105, category: 'SPORTS', question: 'How many Olympic gold medals did Canadian sprinter Donovan Bailey (of Oakville) win at the 1996 Atlanta Games?', answer: 2, unit: 'golds', min: 0, max: 6, step: 1, fact: 'He won gold in the 100m in a then-world-record 9.84 seconds and anchored the winning 4×100m relay.' },
  // --- FOOD, CULTURE & INFRASTRUCTURE ---
  { id: 106, category: 'FOOD & CULTURE', question: 'In what year was the very first Tim Hortons donut shop opened in Hamilton, Ontario?', answer: 1964, unit: 'Year', min: 1940, max: 1990, step: 1, fact: 'Opened at 65 Ottawa Street North, the original location still stands today with a museum upstairs.' },
  { id: 107, category: 'FOOD & CULTURE', question: 'In what year did the Carousel Bakery in Toronto’s St. Lawrence Market first open (famous for its peameal bacon sandwich)?', answer: 1979, unit: 'Year', min: 1950, max: 2005, step: 1, fact: 'Peameal bacon was originally invented in Toronto by William Davies in the late 1800s.' },
  { id: 108, category: 'FOOD & CULTURE', question: 'In what year was BeaverTails founded in Killaloe, Ontario?', answer: 1978, unit: 'Year', min: 1955, max: 2000, step: 1, fact: 'The fried pastry became a staple of Ottawa’s Rideau Canal Skateway soon after.' },
  { id: 109, category: 'INFRASTRUCTURE', question: 'What is the total length of Ontario’s Highway 401 from Windsor to the Quebec border (in kilometres)?', answer: 828, unit: 'km', min: 400, max: 1400, step: 2, fact: 'Through Toronto, Highway 401 is the busiest highway in North America.' },
  { id: 110, category: 'INFRASTRUCTURE', question: 'In what year was Ontario’s Queen Elizabeth Way (QEW) officially dedicated as North America’s first intercity divided highway?', answer: 1939, unit: 'Year', min: 1915, max: 1965, step: 1, fact: 'It was named in honour of Queen Elizabeth during the 1939 Royal Tour.' },
  { id: 111, category: 'INFRASTRUCTURE', question: 'In what year did the GO Transit rail service officially launch in the Greater Toronto Area?', answer: 1967, unit: 'Year', min: 1945, max: 1990, step: 1, fact: 'Its very first train ran from Oakville to Pickering along Lake Ontario.' },
  { id: 112, category: 'GEOGRAPHY', question: 'Approximately how much of Canada’s total population lives in Ontario (as a percentage)?', answer: 39, unit: '%', min: 15, max: 65, step: 1, fact: 'Ontario is by far Canada’s most populous province, with over 16 million residents.' },
  { id: 113, category: 'GEOGRAPHY', question: 'In what year did Ontario join Confederation as one of Canada’s four original provinces?', answer: 1867, unit: 'Year', min: 1825, max: 1915, step: 1, fact: 'It entered alongside Quebec, Nova Scotia, and New Brunswick on July 1, 1867.' },
  { id: 114, category: 'HISTORY', question: 'In what year was the Ontario motto "Yours to Discover" first introduced on licence plates?', answer: 1982, unit: 'Year', min: 1960, max: 2005, step: 1, fact: 'It replaced "Keep It Beautiful" and quickly became one of the most recognizable slogans in Canada.' },
  { id: 115, category: 'HISTORY', question: 'In what year was the Group of Seven landscape painters’ very first exhibition held in Toronto?', answer: 1920, unit: 'Year', min: 1895, max: 1950, step: 1, fact: 'Their bold brushwork captured Algonquin Park, Georgian Bay, and Algoma like never before.' },
  { id: 116, category: 'NATURE', question: 'What is the total area of the province of Ontario in thousands of square kilometres?', answer: 1076, unit: 'k km²', min: 500, max: 2000, step: 10, fact: 'Ontario is larger than France and Spain combined!' },
  { id: 117, category: 'NATURE', question: 'How many provincial parks are roughly managed by Ontario Parks across the province?', answer: 340, unit: 'parks', min: 100, max: 600, step: 5, fact: 'Over 100 of them offer camping, backcountry paddling, and shoreline trails.' },
  { id: 118, category: 'HISTORY', question: 'In what year was the white trillium officially adopted as Ontario’s floral emblem?', answer: 1937, unit: 'Year', min: 1895, max: 1975, step: 1, fact: 'It blooms across Southern and Central Ontario woodland floors every April and May.' },
  { id: 119, category: 'NATURE', question: 'What is the approximate maximum length of an Eastern White Pine—Ontario’s official provincial tree (in metres)?', answer: 50, unit: 'm', min: 20, max: 90, step: 1, fact: 'Some ancient old-growth white pines in Temagami and Algonquin are over 300 years old.' },
  { id: 120, category: 'GEOGRAPHY', question: 'How many Great Lakes directly border the province of Ontario?', answer: 4, unit: 'lakes', min: 1, max: 6, step: 1, fact: 'Superior, Huron, Erie, and Ontario all touch the province—only Lake Michigan stays entirely in the U.S.' },
  // --- ADDITIONAL ONTARIO CITIES, PARKS, RIVERS, EVENTS & TRIVIA ---
  { id: 121, category: 'GEOGRAPHY', question: 'Roughly how many kilometres is it by road from Toronto to Ottawa?', answer: 450, unit: 'km', min: 200, max: 750, step: 5, fact: 'Following Highway 401 and Highway 416 takes roughly 4.5 to 5 hours depending on traffic.' },
  { id: 122, category: 'GEOGRAPHY', question: 'Roughly how many kilometres is it by road from Toronto to Niagara Falls?', answer: 130, unit: 'km', min: 50, max: 260, step: 5, fact: 'On a clear day, you can actually see the CN Tower skyline across Lake Ontario from the Niagara shore.' },
  { id: 123, category: 'GEOGRAPHY', question: 'Roughly how many kilometres is it by road from Toronto to Sudbury?', answer: 390, unit: 'km', min: 180, max: 650, step: 5, fact: 'Highway 400 merges onto Highway 69, winding past granite ridges and French River bridges.' },
  { id: 124, category: 'GEOGRAPHY', question: 'Roughly how many kilometres is it by road from Toronto to London, Ontario?', answer: 190, unit: 'km', min: 80, max: 350, step: 5, fact: 'London is famously known as the "Forest City" along the Thames River.' },
  { id: 125, category: 'GEOGRAPHY', question: 'Roughly how many kilometres is it by road from Toronto to Kingston?', answer: 265, unit: 'km', min: 120, max: 450, step: 5, fact: 'Kingston sits where Lake Ontario narrows into the St. Lawrence River.' },
  { id: 126, category: 'GEOGRAPHY', question: 'Roughly how many kilometres is it by road from Toronto to Windsor?', answer: 370, unit: 'km', min: 180, max: 600, step: 5, fact: 'Windsor is the only major Canadian city located south of Detroit, Michigan.' },
  { id: 127, category: 'GEOGRAPHY', question: 'Roughly how many kilometres is it by road from Ottawa to Kingston?', answer: 195, unit: 'km', min: 80, max: 340, step: 5, fact: 'Both cities bookend the historic 202-kilometre Rideau Canal.' },
  { id: 128, category: 'GEOGRAPHY', question: 'Roughly how many kilometres is it by road from Sudbury to Sault Ste. Marie?', answer: 305, unit: 'km', min: 140, max: 520, step: 5, fact: 'Highway 17 hugs the sparkling North Channel of Lake Huron.' },
  { id: 129, category: 'GEOGRAPHY', question: 'Roughly how many kilometres is it by road from Sault Ste. Marie to Thunder Bay?', answer: 700, unit: 'km', min: 350, max: 1200, step: 10, fact: 'That scenic drive along the north shore of Lake Superior is one of Canada’s finest road trips.' },
  { id: 130, category: 'GEOGRAPHY', question: 'What is the height of Ishpatina Ridge—the highest point in Ontario (in metres above sea level)?', answer: 693, unit: 'm', min: 350, max: 1200, step: 5, fact: 'Located deep in Lady Evelyn-Smoothwater Provincial Park, it takes a canoe trip and hike to reach.' },
  { id: 131, category: 'NATURE', question: 'What is the maximum depth of Lake Huron (in metres)?', answer: 229, unit: 'm', min: 80, max: 400, step: 2, fact: 'By surface area, Lake Huron is the fourth-largest lake in the world.' },
  { id: 132, category: 'NATURE', question: 'What is the maximum depth of Lake Ontario (in metres)?', answer: 244, unit: 'm', min: 80, max: 420, step: 2, fact: 'Despite being the smallest Great Lake by surface area, Lake Ontario holds more water than Lake Erie.' },
  { id: 133, category: 'NATURE', question: 'What is the maximum depth of Lake Erie (in metres)?', answer: 64, unit: 'm', min: 20, max: 150, step: 1, fact: 'Because it is the shallowest Great Lake, Lake Erie warms up fastest in summer and freezes most completely in winter.' },
  { id: 134, category: 'GEOGRAPHY', question: 'What is the total length of the Ottawa River separating Ontario and Quebec (in kilometres)?', answer: 1271, unit: 'km', min: 600, max: 2000, step: 10, fact: 'The river served as a vital Indigenous trade route and fur-trade highway for centuries.' },
  { id: 135, category: 'GEOGRAPHY', question: 'How many municipalities are in Ontario (approximately)?', answer: 444, unit: 'munis', min: 150, max: 800, step: 2, fact: 'They range from tiny northern townships to the City of Toronto with over 3 million residents.' },
  { id: 136, category: 'HISTORY', question: 'In what year was the Canadian National Exhibition (CNE) in Toronto first held?', answer: 1879, unit: 'Year', min: 1845, max: 1920, step: 1, fact: 'Known simply as "The Ex," it marks the unofficial end of summer across Ontario every August.' },
  { id: 137, category: 'HISTORY', question: 'In what year was the Ontario Science Centre originally opened in Toronto?', answer: 1969, unit: 'Year', min: 1945, max: 1995, step: 1, fact: 'It was one of the world’s first interactive science museums.' },
  { id: 138, category: 'HISTORY', question: 'In what year was the Royal Agricultural Winter Fair first held in Toronto?', answer: 1922, unit: 'Year', min: 1890, max: 1955, step: 1, fact: 'It is the largest combined indoor agricultural and equestrian show in the world.' },
  { id: 139, category: 'HISTORY', question: 'In what year was Upper Canada Village opened near Morrisburg?', answer: 1961, unit: 'Year', min: 1935, max: 1985, step: 1, fact: 'Its historic buildings were relocated to save them before the St. Lawrence Seaway flooding.' },
  { id: 140, category: 'HISTORY', question: 'In what year was the St. Lawrence Seaway officially opened by Queen Elizabeth II and President Eisenhower?', answer: 1959, unit: 'Year', min: 1930, max: 1985, step: 1, fact: 'It allows ocean-going vessels to sail all the way into the Great Lakes.' },
  { id: 141, category: 'HISTORY', question: 'In what year did the Battle of Queenston Heights take place during the War of 1812?', answer: 1812, unit: 'Year', min: 1795, max: 1840, step: 1, fact: 'Brock’s Monument stands 56 metres tall on the Niagara Escarpment in honour of General Sir Isaac Brock.' },
  { id: 142, category: 'HISTORY', question: 'In what year did the Underground Railroad’s famous Buxton Settlement open in Southwestern Ontario?', answer: 1849, unit: 'Year', min: 1815, max: 1880, step: 1, fact: 'The Elgin Settlement became one of the most successful Black refugee communities in Canada.' },
  { id: 143, category: 'NATURE', question: 'How many kilometres wide is Manitoulin Island in Lake Huron—the world’s largest freshwater island (approx. length)?', answer: 130, unit: 'km', min: 50, max: 250, step: 5, fact: 'Manitoulin even has over 100 inland lakes of its own—including Lake Manitou, the world’s largest lake on an island in a lake!' },
  { id: 144, category: 'NATURE', question: 'How many inland lakes are found on Manitoulin Island?', answer: 108, unit: 'lakes', min: 25, max: 250, step: 2, fact: 'Some of those lakes even contain their own small islands.' },
  { id: 145, category: 'FOOD & CULTURE', question: 'How many butter tarts are roughly sold in a single day at the Ontario’s Best Butter Tart Festival in Midland?', answer: 200000, unit: 'tarts', min: 40000, max: 450000, step: 5000, fact: 'Over 60,000 butter tart fans flock to Midland on Georgian Bay every June.' },
  { id: 146, category: 'FOOD & CULTURE', question: 'In what year was the Ontario’s Best Butter Tart Festival in Midland first held?', answer: 2013, unit: 'Year', min: 1995, max: 2024, step: 1, fact: 'Bakers compete in both Traditional and Wild Style categories.' },
  { id: 147, category: 'FOOD & CULTURE', question: 'What is the approximate number of wineries in Ontario’s Niagara Peninsula wine region?', answer: 100, unit: 'wineries', min: 25, max: 250, step: 5, fact: 'Niagara is world-famous for its cool-climate Riesling, Chardonnay, and sweet Icewine.' },
  { id: 148, category: 'FOOD & CULTURE', question: 'At what maximum temperature (in °C) must grapes be frozen on the vine to be legally harvested for Ontario Icewine?', answer: -8, unit: '°C', min: -20, max: 0, step: 1, fact: 'Pickers often harvest the frozen grapes in the middle of the night by headlamp.' },
  { id: 149, category: 'HISTORY', question: 'In what year was the Stratford Perth Museum’s famous Justin Bieber hometown exhibit launched? (Year Bieber was born in London, ON)', answer: 1994, unit: 'Year', min: 1980, max: 2006, step: 1, fact: 'Raised in Stratford, Ontario, he started by busking on the steps of the Avon Theatre.' },
  { id: 150, category: 'HISTORY', question: 'In what year was astronaut Roberta Bondar—from Sault Ste. Marie—the first Canadian woman in space?', answer: 1992, unit: 'Year', min: 1975, max: 2010, step: 1, fact: 'She flew aboard Space Shuttle Discovery during mission STS-42.' },
  { id: 151, category: 'TORONTO & GTA', question: 'In what year did the Toronto streetcar system begin operating electric streetcars?', answer: 1892, unit: 'Year', min: 1860, max: 1930, step: 1, fact: 'Toronto operates the largest streetcar system in North America.' },
  { id: 152, category: 'TORONTO & GTA', question: 'How many subway stations are currently on the TTC network (roughly)?', answer: 70, unit: 'stations', min: 35, max: 120, step: 1, fact: 'Line 1 Yonge-University is the busiest rapid transit line in Canada.' },
  { id: 153, category: 'OTTAWA', question: 'How many provinces and territories are represented on the flags flying along the Rideau Canal / Confederation Boulevard?', answer: 13, unit: 'flags', min: 5, max: 25, step: 1, fact: 'Ten provinces and three territories fly proudly across the capital.' },
  { id: 154, category: 'NATURE', question: 'In what year was Bruce Peninsula National Park established near Tobermory?', answer: 1987, unit: 'Year', min: 1955, max: 2010, step: 1, fact: 'The turquoise waters of the Grotto are among Ontario’s most photographed natural wonders.' },
  { id: 155, category: 'NATURE', question: 'How many shipwrecks lie preserved in Fathom Five National Marine Park near Tobermory (approximately)?', answer: 22, unit: 'wrecks', min: 5, max: 60, step: 1, fact: 'Glass-bottom tour boats glide right over the Sweepstakes schooner, which sank in 1885.' },
  { id: 156, category: 'HISTORY', question: 'In what year was the Agawa Canyon Tour Train first operated in Algoma Country north of Sault Ste. Marie?', answer: 1961, unit: 'Year', min: 1935, max: 1990, step: 1, fact: 'Every autumn, its fall-colour excursion draws leaf-peepers from around the globe.' },
  { id: 157, category: 'NATURE', question: 'What is the approximate length of the historic Rideau Trail between Kingston and Ottawa (in kilometres)?', answer: 387, unit: 'km', min: 150, max: 650, step: 5, fact: 'It winds through Frontenac Provincial Park, heritage towns, and rural woodlands.' },
  { id: 158, category: 'FOOD & CULTURE', question: 'In what year was Canada’s Wonderland amusement park opened in Vaughan, Ontario?', answer: 1981, unit: 'Year', min: 1960, max: 2000, step: 1, fact: 'It features over 200 attractions, including the towering Leviathan roller coaster.' },
  { id: 159, category: 'TORONTO & GTA', question: 'How tall is the Leviathan roller coaster at Canada’s Wonderland (in metres)?', answer: 93, unit: 'm', min: 45, max: 160, step: 1, fact: 'At 93.3 metres (306 feet), riders hit speeds of up to 148 km/h!' },
  { id: 160, category: 'HISTORY', question: 'In what year was the historic Cheltenham Badlands red-clay landscape near Caledon formed by erosion? (Year farming began clearing the trees)', answer: 1900, unit: 'Year', min: 1850, max: 1960, step: 5, fact: 'Once cleared for pasture, rainwater carved the striking waves of red Queenston shale.' },
  { id: 161, category: 'NATURE', question: 'How many species of birds have been recorded at Point Pelee National Park (roughly)?', answer: 390, unit: 'species', min: 150, max: 600, step: 5, fact: 'Spring migration fills the park with bright warblers and songbirds.' },
  { id: 162, category: 'SOUTHWEST', question: 'In what year was the historic Grand Theatre opened in London, Ontario?', answer: 1901, unit: 'Year', min: 1865, max: 1945, step: 1, fact: 'Its proscenium arch and grand auditorium have hosted performers for over a century.' },
  { id: 163, category: 'OTTAWA', question: 'In what year was the Royal Canadian Mint opened in Ottawa?', answer: 1908, unit: 'Year', min: 1875, max: 1945, step: 1, fact: 'Its original Sussex Drive limestone castle still produces commemorative and collector coins.' },
  { id: 164, category: 'NORTHERN ONT', question: 'In what year did the Porcupine Gold Rush spark the founding of Timmins, Ontario?', answer: 1909, unit: 'Year', min: 1875, max: 1940, step: 1, fact: 'The Hollinger, Dome, and McIntyre mines turned Timmins into one of the richest gold camps on Earth.' },
  { id: 165, category: 'GEOGRAPHY', question: 'What is the approximate driving distance from Ottawa to Montreal (in kilometres)?', answer: 200, unit: 'km', min: 90, max: 360, step: 5, fact: 'Highway 417 in Ontario meets Quebec’s Autoroute 40 right at the border.' },
  { id: 166, category: 'HISTORY', question: 'In what year was McMaster University founded (originally in Toronto before moving to Hamilton in 1930)?', answer: 1887, unit: 'Year', min: 1845, max: 1935, step: 1, fact: 'Hamilton is also famously known as the "Waterfall Capital of the World" with over 100 waterfalls!' },
  { id: 167, category: 'NATURE', question: 'Roughly how many waterfalls and cascades are found within the City of Hamilton?', answer: 120, unit: 'falls', min: 30, max: 250, step: 5, fact: 'Albion Falls, Tew’s Falls, and Webster’s Falls are among the most famous.' },
  { id: 168, category: 'NATURE', question: 'What is the height of Tew’s Falls in Hamilton—almost as tall as Niagara Falls (in metres)?', answer: 41, unit: 'm', min: 15, max: 90, step: 1, fact: 'It is the tallest ribbon waterfall in the Hamilton area.' },
  { id: 169, category: 'FOOD & CULTURE', question: 'In what year did the first Pizza Pizza location open in downtown Toronto?', answer: 1967, unit: 'Year', min: 1945, max: 1990, step: 1, fact: 'Its jingle—967-1111—is burned into the memory of generations of Ontarians.' },
  { id: 170, category: 'FOOD & CULTURE', question: 'In what year was Ontario’s famous Steam Whistle Brewing founded in Toronto’s Roundhouse?', answer: 2000, unit: 'Year', min: 1980, max: 2015, step: 1, fact: 'It operates inside the historic John Street Roundhouse built for the Canadian Pacific Railway in 1929.' },
  { id: 171, category: 'HISTORY', question: 'In what year was the Peterborough Lift Lock opened on the Trent-Severn Waterway?', answer: 1904, unit: 'Year', min: 1875, max: 1940, step: 1, fact: 'It remains the highest hydraulic lift lock in the world.' },
  { id: 172, category: 'GEOGRAPHY', question: 'How high does the Peterborough Lift Lock raise boats (in metres)?', answer: 19.8, unit: 'm', min: 8, max: 40, step: 0.2, fact: 'It works entirely by gravity and water balance without any electricity!' },
  { id: 173, category: 'NATURE', question: 'In what year was Killarney Provincial Park established on the northern shore of Georgian Bay?', answer: 1964, unit: 'Year', min: 1935, max: 1995, step: 1, fact: 'Group of Seven artist A.Y. Jackson personally campaigned to save its white quartzite hills from logging.' },
  { id: 174, category: 'NATURE', question: 'In what year was Sandbanks Provincial Park established in Prince Edward County?', answer: 1962, unit: 'Year', min: 1935, max: 1990, step: 1, fact: 'It features the world’s largest baymouth barrier dune formation.' },
  { id: 175, category: 'FOOD & CULTURE', question: 'How many wineries are roughly located in Prince Edward County (PEC)?', answer: 40, unit: 'wineries', min: 10, max: 100, step: 2, fact: 'The county’s limestone soil makes it famous for crisp Pinot Noir and Chardonnay.' },
  { id: 176, category: 'HISTORY', question: 'In what year was the University of Toronto originally chartered as King’s College?', answer: 1827, unit: 'Year', min: 1790, max: 1870, step: 1, fact: 'It is the oldest university in Ontario.' },
  { id: 177, category: 'TORONTO & GTA', question: 'In what year did the Art Gallery of Ontario (AGO) begin as the Art Museum of Toronto?', answer: 1900, unit: 'Year', min: 1865, max: 1945, step: 1, fact: 'Architect Frank Gehry redesigned its sweeping glass-and-timber facade in 2008.' },
  { id: 178, category: 'TORONTO & GTA', question: 'In what year did Toronto’s iconic Nathan Phillips Square and curved New City Hall open?', answer: 1965, unit: 'Year', min: 1940, max: 1985, step: 1, fact: 'Designed by Finnish architect Viljo Revell, it was chosen from over 500 international entries.' },
  { id: 179, category: 'OTTAWA', question: 'In what year did the Ottawa Senators’ home arena (originally The Palladium, now Canadian Tire Centre) open?', answer: 1996, unit: 'Year', min: 1980, max: 2010, step: 1, fact: 'It seats over 18,000 roaring fans in Kanata.' },
  { id: 180, category: 'HISTORY', question: 'In what year did the famous Dionne quintuplets—the first known surviving quintuplets—get born near Callander, Ontario?', answer: 1934, unit: 'Year', min: 1910, max: 1955, step: 1, fact: 'Over 3 million tourists travelled to "Quintland" in Northern Ontario during the 1930s.' },
  { id: 181, category: 'NORTHERN ONT', question: 'How many time zones does the province of Ontario span?', answer: 2, unit: 'zones', min: 1, max: 5, step: 1, fact: 'Most of Ontario is Eastern Time, while far Northwestern Ontario (west of 90°W) is Central Time.' },
  { id: 182, category: 'GEOGRAPHY', question: 'Roughly how many kilometres is it from Toronto to Winnipeg across Ontario and Manitoba? (Distance to Kenora, ON)', answer: 1850, unit: 'km', min: 900, max: 3000, step: 25, fact: 'Kenora sits right on the spectacular Lake of the Woods near the Manitoba border.' },
  { id: 183, category: 'NATURE', question: 'Approximately how many islands are inside Lake of the Woods in Northwestern Ontario?', answer: 14552, unit: 'islands', min: 4000, max: 28000, step: 200, fact: 'With over 105,000 kilometres of shoreline, it’s a legendary fishing and houseboating paradise.' },
  { id: 184, category: 'HISTORY', question: 'In what year was the Canadian War Museum’s current architectural building opened at LeBreton Flats in Ottawa?', answer: 2005, unit: 'Year', min: 1980, max: 2020, step: 1, fact: 'The windows in Memorial Hall spell out "Lest We Forget" in Morse code using natural sunlight.' },
  { id: 185, category: 'OTTAWA', question: 'In what year was the Diefenbunker (Canada’s Cold War Museum) completed outside Ottawa in Carp?', answer: 1961, unit: 'Year', min: 1945, max: 1985, step: 1, fact: 'Built four storeys underground, it was designed to withstand a nuclear blast.' },
  { id: 186, category: 'FOOD & CULTURE', question: 'In what year was the first Muskoka Brewery opened in Bracebridge?', answer: 1996, unit: 'Year', min: 1980, max: 2015, step: 1, fact: 'Its Detour and Mad Tom IPAs became cottage dock staples across the province.' },
  { id: 187, category: 'FOOD & CULTURE', question: 'In what year was Beau’s All Natural Brewing Co. founded in Vankleek Hill, Eastern Ontario?', answer: 2006, unit: 'Year', min: 1990, max: 2020, step: 1, fact: 'Its Lug Tread Lagered Ale put the small town of Vankleek Hill on the craft beer map.' },
  { id: 188, category: 'HISTORY', question: 'In what year was Sainte-Marie among the Hurons originally built near Midland, Ontario?', answer: 1639, unit: 'Year', min: 1600, max: 1700, step: 1, fact: 'It was Ontario’s first European community, set beside the Wye River.' },
  { id: 189, category: 'SPORTS', question: 'In what year did the Toronto Argonauts play their very first game (making them North America’s oldest existing pro sports team)?', answer: 1873, unit: 'Year', min: 1840, max: 1915, step: 1, fact: 'They were originally founded as a rowing club before switching to rugby football.' },
  { id: 190, category: 'SPORTS', question: 'How many Grey Cup championships have the Toronto Argonauts won (approx. all-time leader)?', answer: 19, unit: 'Cups', min: 8, max: 30, step: 1, fact: 'They hold the all-time CFL record for Grey Cup titles.' },
  { id: 191, category: 'GEOGRAPHY', question: 'What is the approximate driving distance from Toronto to Blue Mountain Resort near Collingwood (in km)?', answer: 155, unit: 'km', min: 60, max: 300, step: 5, fact: 'Blue Mountain is Ontario’s largest mountain resort, overlooking Nottawasaga Bay.' },
  { id: 192, category: 'NATURE', question: 'What is the vertical drop of Blue Mountain ski resort in Collingwood (in metres)?', answer: 220, unit: 'm', min: 80, max: 450, step: 5, fact: 'While modest compared to the Rockies, it offers 43 trails and stunning Georgian Bay views.' },
  { id: 193, category: 'HISTORY', question: 'In what year was the historic Collingwood Terminals grain elevator built on Georgian Bay?', answer: 1929, unit: 'Year', min: 1895, max: 1965, step: 1, fact: 'Standing right on the harbour, it remains one of the town’s most iconic landmarks.' },
  { id: 194, category: 'FOOD & CULTURE', question: 'Approximately how many bushels of apples are grown in Ontario each year (in millions)?', answer: 10, unit: 'M bu', min: 2, max: 25, step: 1, fact: 'Georgian Bay, Norfolk County, and Prince Edward County are Ontario’s orchard heartlands.' },
  { id: 195, category: 'SOUTHWEST', question: 'In what year was the historic Cheltenham/Elora Gorge area settled? (Year Elora was founded)', answer: 1832, unit: 'Year', min: 1795, max: 1875, step: 1, fact: 'Elora’s limestone cliffs drop 22 metres into the rushing Grand River.' },
  { id: 196, category: 'SOUTHWEST', question: 'How deep is the Elora Gorge at its steepest limestone cliffs (in metres)?', answer: 22, unit: 'm', min: 8, max: 50, step: 1, fact: 'Tubing down the Grand River through the gorge is a classic summer tradition.' },
  { id: 197, category: 'HISTORY', question: 'In what year was the iconic West Montrose Covered Bridge—Ontario’s last remaining historic covered bridge—built?', answer: 1881, unit: 'Year', min: 1840, max: 1925, step: 1, fact: 'Affectionately known as the "Kissing Bridge," it spans the Grand River in Waterloo Region.' },
  { id: 198, category: 'NATURE', question: 'How many metres long is the West Montrose "Kissing Bridge"?', answer: 60, unit: 'm', min: 25, max: 120, step: 1, fact: 'Horse-drawn Mennonite buggies still cross the wooden span every day.' },
  { id: 199, category: 'HISTORY', question: 'In what year was the iconic Shaw Festival theatre season founded in Niagara-on-the-Lake?', answer: 1962, unit: 'Year', min: 1935, max: 1990, step: 1, fact: 'It celebrates the plays of George Bernard Shaw and his contemporaries.' },
  { id: 200, category: 'NIAGARA', question: 'In what year was Niagara-on-the-Lake (then Newark) named the very first capital of Upper Canada?', answer: 1792, unit: 'Year', min: 1760, max: 1835, step: 1, fact: 'The capital moved to York (now Toronto) just four years later in 1796.' },
  // --- EXPANDED ALL-ONTARIO FACT BANK (201 - 240) ---
  { id: 201, category: 'TORONTO & GTA', question: 'In what year did Union Station in downtown Toronto officially open?', answer: 1927, unit: 'Year', min: 1895, max: 1955, step: 1, fact: 'Built in the Beaux-Arts style, its Great Hall ceiling soars 27 metres high.' },
  { id: 202, category: 'TORONTO & GTA', question: 'In what year did the Toronto Islands ferry service begin operating steam ferries?', answer: 1833, unit: 'Year', min: 1800, max: 1880, step: 1, fact: 'Today, over 1.5 million riders cross the harbour to Centre, Ward’s, and Hanlan’s Point each year.' },
  { id: 203, category: 'TORONTO & GTA', question: 'In what year did the iconic Evergreen Brick Works originally open as a brick factory?', answer: 1889, unit: 'Year', min: 1855, max: 1930, step: 1, fact: 'Bricks from the Don Valley quarry built Casa Loma, Massey Hall, and Osgoode Hall.' },
  { id: 204, category: 'TORONTO & GTA', question: 'In what year did Massey Hall open in downtown Toronto?', answer: 1894, unit: 'Year', min: 1860, max: 1935, step: 1, fact: 'Known for its warm acoustics, it has hosted everyone from Rush to Neil Young to Gordon Lightfoot.' },
  { id: 205, category: 'OTTAWA', question: 'In what year did the iconic Château Laurier hotel open in downtown Ottawa?', answer: 1912, unit: 'Year', min: 1885, max: 1945, step: 1, fact: 'Its grand opening was delayed after its builder, Charles Melville Hays, perished aboard the Titanic.' },
  { id: 206, category: 'OTTAWA', question: 'In what year was the Alexandra Bridge connecting Ottawa and Gatineau originally completed?', answer: 1900, unit: 'Year', min: 1865, max: 1945, step: 1, fact: 'For decades it carried streetcars and steam trains across the Ottawa River.' },
  { id: 207, category: 'NORTHERN ONT', question: 'In what year did the Ontario Northland Polar Bear Express train begin running to Moosonee?', answer: 1932, unit: 'Year', min: 1900, max: 1965, step: 1, fact: 'There are no roads connecting Moosonee to southern Ontario—the train is a vital lifeline.' },
  { id: 208, category: 'NORTHERN ONT', question: 'In what year was the historic Fort William Historical Park fur-trade post originally established (Fort William)?', answer: 1803, unit: 'Year', min: 1765, max: 1855, step: 1, fact: 'It served as the inland headquarters of the North West Company.' },
  { id: 209, category: 'NATURE', question: 'How high is the iconic Sleeping Giant mesa overlooking Thunder Bay (in metres above Lake Superior)?', answer: 250, unit: 'm', min: 100, max: 500, step: 5, fact: 'In Ojibwe legend, the rock formation is Nanabijou, turned to stone to protect a secret silver mine.' },
  { id: 210, category: 'NATURE', question: 'In what year was Quetico Provincial Park officially established in Northwestern Ontario?', answer: 1913, unit: 'Year', min: 1880, max: 1955, step: 1, fact: 'It features over 2,000 backcountry lakes with zero motorized vehicles allowed.' },
  { id: 211, category: 'GEOGRAPHY', question: 'How many bridges cross the border directly between Ontario and New York/Michigan (approx. major crossings)?', answer: 14, unit: 'bridges', min: 4, max: 30, step: 1, fact: 'Ontario shares the longest international border of any Canadian province with the U.S.' },
  { id: 212, category: 'FOOD & CULTURE', question: 'In what year was the historic St. Jacobs Farmers’ Market near Waterloo first established?', answer: 1975, unit: 'Year', min: 1945, max: 1995, step: 1, fact: 'It is Canada’s largest year-round farmers’ market, famous for warm apple fritters.' },
  { id: 213, category: 'FOOD & CULTURE', question: 'In what year was Laura Secord Chocolates founded in Toronto?', answer: 1913, unit: 'Year', min: 1880, max: 1950, step: 1, fact: 'It was named after the War of 1812 heroine who walked 32 kilometres to warn British troops.' },
  { id: 214, category: 'HISTORY', question: 'Approximately how many kilometres did Laura Secord walk in 1813 to warn British forces at Beaver Dams?', answer: 32, unit: 'km', min: 10, max: 75, step: 1, fact: 'She travelled through dense forest and swamp in summer heat to deliver the warning.' },
  { id: 215, category: 'SPORTS', question: 'In what year did the Toronto Marlies (or St. Patricks) become the Toronto Maple Leafs?', answer: 1927, unit: 'Year', min: 1910, max: 1950, step: 1, fact: 'Conn Smythe bought the team and renamed them after the Maple Leaf Regiment of WWI.' },
  { id: 216, category: 'SPORTS', question: 'In what year did Maple Leaf Gardens open on Carlton Street in Toronto?', answer: 1931, unit: 'Year', min: 1910, max: 1955, step: 1, fact: 'It was constructed in just five months during the Great Depression.' },
  { id: 217, category: 'SPORTS', question: 'In what year did the Toronto Blue Jays play their very first MLB game in the snow at Exhibition Stadium?', answer: 1977, unit: 'Year', min: 1965, max: 1990, step: 1, fact: 'They beat the Chicago White Sox 9–5 on April 7, 1977.' },
  { id: 218, category: 'HISTORY', question: 'In what year was Orillia-born singer Gordon Lightfoot’s classic "The Wreck of the Edmund Fitzgerald" released?', answer: 1976, unit: 'Year', min: 1960, max: 1990, step: 1, fact: 'The ballad immortalized the freighter that sank in Lake Superior in November 1975.' },
  { id: 219, category: 'HISTORY', question: 'In what year did the Tragically Hip play their historic final concert in their hometown of Kingston?', answer: 2016, unit: 'Year', min: 2005, max: 2024, step: 1, fact: 'Over 11.7 million Canadians—nearly a third of the country—tuned in to watch live.' },
  { id: 220, category: 'HISTORY', question: 'In what year was Rush formed in the Willowdale neighbourhood of Toronto?', answer: 1968, unit: 'Year', min: 1955, max: 1982, step: 1, fact: 'The legendary rock trio went on to sell more than 40 million albums worldwide.' },
  { id: 221, category: 'GEOGRAPHY', question: 'What is the approximate driving distance from Toronto to Peterborough (in km)?', answer: 140, unit: 'km', min: 60, max: 260, step: 5, fact: 'Peterborough is known as the Gateway to the Kawarthas.' },
  { id: 222, category: 'GEOGRAPHY', question: 'What is the approximate driving distance from London to Windsor along Highway 401 (in km)?', answer: 195, unit: 'km', min: 90, max: 340, step: 5, fact: 'The flat stretch through Chatham-Kent passes some of Ontario’s richest farmland.' },
  { id: 223, category: 'GEOGRAPHY', question: 'What is the approximate driving distance from Ottawa to Sudbury (in km)?', answer: 485, unit: 'km', min: 250, max: 800, step: 10, fact: 'Highway 17 follows the scenic Ottawa Valley through Renfrew, Pembroke, and Mattawa.' },
  { id: 224, category: 'NATURE', question: 'How many species of trees are roughly native to Ontario?', answer: 115, unit: 'species', min: 40, max: 250, step: 5, fact: 'From Carolinian tulip trees in the south to black spruce in the subarctic north.' },
  { id: 225, category: 'NATURE', question: 'Approximately how tall is the iconic Screaming Heads concrete sculptures park in Burk’s Falls (tallest head in metres)?', answer: 6, unit: 'm', min: 2, max: 18, step: 0.5, fact: 'Created by artist Peter Camani, over 100 giant concrete sculptures rise from a 310-acre farm.' },
  { id: 226, category: 'HISTORY', question: 'In what year was the historic Bala’s Museum (Lucy Maud Montgomery’s cottage stay) visited by the author of Anne of Green Gables?', answer: 1922, unit: 'Year', min: 1890, max: 1945, step: 1, fact: 'She fell in love with Muskoka and wrote "The Blue Castle" inspired by her stay in Bala.' },
  { id: 227, category: 'FOOD & CULTURE', question: 'In what year was the Bala Cranberry Festival founded in Muskoka?', answer: 1984, unit: 'Year', min: 1960, max: 2005, step: 1, fact: 'Bala is known as the Cranberry Capital of Ontario.' },
  { id: 228, category: 'NATURE', question: 'What is the approximate area of Bon Echo Provincial Park in Eastern Ontario (in km²)?', answer: 82, unit: 'km²', min: 20, max: 200, step: 2, fact: 'Its dramatic 100-metre-high Mazinaw Rock features over 260 Indigenous pictographs.' },
  { id: 229, category: 'NATURE', question: 'How high does Mazinaw Rock in Bon Echo Provincial Park rise straight out of the lake (in metres)?', answer: 100, unit: 'm', min: 40, max: 220, step: 2, fact: 'It is one of the largest collections of Indigenous rock art in Canada.' },
  { id: 230, category: 'GEOGRAPHY', question: 'How deep is Mazinaw Lake beneath Mazinaw Rock (in metres)?', answer: 145, unit: 'm', min: 50, max: 260, step: 2, fact: 'It is the second-deepest lake in Southern Ontario.' },
  { id: 231, category: 'TORONTO & GTA', question: 'In what year did the Toronto Zoo’s giant pandas Er Shun and Da Mao arrive?', answer: 2013, unit: 'Year', min: 1995, max: 2022, step: 1, fact: 'They gave birth to twin cubs Jia Panpan and Jia Yueyue in 2015.' },
  { id: 232, category: 'OTTAWA', question: 'In what year was Carleton University founded in Ottawa?', answer: 1942, unit: 'Year', min: 1915, max: 1975, step: 1, fact: 'Originally Carleton College, it served returning WWII veterans with evening courses.' },
  { id: 233, category: 'SOUTHWEST', question: 'In what year was the University of Guelph officially formed from three founding colleges?', answer: 1964, unit: 'Year', min: 1935, max: 1990, step: 1, fact: 'Its Ontario Veterinary College is one of the oldest and highest-ranked in the world.' },
  { id: 234, category: 'NORTHERN ONT', question: 'In what year was Lakehead University granted university status in Thunder Bay?', answer: 1965, unit: 'Year', min: 1940, max: 1990, step: 1, fact: 'Its campus is nestled beside Lake Tamblyn with views of the Sleeping Giant.' },
  { id: 235, category: 'HISTORY', question: 'In what year was the famous Black Creek Pioneer Village opened in Toronto?', answer: 1960, unit: 'Year', min: 1930, max: 1985, step: 1, fact: 'It recreates a bustling 1860s Ontario crossroads village with over 40 heritage buildings.' },
  { id: 236, category: 'FOOD & CULTURE', question: 'In what year was the first Harvey’s hamburger restaurant opened in Richmond Hill, Ontario?', answer: 1959, unit: 'Year', min: 1940, max: 1985, step: 1, fact: 'Its flame-broiled burgers made it a classic Ontario road-trip stop.' },
  { id: 237, category: 'FOOD & CULTURE', question: 'In what year was Swiss Chalet originally founded on Bloor Street West in Toronto?', answer: 1954, unit: 'Year', min: 1930, max: 1980, step: 1, fact: 'Its Quarter Chicken Dinner and warm Chalet dipping sauce are pure Ontario nostalgia.' },
  { id: 238, category: 'HISTORY', question: 'In what year was Ontario’s famous 1965 provincial flag officially adopted?', answer: 1965, unit: 'Year', min: 1945, max: 1985, step: 1, fact: 'It features a red field with the Union Jack and the Ontario shield of arms.' },
  { id: 239, category: 'NATURE', question: 'How many species of frogs and toads roughly call Ontario home?', answer: 13, unit: 'species', min: 4, max: 30, step: 1, fact: 'Spring peepers are the first tiny chorus you hear echoing off cottage ponds each April.' },
  { id: 240, category: 'NATURE', question: 'What is the approximate top speed of a moose running through Ontario forest (in km/h)?', answer: 56, unit: 'km/h', min: 25, max: 90, step: 1, fact: 'Despite their massive size, moose are also strong swimmers who dive underwater for lily roots.' }
];

// =============================================================================
// HELPERS: DETERMINISTIC DAILY SEED, SCORING, EMOJIS, WEB AUDIO
// =============================================================================
function getTodayKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function seededRandom(seedStr) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return function () {
    h += 0x6d2b79f5;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pickFiveQuestions(seedStr) {
  const rng = seededRandom(seedStr);
  const copy = [...QUESTION_BANK];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, 5);
}

function calculateScore(guess, answer, min, max) {
  if (guess === answer) return 1000;
  const diff = Math.abs(guess - answer);
  const span = Math.max(max - min, Math.abs(answer) * 0.5, 1);
  // Use a blend of range-relative and percentage accuracy so both years and large numbers feel fair
  const normalizedError = diff / (span * 0.65);
  const raw = Math.round(1000 * Math.max(0, 1 - Math.pow(normalizedError, 0.85)));
  return Math.max(0, Math.min(1000, raw));
}

function getTierInfo(score) {
  if (score >= 950) return { label: 'DIAMOND DOCK!', emoji: '💎', color: '#63b3ed' };
  if (score >= 800) return { label: 'LOON LEGEND', emoji: '🦆', color: '#68d391' };
  if (score >= 600) return { label: 'CAMPFIRE PRO', emoji: '🔥', color: '#f6ad55' };
  if (score >= 350) return { label: 'CANOE CRUISER', emoji: '🛶', color: '#fbd38d' };
  return { label: 'LOST IN PINES', emoji: '🌲', color: '#a0aec0' };
}

function getRankTitle(totalScore) {
  if (totalScore >= 4600) return 'Mayor of Muskoka';
  if (totalScore >= 3900) return 'Golden Paddle Master';
  if (totalScore >= 3100) return 'Dockside Legend';
  if (totalScore >= 2200) return 'Weekend Cottager';
  if (totalScore >= 1200) return 'First-Time Camper';
  return 'Stuck on Highway 400';
}

function formatNumber(n) {
  if (Number.isInteger(n)) return n.toLocaleString();
  return n.toLocaleString(undefined, { maximumFractionDigits: 1 });
}

// 8-bit Retro Web Audio API Synthesizer
function playSound(type, muted) {
  if (muted) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;
    if (type === 'click') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(260, now + 0.05);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.start(now);
      osc.stop(now + 0.05);
    } else if (type === 'submit') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(330, now);
      osc.frequency.setValueAtTime(440, now + 0.06);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.start(now);
      osc.stop(now + 0.14);
    } else if (type === 'great') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
      osc.frequency.setValueAtTime(783.99, now + 0.16); // G5
      osc.frequency.setValueAtTime(1046.5, now + 0.24); // C6
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
      osc.start(now);
      osc.stop(now + 0.42);
    } else if (type === 'ok') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(392, now);
      osc.frequency.setValueAtTime(493.88, now + 0.09);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.start(now);
      osc.stop(now + 0.24);
    }
  } catch (err) {
    // Ignore audio errors on restricted devices
  }
}

const STORAGE_KEY = 'muskoka_krillion_state_v1';

// =============================================================================
// PIXEL ART HEADER SCENE (SVG + CSS ANIMATION)
// =============================================================================
function CottageHeaderScene() {
  return (
    <div className="mk-scene-wrap" aria-label="Pixel art Muskoka sunset over a lake with dock and campfire">
      <svg viewBox="0 0 320 96" className="mk-scene-svg" shapeRendering="crispEdges">
        {/* Sunset sky bands */}
        <rect x="0" y="0" width="320" height="16" fill="#1e3a2f" />
        <rect x="0" y="16" width="320" height="12" fill="#2c4a3e" />
        <rect x="0" y="28" width="320" height="10" fill="#8b4322" />
        <rect x="0" y="38" width="320" height="10" fill="#c05621" />
        <rect x="0" y="48" width="320" height="12" fill="#dd6b20" />

        {/* Pixel stars */}
        <rect x="28" y="8" width="2" height="2" fill="#fefcbf" className="mk-twinkle" />
        <rect x="92" y="12" width="2" height="2" fill="#fefcbf" className="mk-twinkle-delay" />
        <rect x="210" y="6" width="2" height="2" fill="#fefcbf" className="mk-twinkle" />
        <rect x="276" y="14" width="2" height="2" fill="#fefcbf" className="mk-twinkle-delay" />

        {/* Pixel setting sun */}
        <rect x="142" y="34" width="36" height="26" fill="#f6ad55" />
        <rect x="146" y="30" width="28" height="4" fill="#fbd38d" />
        <rect x="150" y="28" width="20" height="2" fill="#fefcbf" />
        <rect x="146" y="38" width="28" height="22" fill="#fefcbf" opacity="0.55" />

        {/* Far granite shoreline */}
        <rect x="0" y="54" width="90" height="6" fill="#2d3748" />
        <rect x="18" y="50" width="54" height="4" fill="#4a5568" />
        <rect x="228" y="54" width="92" height="6" fill="#2d3748" />
        <rect x="242" y="50" width="60" height="4" fill="#4a5568" />

        {/* Left pine silhouettes */}
        <g fill="#12241d">
          <rect x="12" y="26" width="4" height="28" />
          <rect x="8" y="32" width="12" height="4" />
          <rect x="6" y="38" width="16" height="4" />
          <rect x="4" y="44" width="20" height="6" />

          <rect x="36" y="18" width="4" height="36" />
          <rect x="32" y="24" width="12" height="4" />
          <rect x="28" y="30" width="20" height="5" />
          <rect x="26" y="37" width="24" height="6" />
          <rect x="24" y="44" width="28" height="8" />

          <rect x="62" y="32" width="4" height="22" />
          <rect x="58" y="38" width="12" height="4" />
          <rect x="56" y="44" width="16" height="6" />
        </g>

        {/* Right pine silhouettes */}
        <g fill="#12241d">
          <rect x="256" y="28" width="4" height="26" />
          <rect x="252" y="34" width="12" height="4" />
          <rect x="248" y="40" width="20" height="6" />
          <rect x="246" y="46" width="24" height="6" />

          <rect x="286" y="20" width="4" height="34" />
          <rect x="282" y="26" width="12" height="4" />
          <rect x="278" y="32" width="20" height="5" />
          <rect x="276" y="39" width="24" height="6" />
          <rect x="274" y="46" width="28" height="8" />
        </g>

        {/* Campfire glow on right granite shore */}
        <rect x="234" y="48" width="6" height="4" fill="#744210" />
        <rect x="235" y="44" width="4" height="4" fill="#dd6b20" className="mk-flame" />
        <rect x="236" y="42" width="2" height="4" fill="#fefcbf" className="mk-flame" />

        {/* Lake water */}
        <rect x="0" y="60" width="320" height="36" fill="#2b6cb0" />
        <rect x="0" y="60" width="320" height="4" fill="#2c5282" />
        <rect x="0" y="76" width="320" height="20" fill="#1e4e8c" />

        {/* Sun reflection ripples */}
        <g className="mk-ripple">
          <rect x="142" y="62" width="36" height="2" fill="#f6ad55" />
          <rect x="146" y="67" width="28" height="2" fill="#fbd38d" />
          <rect x="140" y="72" width="40" height="2" fill="#dd6b20" />
          <rect x="148" y="78" width="24" height="2" fill="#f6ad55" />
          <rect x="152" y="84" width="16" height="2" fill="#fbd38d" opacity="0.8" />
        </g>

        {/* Subtle side ripples */}
        <g fill="#63b3ed" opacity="0.45" className="mk-ripple-alt">
          <rect x="44" y="68" width="18" height="2" />
          <rect x="86" y="80" width="22" height="2" />
          <rect x="214" y="70" width="20" height="2" />
          <rect x="256" y="84" width="16" height="2" />
        </g>

        {/* Pixel wooden dock (left foreground) */}
        <rect x="0" y="70" width="74" height="6" fill="#744210" />
        <rect x="0" y="70" width="74" height="2" fill="#b7791f" />
        {/* Dock posts */}
        <rect x="14" y="74" width="6" height="18" fill="#5f370e" />
        <rect x="42" y="74" width="6" height="18" fill="#5f370e" />
        <rect x="66" y="74" width="6" height="18" fill="#5f370e" />
        {/* Pixel muskoka chair silhouette on dock */}
        <rect x="20" y="60" width="4" height="10" fill="#dd6b20" />
        <rect x="22" y="66" width="10" height="4" fill="#c05621" />
        <rect x="28" y="68" width="4" height="2" fill="#9c4221" />

        {/* Pixel fireflies */}
        <rect x="78" y="42" width="2" height="2" fill="#fefcbf" className="mk-firefly-1" />
        <rect x="218" y="38" width="2" height="2" fill="#fefcbf" className="mk-firefly-2" />
        <rect x="120" y="50" width="2" height="2" fill="#fefcbf" className="mk-firefly-3" />
      </svg>
    </div>
  );
}

// =============================================================================
// MAIN COMPONENT
// =============================================================================
export default function MuskokaKrillion() {
  const todayKey = useMemo(() => getTodayKey(), []);
  const [mode, setMode] = useState('daily'); // 'daily' | 'practice'
  const [seedStr, setSeedStr] = useState(todayKey);
  const [questions, setQuestions] = useState(() => pickFiveQuestions(todayKey));

  const [roundIndex, setRoundIndex] = useState(0);
  const [guessValue, setGuessValue] = useState('');
  const [roundResults, setRoundResults] = useState([]); // [{ question, guess, score }]
  const [phase, setPhase] = useState('guess'); // 'guess' | 'reveal' | 'summary'

  const [streak, setStreak] = useState(0);
  const [dailyCompleted, setDailyCompleted] = useState(false);

  const [crtOn, setCrtOn] = useState(true);
  const [muted, setMuted] = useState(false);
  const [toast, setToast] = useState('');
  const toastTimerRef = useRef(null);

  const currentQ = questions[roundIndex];

  // Load Google Pixel Fonts once on mount
  useEffect(() => {
    const id = 'muskoka-krillion-fonts';
    if (!document.getElementById(id)) {
      const link = document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  // Load daily state from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed.streak === 'number') setStreak(parsed.streak);
        if (parsed.lastCompletedDate === todayKey && Array.isArray(parsed.dailyResults) && parsed.dailyResults.length === 5) {
          setDailyCompleted(true);
          setRoundResults(parsed.dailyResults);
          setRoundIndex(4);
          setPhase('summary');
        }
      }
    } catch (err) {
      // Ignore storage errors
    }
  }, [todayKey]);

  // Reset slider/input to midpoint when entering a new guess round
  useEffect(() => {
    if (phase === 'guess' && currentQ) {
      const mid = (currentQ.min + currentQ.max) / 2;
      const snapped = Math.round(mid / currentQ.step) * currentQ.step;
      setGuessValue(String(currentQ.step < 1 ? Number(snapped.toFixed(1)) : Math.round(snapped)));
    }
  }, [roundIndex, phase, currentQ]);

  const showToast = useCallback((msg) => {
    setToast(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(''), 2600);
  }, []);

  const handleStartPractice = useCallback(() => {
    playSound('click', muted);
    const newSeed = `practice-${Date.now()}`;
    setMode('practice');
    setSeedStr(newSeed);
    setQuestions(pickFiveQuestions(newSeed));
    setRoundIndex(0);
    setRoundResults([]);
    setPhase('guess');
  }, [muted]);

  const handleReturnDaily = useCallback(() => {
    playSound('click', muted);
    setMode('daily');
    setSeedStr(todayKey);
    const dailyQs = pickFiveQuestions(todayKey);
    setQuestions(dailyQs);

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.lastCompletedDate === todayKey && Array.isArray(parsed.dailyResults)) {
          setRoundResults(parsed.dailyResults);
          setRoundIndex(4);
          setPhase('summary');
          return;
        }
      }
    } catch (err) {
      // Ignore
    }
    setRoundIndex(0);
    setRoundResults([]);
    setPhase('guess');
  }, [muted, todayKey]);

  const handleSubmitGuess = (e) => {
    if (e) e.preventDefault();
    if (!currentQ) return;

    const num = Number(guessValue);
    if (Number.isNaN(num)) {
      showToast('Enter a valid number!');
      return;
    }

    const clamped = Math.max(currentQ.min, Math.min(currentQ.max, num));
    const score = calculateScore(clamped, currentQ.answer, currentQ.min, currentQ.max);
    const nextResults = [...roundResults, { question: currentQ, guess: clamped, score }];

    setRoundResults(nextResults);
    setPhase('reveal');
    playSound(score >= 800 ? 'great' : 'submit', muted);

    // If this was the final round of daily mode, persist completion & streak
    if (mode === 'daily' && roundIndex === 4) {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const prev = raw ? JSON.parse(raw) : {};
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yKey = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;

        let newStreak = 1;
        if (prev.lastCompletedDate === yKey && typeof prev.streak === 'number') {
          newStreak = prev.streak + 1;
        } else if (prev.lastCompletedDate === todayKey && typeof prev.streak === 'number') {
          newStreak = prev.streak;
        }

        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            lastCompletedDate: todayKey,
            streak: newStreak,
            dailyResults: nextResults
          })
        );
        setStreak(newStreak);
        setDailyCompleted(true);
      } catch (err) {
        // Ignore storage errors
      }
    }
  };

  const handleNextRound = () => {
    playSound('click', muted);
    if (roundIndex < 4) {
      setRoundIndex((i) => i + 1);
      setPhase('guess');
    } else {
      playSound('great', muted);
      setPhase('summary');
    }
  };

  const totalScore = roundResults.reduce((sum, r) => sum + r.score, 0);

  const buildShareText = () => {
    const emojis = roundResults.map((r) => getTierInfo(r.score).emoji).join('');
    const header =
      mode === 'daily'
        ? `Yours to Discover • ${todayKey}`
        : `Yours to Discover • Practice`;
    const rank = getRankTitle(totalScore);
    return `${header}\nScore: ${totalScore.toLocaleString()} / 5,000\n${emojis}\nRank: ${rank}`;
  };

  const handleCopyResults = async () => {
    playSound('click', muted);
    const text = buildShareText();
    try {
      await navigator.clipboard.writeText(text);
      showToast('Copied to clipboard!');
    } catch (err) {
      // Fallback textarea copy
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast('Copied to clipboard!');
      } catch (e2) {
        showToast('Could not copy automatically.');
      }
    }
  };

  const latestResult = roundResults[roundResults.length - 1];

  return (
    <div className="mk-root">
      <style>{`
        .mk-root {
          --pine-dark: #142820;
          --pine: #1e3a2f;
          --pine-light: #2b5444;
          --lake: #2b6cb0;
          --lake-dark: #1e4e8c;
          --amber: #dd6b20;
          --amber-bright: #f6ad55;
          --granite: #4a5568;
          --granite-dark: #2d3748;
          --dock: #744210;
          --dock-light: #b7791f;
          --cream: #fefcbf;
          --text: #f7fafc;
          min-height: 100vh;
          width: 100%;
          box-sizing: border-box;
          background: linear-gradient(180deg, #12241d 0%, #1e3a2f 55%, #162b3d 100%);
          color: var(--text);
          font-family: 'VT323', monospace;
          font-size: 20px;
          padding: 16px 12px 40px;
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          overflow-x: hidden;
        }

        .mk-crt {
          pointer-events: none;
          position: fixed;
          inset: 0;
          z-index: 50;
          background: repeating-linear-gradient(
            0deg,
            rgba(0, 0, 0, 0.14) 0px,
            rgba(0, 0, 0, 0.14) 1px,
            transparent 1px,
            transparent 3px
          );
        }

        .mk-container {
          width: 100%;
          max-width: 680px;
          display: flex;
          flex-direction: column;
          gap: 14px;
          position: relative;
          z-index: 2;
        }

        /* Crisp pixel box with hard zero-blur border shadow */
        .mk-panel {
          background: var(--pine);
          border: 4px solid #0d1b15;
          box-shadow: 6px 6px 0 #0d1b15, inset 0 0 0 2px var(--pine-light);
          padding: 16px;
        }

        .mk-header-bar {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
        }

        .mk-title {
          font-family: 'Press Start 2P', monospace;
          font-size: clamp(14px, 3.8vw, 20px);
          color: var(--amber-bright);
          text-shadow: 3px 3px 0 #0d1b15;
          margin: 0;
          line-height: 1.3;
        }

        .mk-subtitle {
          font-size: 18px;
          color: #cbd5e0;
          margin: 4px 0 0;
          letter-spacing: 0.5px;
        }

        .mk-controls-row {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .mk-btn {
          font-family: 'Press Start 2P', monospace;
          font-size: 10px;
          padding: 10px 12px;
          background: var(--granite);
          color: var(--text);
          border: 3px solid #0d1b15;
          box-shadow: 3px 3px 0 #0d1b15;
          cursor: pointer;
          transition: transform 0.06s, box-shadow 0.06s, background 0.1s;
          user-select: none;
        }

        .mk-btn:hover {
          background: #5a677d;
        }

        .mk-btn:active {
          transform: translate(2px, 2px);
          box-shadow: 1px 1px 0 #0d1b15;
        }

        .mk-btn-primary {
          background: var(--amber);
          color: #fff;
          font-size: 12px;
          padding: 14px 20px;
        }

        .mk-btn-primary:hover {
          background: #ed8936;
        }

        .mk-btn-lake {
          background: var(--lake);
          color: #fff;
        }

        .mk-btn-lake:hover {
          background: #3182ce;
        }

        .mk-btn-dock {
          background: var(--dock);
          color: var(--cream);
        }

        .mk-btn-dock:hover {
          background: #975a16;
        }

        .mk-btn-small {
          font-size: 9px;
          padding: 7px 9px;
        }

        /* Scene wrapper */
        .mk-scene-wrap {
          border: 4px solid #0d1b15;
          box-shadow: 6px 6px 0 #0d1b15;
          background: #1e3a2f;
          overflow: hidden;
          line-height: 0;
        }

        .mk-scene-svg {
          width: 100%;
          height: auto;
          display: block;
          image-rendering: pixelated;
        }

        @keyframes mkPulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }
        @keyframes mkShift {
          0%, 100% { transform: translateX(0px); }
          50% { transform: translateX(3px); }
        }
        @keyframes mkShiftAlt {
          0%, 100% { transform: translateX(0px); }
          50% { transform: translateX(-4px); }
        }
        @keyframes mkFlame {
          0%, 100% { transform: translateY(0px); opacity: 1; }
          50% { transform: translateY(-1px); opacity: 0.85; }
        }
        @keyframes mkFloat1 {
          0%, 100% { transform: translate(0, 0); opacity: 0.2; }
          50% { transform: translate(4px, -5px); opacity: 1; }
        }
        @keyframes mkFloat2 {
          0%, 100% { transform: translate(0, 0); opacity: 0.9; }
          50% { transform: translate(-5px, -4px); opacity: 0.2; }
        }

        .mk-twinkle { animation: mkPulse 2.4s infinite steps(2); }
        .mk-twinkle-delay { animation: mkPulse 3.1s 1s infinite steps(2); }
        .mk-ripple { animation: mkShift 3.5s infinite ease-in-out; }
        .mk-ripple-alt { animation: mkShiftAlt 4.2s infinite ease-in-out; }
        .mk-flame { animation: mkFlame 0.5s infinite steps(2); }
        .mk-firefly-1 { animation: mkFloat1 3.6s infinite ease-in-out; }
        .mk-firefly-2 { animation: mkFloat2 4.1s infinite ease-in-out; }
        .mk-firefly-3 { animation: mkFloat1 5s 0.7s infinite ease-in-out; }

        /* HUD Status bar */
        .mk-hud {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          background: var(--granite-dark);
          border: 3px solid #0d1b15;
          padding: 8px 12px;
          font-family: 'Press Start 2P', monospace;
          font-size: 10px;
        }

        .mk-badge {
          display: inline-block;
          background: var(--lake-dark);
          border: 2px solid #0d1b15;
          padding: 4px 8px;
          font-family: 'Press Start 2P', monospace;
          font-size: 9px;
          color: var(--cream);
          margin-bottom: 10px;
        }

        .mk-question-text {
          font-size: clamp(22px, 4.5vw, 27px);
          line-height: 1.25;
          margin: 0 0 16px;
          color: #ffffff;
        }

        .mk-input-box {
          display: flex;
          flex-direction: column;
          gap: 14px;
          background: var(--pine-dark);
          border: 3px solid #0d1b15;
          padding: 14px;
        }

        .mk-number-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          flex-wrap: wrap;
        }

        .mk-number-input {
          font-family: 'Press Start 2P', monospace;
          font-size: clamp(16px, 4vw, 22px);
          width: 170px;
          max-width: 100%;
          text-align: center;
          padding: 10px;
          background: #0d1b15;
          color: var(--amber-bright);
          border: 3px solid var(--dock-light);
          outline: none;
        }

        .mk-number-input:focus {
          border-color: var(--cream);
        }

        .mk-unit-tag {
          font-family: 'Press Start 2P', monospace;
          font-size: 11px;
          color: #cbd5e0;
        }

        /* Retro pixel range slider */
        .mk-slider-wrap {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .mk-slider {
          -webkit-appearance: none;
          appearance: none;
          width: 100%;
          height: 12px;
          background: var(--granite-dark);
          border: 2px solid #0d1b15;
          outline: none;
        }

        .mk-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 20px;
          height: 26px;
          background: var(--amber);
          border: 3px solid #0d1b15;
          box-shadow: 2px 2px 0 #0d1b15;
          cursor: pointer;
        }

        .mk-slider::-moz-range-thumb {
          width: 20px;
          height: 26px;
          background: var(--amber);
          border: 3px solid #0d1b15;
          box-shadow: 2px 2px 0 #0d1b15;
          cursor: pointer;
          border-radius: 0;
        }

        .mk-range-labels {
          display: flex;
          justify-content: space-between;
          font-family: 'Press Start 2P', monospace;
          font-size: 9px;
          color: #a0aec0;
        }

        /* Reveal card */
        .mk-reveal-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
          gap: 10px;
          margin: 12px 0;
        }

        .mk-stat-box {
          background: var(--pine-dark);
          border: 3px solid #0d1b15;
          padding: 10px;
          text-align: center;
        }

        .mk-stat-label {
          font-family: 'Press Start 2P', monospace;
          font-size: 8px;
          color: #a0aec0;
          margin-bottom: 6px;
        }

        .mk-stat-value {
          font-family: 'Press Start 2P', monospace;
          font-size: 14px;
          color: var(--cream);
        }

        .mk-bar-track {
          width: 100%;
          height: 22px;
          background: #0d1b15;
          border: 3px solid #0d1b15;
          position: relative;
          margin: 12px 0;
        }

        .mk-bar-fill {
          height: 100%;
          transition: width 0.55s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .mk-fact-box {
          background: #23384d;
          border: 3px solid #0d1b15;
          border-left: 6px solid var(--amber);
          padding: 12px;
          font-size: 20px;
          line-height: 1.3;
          color: #edf2f7;
          margin: 12px 0 16px;
        }

        /* Summary */
        .mk-emoji-grid {
          font-size: 30px;
          letter-spacing: 6px;
          text-align: center;
          background: #0d1b15;
          border: 3px solid var(--dock-light);
          padding: 12px;
          margin: 12px 0;
        }

        .mk-summary-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin: 14px 0;
        }

        .mk-summary-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          background: var(--pine-dark);
          border: 2px solid #0d1b15;
          padding: 8px 12px;
          font-size: 19px;
        }

        .mk-toast {
          position: fixed;
          bottom: 20px;
          left: 50%;
          transform: translateX(-50%);
          background: var(--amber);
          color: #fff;
          font-family: 'Press Start 2P', monospace;
          font-size: 10px;
          padding: 12px 16px;
          border: 3px solid #0d1b15;
          box-shadow: 4px 4px 0 #0d1b15;
          z-index: 100;
        }
      `}</style>

      {crtOn && <div className="mk-crt" aria-hidden="true" />}

      <div className="mk-container">
        {/* TOP HEADER */}
        <header className="mk-panel">
          <div className="mk-header-bar">
            <div>
              <h1 className="mk-title">YOURS TO DISCOVER</h1>
              <p className="mk-subtitle">Ontario Daily Trivia &amp; Estimation</p>
            </div>
            <div className="mk-controls-row">
              <button
                type="button"
                className="mk-btn mk-btn-small"
                onClick={() => {
                  setCrtOn((v) => !v);
                  playSound('click', muted);
                }}
              >
                CRT: {crtOn ? 'ON' : 'OFF'}
              </button>
              <button
                type="button"
                className="mk-btn mk-btn-small"
                onClick={() => {
                  setMuted((m) => !m);
                }}
              >
                SFX: {muted ? 'OFF' : 'ON'}
              </button>
            </div>
          </div>
        </header>

        {/* PIXEL ART COTTAGE SCENE */}
        <CottageHeaderScene />

        {/* HUD BAR */}
        <div className="mk-hud">
          <span>
            {mode === 'daily' ? `DAILY ${todayKey}` : 'PRACTICE MODE'}
          </span>
          <span>
            {phase === 'summary' ? 'DONE 5/5' : `ROUND ${roundIndex + 1}/5`}
          </span>
          <span style={{ color: '#f6ad55' }}>
            SCORE: {totalScore.toLocaleString()}
          </span>
          {mode === 'daily' && (
            <span style={{ color: '#68d391' }}>STREAK: {streak}🔥</span>
          )}
        </div>

        {/* GAME BODY */}
        <main className="mk-panel">
          {phase === 'guess' && currentQ && (
            <form onSubmit={handleSubmitGuess}>
              <div className="mk-badge">{currentQ.category}</div>
              <h2 className="mk-question-text">{currentQ.question}</h2>

              <div className="mk-input-box">
                <div className="mk-number-row">
                  <input
                    type="number"
                    className="mk-number-input"
                    value={guessValue}
                    min={currentQ.min}
                    max={currentQ.max}
                    step={currentQ.step}
                    onChange={(e) => setGuessValue(e.target.value)}
                    aria-label="Enter your numerical guess"
                  />
                  <span className="mk-unit-tag">{currentQ.unit}</span>
                </div>

                <div className="mk-slider-wrap">
                  <input
                    type="range"
                    className="mk-slider"
                    min={currentQ.min}
                    max={currentQ.max}
                    step={currentQ.step}
                    value={Number(guessValue) || currentQ.min}
                    onChange={(e) => setGuessValue(e.target.value)}
                    aria-label="Adjust your guess with slider"
                  />
                  <div className="mk-range-labels">
                    <span>{formatNumber(currentQ.min)}</span>
                    <span>SLIDE TO ESTIMATE</span>
                    <span>{formatNumber(currentQ.max)}</span>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 16, display: 'flex', justifyContent: 'center' }}>
                <button type="submit" className="mk-btn mk-btn-primary">
                  LOCK IN GUESS
                </button>
              </div>
            </form>
          )}

          {phase === 'reveal' && latestResult && (() => {
            const tier = getTierInfo(latestResult.score);
            const pct = Math.round(latestResult.score / 10);
            return (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                  <span className="mk-badge" style={{ marginBottom: 0 }}>
                    {latestResult.question.category}
                  </span>
                  <span
                    style={{
                      fontFamily: "'Press Start 2P', monospace",
                      fontSize: 12,
                      color: tier.color
                    }}
                  >
                    {tier.emoji} {tier.label}
                  </span>
                </div>

                <h2 className="mk-question-text" style={{ marginTop: 10, fontSize: 21, color: '#cbd5e0' }}>
                  {latestResult.question.question}
                </h2>

                <div className="mk-reveal-stats">
                  <div className="mk-stat-box">
                    <div className="mk-stat-label">YOUR GUESS</div>
                    <div className="mk-stat-value">
                      {formatNumber(latestResult.guess)} {latestResult.question.unit}
                    </div>
                  </div>
                  <div className="mk-stat-box">
                    <div className="mk-stat-label">EXACT ANSWER</div>
                    <div className="mk-stat-value" style={{ color: '#68d391' }}>
                      {formatNumber(latestResult.question.answer)} {latestResult.question.unit}
                    </div>
                  </div>
                  <div className="mk-stat-box">
                    <div className="mk-stat-label">POINTS</div>
                    <div className="mk-stat-value" style={{ color: '#f6ad55' }}>
                      +{latestResult.score}
                    </div>
                  </div>
                </div>

                <div className="mk-bar-track" aria-label={`Accuracy ${pct} percent`}>
                  <div
                    className="mk-bar-fill"
                    style={{
                      width: `${Math.max(4, pct)}%`,
                      background: tier.color
                    }}
                  />
                </div>

                <div className="mk-fact-box">
                  <strong style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 9, color: '#f6ad55', display: 'block', marginBottom: 6 }}>
                    ONTARIO FACT:
                  </strong>
                  {latestResult.question.fact}
                </div>

                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <button type="button" className="mk-btn mk-btn-primary" onClick={handleNextRound}>
                    {roundIndex < 4 ? 'NEXT QUESTION >' : 'VIEW RESULTS >'}
                  </button>
                </div>
              </div>
            );
          })()}

          {phase === 'summary' && (
            <div>
              <h2
                style={{
                  fontFamily: "'Press Start 2P', monospace",
                  fontSize: 'clamp(14px, 3.5vw, 18px)',
                  textAlign: 'center',
                  color: '#f6ad55',
                  margin: '0 0 8px'
                }}
              >
                {mode === 'daily' ? 'DAILY COMPLETE!' : 'PRACTICE COMPLETE!'}
              </h2>
              <p style={{ textAlign: 'center', margin: '0 0 12px', fontSize: 24, color: '#fefcbf' }}>
                {totalScore.toLocaleString()} / 5,000 PTS — {getRankTitle(totalScore)}
              </p>

              <div className="mk-emoji-grid">
                {roundResults.map((r, i) => (
                  <span key={i} title={`Round ${i + 1}: ${r.score} pts`}>
                    {getTierInfo(r.score).emoji}
                  </span>
                ))}
              </div>

              <div className="mk-summary-list">
                {roundResults.map((r, i) => (
                  <div key={i} className="mk-summary-row">
                    <span>
                      {getTierInfo(r.score).emoji} Q{i + 1}:{' '}
                      <span style={{ color: '#cbd5e0' }}>
                        {formatNumber(r.guess)} vs{' '}
                        <strong style={{ color: '#68d391' }}>
                          {formatNumber(r.question.answer)}
                        </strong>{' '}
                        {r.question.unit}
                      </span>
                    </span>
                    <span
                      style={{
                        fontFamily: "'Press Start 2P', monospace",
                        fontSize: 10,
                        color: '#f6ad55'
                      }}
                    >
                      {r.score}
                    </span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginTop: 18 }}>
                <button type="button" className="mk-btn mk-btn-primary" onClick={handleCopyResults}>
                  COPY RESULTS
                </button>
                <button type="button" className="mk-btn mk-btn-lake" onClick={handleStartPractice}>
                  PLAY PRACTICE
                </button>
                {mode === 'practice' && (
                  <button type="button" className="mk-btn mk-btn-dock" onClick={handleReturnDaily}>
                    {dailyCompleted ? 'VIEW DAILY' : 'BACK TO DAILY'}
                  </button>
                )}
              </div>
            </div>
          )}
        </main>

        {/* MODE SWITCH FOOTER */}
        <footer style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, fontSize: 16, color: '#a0aec0' }}>
          <span>Legend: 💎 950+  🦆 800+  🔥 600+  🛶 350+  🌲 &lt;350</span>
          {phase !== 'summary' && (
            <button
              type="button"
              className="mk-btn mk-btn-small mk-btn-lake"
              onClick={mode === 'daily' ? handleStartPractice : handleReturnDaily}
            >
              {mode === 'daily' ? 'TRY PRACTICE' : 'GO TO DAILY'}
            </button>
          )}
        </footer>
      </div>

      {toast && <div className="mk-toast" role="status">{toast}</div>}
    </div>
  );
}