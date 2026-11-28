// Archipelago in Numbers — every figure the site shows lives in this one file.
// Each series names its publisher and reference year so the pages can print the
// source next to the number. Nothing here is fetched at runtime: the whole
// site works offline from these constants.

export const META = {
  siteName: "Archipelago in Numbers",
  tagline: "Indonesia, measured — population, economy, regions and wellbeing in open figures.",
  country: "Indonesia",
  updated: "Figures as published through 2024",
};

// ---------------------------------------------------------------- headlines
export const HEADLINES = [
  {
    id: "population",
    label: "Population",
    value: "283.5 million",
    detail: "4th most populous country in the world",
    source: "BPS mid-2024 estimate",
    spark: [237.6, 255.5, 262.0, 268.1, 270.2, 272.7, 275.8, 278.7, 281.2, 283.5],
    sparkLabel: "millions, 2010–2024",
  },
  {
    id: "gdp",
    label: "GDP",
    value: "US$1.40 trillion",
    detail: "16th largest economy in the world",
    source: "World Bank 2024",
    spark: [932, 1015, 1042, 1119, 1059, 1187, 1319, 1371, 1396],
    sparkLabel: "US$ billion, 2016–2024",
  },
  {
    id: "growth",
    label: "Economic growth",
    value: "5.03%",
    detail: "Real GDP growth, full year 2024",
    source: "BPS 2024",
    spark: [5.17, 5.02, -2.07, 3.69, 5.31, 5.05, 5.03],
    sparkLabel: "% a year, 2018–2024",
  },
  {
    id: "life",
    label: "Life expectancy",
    value: "71.3 years",
    detail: "Women 73.4 · men 69.2",
    source: "World Bank 2024",
    spark: [64.6, 66.6, 69.6, 70.7, 71.4, 71.7, 71.3],
    sparkLabel: "years, 1990–2024",
  },
  {
    id: "poverty",
    label: "Poverty rate",
    value: "9.03%",
    detail: "25.2 million people below the national poverty line",
    source: "BPS, March 2024",
    spark: [11.22, 10.64, 9.82, 9.41, 9.78, 10.14, 9.54, 9.36, 9.03],
    sparkLabel: "% of population, 2016–2024",
  },
  {
    id: "internet",
    label: "Internet users",
    value: "79.5%",
    detail: "Share of the population online",
    source: "APJII 2024",
    spark: [51.8, 64.8, 73.7, 77.0, 78.2, 79.5],
    sparkLabel: "% of population, 2018–2024",
  },
];

// ------------------------------------------------------------------- series
// Population at each national census, plus the mid-2024 estimate (millions).
export const POPULATION_CENSUS = {
  unit: "million people",
  source: "BPS censuses; 2024 mid-year estimate",
  points: [
    [1961, 97.0], [1971, 119.2], [1980, 147.5], [1990, 179.4],
    [2000, 206.3], [2010, 237.6], [2020, 270.2], [2024, 283.5],
  ],
};

// Real GDP growth, percent a year.
export const GDP_GROWTH = {
  unit: "% a year",
  source: "BPS national accounts",
  points: [
    [2015, 4.88], [2016, 5.03], [2017, 5.07], [2018, 5.17], [2019, 5.02],
    [2020, -2.07], [2021, 3.69], [2022, 5.31], [2023, 5.05], [2024, 5.03],
  ],
};

// GDP in current US dollars, billions.
export const GDP_USD = {
  unit: "US$ billion",
  source: "World Bank, World Development Indicators",
  points: [
    [2015, 861], [2016, 932], [2017, 1016], [2018, 1042], [2019, 1119],
    [2020, 1059], [2021, 1187], [2022, 1319], [2023, 1371], [2024, 1396],
  ],
};

// GDP per capita in current US dollars.
export const GDP_PER_CAPITA = {
  unit: "US$ a person",
  source: "World Bank, World Development Indicators",
  points: [
    [2019, 4136], [2020, 3870], [2021, 4333], [2022, 4731], [2023, 4876], [2024, 4925],
  ],
};

// Consumer-price inflation, December year-on-year, percent.
export const INFLATION = {
  unit: "% a year",
  source: "BPS consumer price index",
  points: [
    [2015, 3.35], [2016, 3.02], [2017, 3.61], [2018, 3.13], [2019, 2.72],
    [2020, 1.68], [2021, 1.87], [2022, 5.51], [2023, 2.61], [2024, 1.57],
  ],
};

// Life expectancy at birth, years.
export const LIFE_EXPECTANCY = {
  unit: "years",
  source: "World Bank, World Development Indicators",
  points: [
    [1960, 52.6], [1970, 56.8], [1980, 61.5], [1990, 64.6], [2000, 66.6],
    [2010, 69.6], [2015, 70.7], [2020, 71.4], [2023, 71.7], [2024, 71.3],
  ],
};

// Urban share of population, percent.
export const URBAN_SHARE = {
  unit: "% of population",
  source: "UN Population Division via World Bank",
  points: [
    [1960, 14.6], [1970, 17.1], [1980, 22.2], [1990, 30.6], [2000, 42.0],
    [2010, 49.9], [2015, 53.3], [2020, 56.6], [2024, 59.2],
  ],
};

// Poverty headcount at the national poverty line, percent (March each year).
export const POVERTY = {
  unit: "% of population",
  source: "BPS Susenas survey",
  points: [
    [2016, 10.86], [2017, 10.12], [2018, 9.66], [2019, 9.41], [2020, 9.78],
    [2021, 10.14], [2022, 9.54], [2023, 9.36], [2024, 9.03],
  ],
};

// Open unemployment rate, percent of the labour force (August each year).
export const UNEMPLOYMENT = {
  unit: "% of labour force",
  source: "BPS Sakernas labour-force survey",
  points: [
    [2019, 5.23], [2020, 7.07], [2021, 6.49], [2022, 5.86], [2023, 5.32], [2024, 4.91],
  ],
};

// Human Development Index (BPS "IPM" methodology), 0–100 scale.
export const HDI = {
  unit: "index, 0–100",
  source: "BPS Human Development Index (IPM)",
  points: [
    [2019, 71.92], [2020, 71.94], [2021, 72.29], [2022, 72.91], [2023, 73.55], [2024, 74.39],
  ],
};

// Internet penetration, percent of population.
export const INTERNET = {
  unit: "% of population",
  source: "APJII internet-user survey",
  points: [
    [2018, 51.8], [2019, 64.8], [2020, 73.7], [2022, 77.0], [2023, 78.2], [2024, 79.5],
  ],
};

// Exports and imports of goods, US$ billion.
export const TRADE = {
  unit: "US$ billion",
  source: "BPS foreign-trade statistics",
  points: [
    [2019, 167.7, 171.3], [2020, 163.3, 141.6], [2021, 231.6, 196.2],
    [2022, 291.9, 237.4], [2023, 258.8, 221.9], [2024, 264.7, 233.7],
  ],
};

// Foreign tourist arrivals, millions.
export const TOURISM = {
  unit: "million arrivals",
  source: "BPS tourism statistics",
  points: [
    [2019, 16.1], [2020, 4.1], [2021, 1.6], [2022, 5.5], [2023, 11.7], [2024, 13.9],
  ],
};

// GDP by industry, share of total, percent (2024).
export const SECTORS = {
  source: "BPS national accounts, 2024",
  rows: [
    ["Manufacturing", 19.0],
    ["Wholesale & retail trade", 13.2],
    ["Agriculture, forestry & fishing", 12.6],
    ["Construction", 10.0],
    ["Mining & quarrying", 8.5],
    ["Transportation & storage", 5.9],
    ["Information & communication", 4.4],
    ["Financial & insurance services", 4.2],
    ["Public administration & defence", 3.3],
    ["Accommodation & food services", 2.9],
    ["All other industries", 16.0],
  ],
};

// Population pyramid: share of the total population (%) in each five-year age
// band, by sex. UN World Population Prospects 2024.
export const PYRAMID = {
  source: "UN World Population Prospects 2024",
  bands: [
    ["0–4", 4.0, 3.9], ["5–9", 4.2, 4.0], ["10–14", 4.3, 4.2], ["15–19", 4.4, 4.2],
    ["20–24", 4.2, 4.0], ["25–29", 4.0, 3.8], ["30–34", 3.8, 3.7], ["35–39", 3.6, 3.6],
    ["40–44", 3.4, 3.4], ["45–49", 3.1, 3.1], ["50–54", 2.7, 2.8], ["55–59", 2.3, 2.6],
    ["60–64", 2.0, 2.2], ["65–69", 1.5, 1.8], ["70–74", 1.0, 1.3], ["75–79", 0.6, 0.8],
    ["80+", 0.4, 0.7],
  ],
};

export const AGE_BANDS = {
  source: "UN World Population Prospects 2024",
  rows: [
    ["0–14 years", 24.6],
    ["15–64 years", 68.1],
    ["65 years and over", 7.3],
  ],
};

// Population by island group, mid-2024 (millions).
export const ISLAND_GROUPS = {
  source: "BPS provincial estimates, mid-2024",
  rows: [
    ["Java", 156.9],
    ["Sumatra", 61.5],
    ["Sulawesi", 20.8],
    ["Kalimantan", 17.6],
    ["Bali & Nusa Tenggara", 15.7],
    ["Papua", 5.8],
    ["Maluku Islands", 3.3],
  ],
};

// ------------------------------------------------------------- at a glance
export const AT_A_GLANCE = [
  ["Capital", "Jakarta — new capital Nusantara is under construction in East Kalimantan"],
  ["Official language", "Indonesian (Bahasa Indonesia); more than 700 local languages are spoken"],
  ["Currency", "Rupiah (IDR)"],
  ["Land area", "1,892,555 km² — the largest country in Southeast Asia"],
  ["Islands", "More than 17,000, spread across the equator between two oceans"],
  ["Provinces", "38, grouped into 7 island regions"],
  ["Time zones", "3 — Western (UTC+7), Central (UTC+8), Eastern (UTC+9)"],
  ["Independence", "Proclaimed 17 August 1945"],
  ["Population density", "149 people per km² (2023) — from 16,165 in Jakarta to 5 in South Papua"],
  ["Median age", "About 30 years (UN 2024)"],
];

// --------------------------------------------------------------- provinces
// name, capital, island group, land area (km²), population (mid-2024 estimate).
// Density and national share are computed by the site. Source: BPS 2024.
export const PROVINCES = [
  ["Aceh", "Banda Aceh", "Sumatra", 56835, 5554800],
  ["North Sumatra", "Medan", "Sumatra", 72461, 15588500],
  ["West Sumatra", "Padang", "Sumatra", 42120, 5836200],
  ["Riau", "Pekanbaru", "Sumatra", 89936, 6728100],
  ["Jambi", "Jambi", "Sumatra", 49027, 3724300],
  ["South Sumatra", "Palembang", "Sumatra", 86772, 8837300],
  ["Bengkulu", "Bengkulu", "Sumatra", 20128, 2112200],
  ["Lampung", "Bandar Lampung", "Sumatra", 33570, 9419600],
  ["Bangka Belitung Islands", "Pangkal Pinang", "Sumatra", 16690, 1531500],
  ["Riau Islands", "Tanjung Pinang", "Sumatra", 8270, 2183300],
  ["Jakarta", "Jakarta", "Java", 661, 10684900],
  ["West Java", "Bandung", "Java", 37045, 50345200],
  ["Central Java", "Semarang", "Java", 34337, 37892300],
  ["Yogyakarta", "Yogyakarta", "Java", 3171, 3759500],
  ["East Java", "Surabaya", "Java", 48037, 41814500],
  ["Banten", "Serang", "Java", 9353, 12431400],
  ["Bali", "Denpasar", "Bali & Nusa Tenggara", 5590, 4433300],
  ["West Nusa Tenggara", "Mataram", "Bali & Nusa Tenggara", 19676, 5646000],
  ["East Nusa Tenggara", "Kupang", "Bali & Nusa Tenggara", 46447, 5656000],
  ["West Kalimantan", "Pontianak", "Kalimantan", 147037, 5695500],
  ["Central Kalimantan", "Palangka Raya", "Kalimantan", 153444, 2809700],
  ["South Kalimantan", "Banjarbaru", "Kalimantan", 37135, 4273400],
  ["East Kalimantan", "Samarinda", "Kalimantan", 126981, 4045900],
  ["North Kalimantan", "Tanjung Selor", "Kalimantan", 70101, 739800],
  ["North Sulawesi", "Manado", "Sulawesi", 14500, 2701800],
  ["Central Sulawesi", "Palu", "Sulawesi", 61606, 3121800],
  ["South Sulawesi", "Makassar", "Sulawesi", 45331, 9463400],
  ["Southeast Sulawesi", "Kendari", "Sulawesi", 36160, 2793100],
  ["Gorontalo", "Gorontalo", "Sulawesi", 12025, 1227800],
  ["West Sulawesi", "Mamuju", "Sulawesi", 16595, 1503200],
  ["Maluku", "Ambon", "Maluku Islands", 46158, 1945600],
  ["North Maluku", "Sofifi", "Maluku Islands", 32999, 1355600],
  ["Papua", "Jayapura", "Papua", 82681, 1060600],
  ["West Papua", "Manokwari", "Papua", 60275, 578700],
  ["South Papua", "Merauke", "Papua", 117849, 542100],
  ["Central Papua", "Nabire", "Papua", 61073, 1472900],
  ["Highland Papua", "Wamena", "Papua", 51213, 1467000],
  ["Southwest Papua", "Sorong", "Papua", 39123, 627100],
];

export const PROVINCE_SOURCE = "BPS provincial population estimates, mid-2024";

// --------------------------------------------------------------- wellbeing
export const WELLBEING_STATS = [
  {
    label: "Adult literacy",
    value: "97.0%",
    detail: "Share of people aged 15+ who can read and write",
    source: "BPS 2023",
  },
  {
    label: "Child stunting",
    value: "21.5%",
    detail: "Share of children under five who are stunted",
    source: "Indonesian Health Survey (SKI) 2023",
  },
  {
    label: "Maternal mortality",
    value: "189",
    detail: "Deaths per 100,000 live births",
    source: "BPS 2020 census long form",
  },
  {
    label: "Human Development Index",
    value: "74.39",
    detail: "BPS IPM scale (0–100), up from 71.92 in 2019",
    source: "BPS 2024",
  },
];

// ------------------------------------------------------------------- trade
export const EXPORT_GROUPS = {
  source: "BPS foreign-trade statistics, 2024 — ranked by export value",
  rows: [
    "Mineral fuels (mainly coal)",
    "Animal & vegetable oils (mainly palm oil)",
    "Iron & steel",
    "Electrical machinery & equipment",
    "Footwear",
    "Vehicles & parts",
    "Rubber & rubber goods",
    "Ores, slag & ash (incl. nickel products)",
  ],
};

export const TRADE_FACTS = [
  ["World's largest palm-oil producer", "About 59% of global palm-oil output (USDA 2024)"],
  ["World's largest nickel producer", "More than half of global mined nickel (USGS 2024)"],
  ["ASEAN's largest economy", "About 35% of Southeast Asia's GDP"],
  ["Trade surplus, 2024", "US$31.0 billion — exports US$264.7 bn, imports US$233.7 bn (BPS)"],
  ["Main export markets", "China, the United States, Japan, India and Singapore"],
];

export const POPULATION_FACTS = [
  ["Total fertility rate", "2.1 children per woman (World Bank 2023)"],
  ["Population growth", "0.8% a year (BPS 2024)"],
  ["Sex ratio", "About 102 men for every 100 women (BPS 2024)"],
  ["Urban population", "59.2% live in urban areas (UN 2024)"],
  ["Median age", "About 30 years (UN 2024)"],
  ["Java's share", "55% of all Indonesians live on Java"],
];

export const ECONOMY_FACTS = [
  ["GDP per capita", "US$4,925 a person (World Bank 2024)"],
  ["Gini ratio", "0.379 — income inequality, down from 0.388 in 2023 (BPS 2024)"],
  ["Extreme poverty", "0.83% of the population (BPS 2024)"],
  ["Foreign direct investment", "US$24.2 billion in 2024 (World Bank)"],
  ["Largest industry", "Manufacturing — 19.0% of GDP (BPS 2024)"],
];
