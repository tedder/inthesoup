// Nearest airport with at least one instrument approach in the FAF table.
export type NearestAirport = {
  icao: string;
  name: string;
  distance_nm: number;
};

export type ApproachParams = {
  airport: string;
  radius: number;
  minCeiling: number;
  startHour: number;
  endHour: number;
  forecast: string;
  // Also return good weather and airports with no weather in the chosen source.
  showAll: boolean;
};

// One row per (forecast time, airport); with showAll, an airport without weather
// gets a single row with a null Time. The array columns are parallel arrays
// with one entry per approach. Time is always an ISO 8601 string.
export type ApproachRow = {
  Time: string | null;
  Airport_Identifier: string;
  Airport_Name: string;
  Airport_Elevation: number;
  CIG: number | null;
  LCB: number | null;
  WDR: number | null;
  VIS: number | null;
  TMP: number | null;
  DPT: number | null;
  WSP: number | null;
  IFC: number | null;
  Approach_Identifier: string[];
  Approach_Name: string[];
  PDF_Name: string[];
  FAF_MSL: number[];
  FAF_AGL: number[];
  In_Soup: boolean[];
  Unlimited: boolean;
  Latitude: number;
  Longitude: number;
  Distance_NM: number;
};
