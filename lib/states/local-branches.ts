// Named local training centers for national union programs, by state.
//
// The state guides list national programs with a placeholder ("Check the
// union's site for the local that covers your area"). Where this file has
// entries for that program and state, the placeholder is replaced by the
// named locals below (see withProgramLinks in lib/state-guides.ts), so the
// guide, the Find a Program state filter and each program's "Where it
// runs" all show the same real places.
//
// Every entry comes from the union's (or its training fund's) own official
// directory, noted per program with the date it was checked. `where` is
// the training center's city; for regional funds based in another state it
// says so. `url` is the training fund's or local's own site, or the
// national directory when the local has no site of its own.

export type LocalBranch = { name: string; where: string; url: string };

// LiUNA: liunatraining.org/find-a-training-center (checked 2026-12-02).
const LIUNA_DIR = "https://liunatraining.org/find-a-training-center/";
const LIUNA_SE: LocalBranch = { name: "Laborers' Southeast Training Fund", where: "Stone Mountain, Georgia (serves the Southeast)", url: "https://selaborer.com/" };
const LIUNA_SW: LocalBranch = { name: "Southwest Laborers' Training and Apprenticeship Fund", where: "Springer, Oklahoma (serves the region)", url: "https://swltaf.org/" };
const LIUNA_SC: LocalBranch = { name: "South Central Laborers Training and Apprenticeship Fund", where: "Torbert, Louisiana (serves the region)", url: "http://www.scltf.org/" };
const LIUNA_NE: LocalBranch[] = [
  { name: "New England Laborers' Training Trust Fund", where: "Hopkinton, Massachusetts", url: "https://nelaborerstraining.org/" },
  { name: "New England Laborers' Training Trust Fund", where: "Pomfret Center, Connecticut", url: "https://nelaborerstraining.org/" },
];
const LIUNA_MN: LocalBranch = { name: "Construction Laborers' Education, Training and Apprenticeship Fund of Minnesota and North Dakota", where: "Lino Lakes, Minnesota (serves the region)", url: "https://www.ltcmn.org/" };
const LIUNA_OR: LocalBranch = { name: "Oregon-Southern Idaho Laborers-Employers Training Trust Fund", where: "Portland, Oregon", url: "https://oregonlaborers.com/" };
const LIUNA_NW = (where: string): LocalBranch => ({ name: "Northwest Laborers-Employers Training Trust Fund", where, url: "https://www.nwlett.edu/" });

const LIUNA: Record<string, LocalBranch[]> = {
  AL: [{ ...LIUNA_SE, where: "Stone Mountain, Georgia (serves Alabama)" }],
  AK: [{ name: "Alaska Laborers Training Trust Fund", where: "Chugiak", url: "https://www.aklts.org/" }],
  AZ: [{ name: "Arizona Laborers' Training and Apprenticeship Trust Fund", where: "Casa Grande", url: "https://www.arizonalts.com/" }],
  AR: [{ ...LIUNA_SW, where: "Springer, Oklahoma (serves Arkansas)" }],
  CA: [
    { name: "Laborers Training and Retraining Trust Fund of Southern California", where: "Azusa", url: "https://www.laborerstrainingschool.com/" },
    { name: "Terence J. O'Sullivan Laborers Training Center", where: "San Ramon (Northern California)", url: "https://www.norcalaborers.org/" },
  ],
  CO: [{ name: "Colorado Laborers' and Contractors' Training", where: "Brighton", url: "https://www.coloradolaborers.com/" }],
  CT: [LIUNA_NE[1]],
  DE: [{ name: "Construction Craft Laborers' Training and Apprenticeship Fund of New Jersey and Delaware", where: "Newark, Delaware and Monroe Township, New Jersey", url: "https://trainliunanjde.org/" }],
  FL: [{ ...LIUNA_SE, where: "Stone Mountain, Georgia (serves Florida)" }],
  GA: [{ ...LIUNA_SE, where: "Stone Mountain" }],
  HI: [{ name: "Hawaii Laborers' Apprenticeship and Training Trust Fund", where: "Pearl City, with sites on Maui and the Big Island", url: "https://hiltp.org/" }],
  ID: [{ ...LIUNA_OR, where: "Idaho Falls (and Portland, Oregon)" }],
  IL: [
    { name: "Chicagoland Laborers Training and Apprentice Fund", where: "Chicago and Carol Stream", url: "https://www.chicagolaborers.org/" },
    { name: "Illinois Laborers' and Contractors Joint Apprenticeship and Training Program", where: "Marion, Edwardsville, Stanford and Mount Sterling", url: "https://www.illaborers.org/" },
  ],
  IN: [{ name: "Indiana Laborers' Training Trust Fund", where: "Logansport and Bedford", url: "https://indianalaborers.org/" }],
  IA: [
    { name: "Iowa Laborers' Education and Training Fund", where: "Des Moines", url: LIUNA_DIR },
    { name: "Laborers Local 43 JATC", where: "Cedar Rapids", url: "https://www.local43.org/" },
  ],
  KS: [{ name: "Greater Kansas City Laborers Training Fund", where: "Kansas City", url: "http://www.gkcltc.org/" }],
  KY: [{ name: "Kentucky Laborers' Joint Apprenticeship and Training Trust Fund", where: "Lawrenceburg", url: "http://www.kltf.org/" }],
  LA: [{ ...LIUNA_SC, where: "Torbert" }],
  ME: [{ ...LIUNA_NE[0], where: "Hopkinton, Massachusetts (serves Maine)" }],
  MD: [
    { name: "Baltimore-Washington Laborers Joint Training Fund", where: "Baltimore", url: "https://www.dcltf.org/" },
    { name: "Francis L. Greenfield Laborers' Training and Apprenticeship Institute", where: "Lanham", url: LIUNA_DIR },
  ],
  MA: [LIUNA_NE[0]],
  MI: [{ name: "LiUNA Training of Michigan", where: "Wayne, Perry and Iron Mountain", url: "https://www.lt-mi.org/" }],
  MN: [{ ...LIUNA_MN, where: "Lino Lakes" }],
  MS: [{ ...LIUNA_SC, where: "Torbert, Louisiana (serves Mississippi)" }],
  MO: [
    { name: "AGC-Eastern Missouri Laborers' Joint Training Fund", where: "Jonesburg", url: "https://lctcmo.org/" },
    { name: "Construction Industry Laborers Training Fund of Western Missouri and Kansas", where: "Belton", url: "https://www.ciltf.org/" },
  ],
  MT: [{ name: "Laborers-AGC Training Program for Montana", where: "Helena", url: "http://www.montanalaborerstrusts.org/" }],
  NE: [{ name: "Contractors-Laborers Training and Apprentice Fund", where: "Omaha", url: "https://laborers1140.com/" }],
  NV: [
    { name: "Southern Nevada Laborers' Training Trust (Local 872)", where: "Las Vegas", url: "https://www.local872.com/" },
    { name: "Laborers' Training Fund for Northern Nevada", where: "Reno and Sparks", url: "https://local169.com/" },
  ],
  NH: [{ ...LIUNA_NE[0], where: "Hopkinton, Massachusetts (serves New Hampshire)" }],
  NJ: [{ name: "New Jersey Construction Craft Laborers' Apprenticeship Program", where: "Monroe Township", url: "https://www.njlaborers.org/" }],
  NM: [{ name: "New Mexico Laborers' Training Trust Fund", where: "Albuquerque", url: "http://www.nmlaborerstraining.org/" }],
  NY: [
    { name: "Mason Tenders Training Center", where: "Long Island City (New York City)", url: "http://www.mttf.org/" },
    { name: "Eastern New York Laborers' Training Center", where: "Glenmont (Albany area)", url: LIUNA_DIR },
    { name: "Buffalo Laborers Training Fund", where: "Buffalo", url: LIUNA_DIR },
  ],
  NC: [{ name: "West Virginia Laborers' Training Trust Fund", where: "Mineral Wells, West Virginia (serves North Carolina)", url: "https://www.wvccl.org/" }],
  ND: [{ ...LIUNA_MN, where: "Lino Lakes, Minnesota (serves North Dakota)" }],
  OH: [
    { name: "Ohio Laborers' Training and Apprenticeship Trust Fund", where: "Howard", url: "http://www.oltc.org/" },
    { name: "Laborers' Local 500", where: "Toledo", url: "https://www.laborerslocal500.org/" },
  ],
  OK: [{ ...LIUNA_SW, where: "Springer" }],
  OR: [LIUNA_OR],
  PA: [
    { name: "Western Pennsylvania Laborers' Education and Training Trust Fund", where: "Saxonburg", url: "http://www.palabortraining.org/" },
    { name: "Pennsylvania Laborers' Training Center", where: "Harrisburg", url: "http://www.laborerseastpa.org/" },
    { name: "Laborers' District Council of Philadelphia Training and Apprenticeship Fund", where: "Exton", url: LIUNA_DIR },
  ],
  RI: [{ ...LIUNA_NE[1], where: "Pomfret Center, Connecticut (serves Rhode Island)" }],
  SC: [{ ...LIUNA_SE, where: "Stone Mountain, Georgia (serves South Carolina)" }],
  SD: [{ ...LIUNA_MN, where: "Lino Lakes, Minnesota (serves South Dakota)" }],
  TN: [{ ...LIUNA_SE, where: "Stone Mountain, Georgia (serves Tennessee)" }],
  TX: [{ ...LIUNA_SW, where: "Springer, Oklahoma (serves Texas)" }],
  UT: [LIUNA_NW("West Jordan")],
  VT: [{ ...LIUNA_NE[0], where: "Hopkinton, Massachusetts (serves Vermont)" }],
  VA: [{ name: "Francis L. Greenfield Laborers' Training and Apprenticeship Institute", where: "Lanham, Maryland (serves Virginia)", url: LIUNA_DIR }],
  WA: [LIUNA_NW("Kingston, Des Moines, Spokane and Pasco")],
  WV: [{ name: "West Virginia Laborers' Training Trust Fund", where: "Mineral Wells", url: "https://www.wvccl.org/" }],
  WI: [{ name: "Wisconsin Laborers' Apprenticeship and Training Fund", where: "DeForest", url: "https://liunawisconsin.org/" }],
  WY: [{ name: "Laborers Joint Apprenticeship and Training Trust of Wyoming", where: "Cheyenne", url: LIUNA_DIR }],
};

// Ironworkers: ironworkers.org/s/directory, Local Union search (checked
// 2026-12-02). In-state locals only; states with no local of their own
// (their work is covered from a neighboring state) keep the placeholder.
const IW_DIR = "https://www.ironworkers.org/s/directory";
const IRONWORKERS: Record<string, LocalBranch[]> = {
  AK: [{ name: "Ironworkers Local 751", where: "Anchorage", url: IW_DIR }],
  AL: [{ name: "Ironworkers Local 92", where: "Birmingham", url: IW_DIR }, { name: "Ironworkers Local 798", where: "Semmes (Mobile area)", url: IW_DIR }, { name: "Ironworkers Local 477", where: "Sheffield", url: IW_DIR }],
  AR: [{ name: "Ironworkers Local 321", where: "Little Rock", url: IW_DIR }],
  AZ: [{ name: "Ironworkers Local 75", where: "Phoenix", url: IW_DIR }],
  CA: [{ name: "Ironworkers Local 416", where: "Norwalk (Los Angeles area)", url: "https://www.ironworkers416.org/" }, { name: "Ironworkers Local 377", where: "San Francisco", url: IW_DIR }, { name: "Ironworkers Local 118", where: "Sacramento", url: IW_DIR }],
  CO: [{ name: "Ironworkers Local 24", where: "Denver", url: IW_DIR }],
  HI: [{ name: "Ironworkers Local 625", where: "Waipahu (Honolulu area)", url: IW_DIR }],
  IA: [{ name: "Ironworkers Local 67", where: "Des Moines", url: IW_DIR }, { name: "Ironworkers Local 89", where: "Cedar Rapids", url: IW_DIR }],
  ID: [{ name: "Ironworkers Local 732", where: "Pocatello", url: "https://www.iw732.org/" }],
  IL: [{ name: "Ironworkers Local 1", where: "Forest Park (Chicago area)", url: "https://www.iwlocal1.com/" }, { name: "Ironworkers Local 46", where: "Springfield", url: IW_DIR }, { name: "Ironworkers Local 112", where: "East Peoria", url: "https://www.ironworkers112.org/" }],
  IN: [{ name: "Ironworkers Local 22", where: "Indianapolis", url: "https://www.ironworkers22.com/" }, { name: "Ironworkers Local 395", where: "Portage (Northwest Indiana)", url: "https://www.ironworkers395.com/" }, { name: "Ironworkers Local 147", where: "Fort Wayne", url: "https://www.ironworkers147.org/" }],
  LA: [{ name: "Ironworkers Local 623", where: "Baton Rouge", url: IW_DIR }],
  MD: [{ name: "Ironworkers Local 5", where: "Largo (Washington, D.C. area)", url: IW_DIR }, { name: "Ironworkers Local 568", where: "Cumberland", url: IW_DIR }],
  MI: [{ name: "Ironworkers Local 25", where: "Novi (Detroit area)", url: "https://www.ironworkers25.org/" }],
  MN: [{ name: "Ironworkers Local 512", where: "St. Paul", url: "https://www.ironworkers512.com/" }],
  MO: [{ name: "Ironworkers Local 396", where: "St. Louis", url: "https://www.ironworkers396.org/" }, { name: "Ironworkers Local 10", where: "Kansas City", url: IW_DIR }],
  NE: [{ name: "Ironworkers Local 21", where: "Omaha", url: IW_DIR }],
  NM: [{ name: "Ironworkers Local 495", where: "Albuquerque", url: IW_DIR }],
  NY: [{ name: "Ironworkers Local 40", where: "New York City", url: IW_DIR }, { name: "Ironworkers Local 6", where: "West Seneca (Buffalo area)", url: IW_DIR }, { name: "Ironworkers Local 12", where: "Latham (Albany area)", url: IW_DIR }],
  OH: [{ name: "Ironworkers Local 17", where: "Cleveland", url: IW_DIR }, { name: "Ironworkers Local 172", where: "Columbus", url: "https://www.ironworkers172.com/" }, { name: "Ironworkers Local 55", where: "Toledo", url: "https://www.ironworkerslocal55.com/" }],
  OK: [{ name: "Ironworkers Local 48", where: "Oklahoma City", url: IW_DIR }, { name: "Ironworkers Local 584", where: "Tulsa", url: "https://www.tulsaironworkers.com/" }],
  OR: [{ name: "Ironworkers Local 29", where: "Portland", url: "https://www.ironworkers29.org/" }],
  PA: [{ name: "Ironworkers Local 3", where: "Pittsburgh", url: "https://www.iwlocal3.com/" }, { name: "Ironworkers Local 401", where: "Philadelphia", url: "https://www.local401.com/" }, { name: "Ironworkers Local 404", where: "Harrisburg", url: IW_DIR }],
  SC: [{ name: "Ironworkers Local 848", where: "North Charleston", url: "https://www.ironworkers848.org/" }],
  TN: [{ name: "Ironworkers Local 492", where: "Nashville", url: IW_DIR }, { name: "Ironworkers Local 167", where: "Memphis", url: "https://www.ironworkers167.com/" }, { name: "Ironworkers Local 384", where: "Knoxville", url: IW_DIR }],
  TX: [{ name: "Ironworkers Local 84", where: "Houston", url: IW_DIR }, { name: "Ironworkers Local 263", where: "Arlington (Dallas-Fort Worth)", url: IW_DIR }, { name: "Ironworkers Local 66", where: "San Antonio", url: IW_DIR }],
  UT: [{ name: "Ironworkers Local 27", where: "Salt Lake City", url: IW_DIR }],
  WA: [{ name: "Ironworkers Local 86", where: "Tukwila (Seattle area)", url: "https://www.local86.org/" }, { name: "Ironworkers Local 14", where: "Spokane", url: IW_DIR }],
  WI: [{ name: "Ironworkers Local 8", where: "Milwaukee", url: "https://www.iwl8.org/" }, { name: "Ironworkers Local 383", where: "Madison", url: IW_DIR }],
};

// Operating Engineers: iuoe.org/locals directory data (checked 2026-12-02).
// Construction (hoisting and portable) locals only; stationary-engineer
// locals are left out. States where the construction local couldn't be
// confirmed from the directory keep the placeholder.
const IUOE_DIR = "https://www.iuoe.org/locals";
const IUOE: Record<string, LocalBranch[]> = {
  AK: [{ name: "Operating Engineers Local 302", where: "Anchorage, Fairbanks and Juneau", url: "https://www.iuoe302.org/" }],
  AL: [{ name: "Operating Engineers Local 312", where: "Bessemer (Birmingham area)", url: IUOE_DIR }, { name: "Operating Engineers Local 653", where: "Mobile", url: IUOE_DIR }],
  AR: [{ name: "Operating Engineers Local 624", where: "Little Rock", url: "https://www.iuoe624.com/" }],
  AZ: [{ name: "Operating Engineers Local 12", where: "Phoenix", url: "https://www.local12.org/" }],
  CA: [{ name: "Operating Engineers Local 3", where: "Northern California (Concord headquarters)", url: "https://www.oe3.org/" }, { name: "Operating Engineers Local 12", where: "Southern California (Pasadena headquarters)", url: "https://www.local12.org/" }],
  CO: [{ name: "Operating Engineers Local 9", where: "Denver", url: "https://www.iuoelocal9.com/" }],
  HI: [{ name: "Operating Engineers Local 3", where: "Kapolei", url: "https://www.oe3.org/" }],
  IA: [{ name: "Operating Engineers Local 234", where: "Des Moines", url: "https://www.local234.com/" }],
  ID: [{ name: "Operating Engineers Local 302", where: "Boise and Pocatello", url: "https://www.iuoe302.org/" }],
  IL: [{ name: "Operating Engineers Local 150", where: "Countryside (Chicago area)", url: "https://local150.org/" }, { name: "Operating Engineers Local 965", where: "Springfield", url: "https://www.iuoe965.org/" }, { name: "Operating Engineers Local 318", where: "Marion", url: "http://iuoelocal318.com/" }],
  IN: [{ name: "Operating Engineers Local 103", where: "Indianapolis", url: "https://www.iuoe103.com/" }, { name: "Operating Engineers Local 150", where: "Lakeville (Northern Indiana)", url: "https://local150.org/" }],
  KS: [{ name: "Operating Engineers Local 101", where: "Wichita", url: "https://www.iuoelocal101.org/" }],
  KY: [{ name: "Operating Engineers Local 181", where: "Henderson", url: "https://www.iuoelocal181.org/" }],
  LA: [{ name: "Operating Engineers Local 406", where: "Metairie (New Orleans area)", url: "https://www.iuoelocal406.org/" }],
  MI: [{ name: "Operating Engineers Local 324", where: "Bloomfield Township (Detroit area)", url: "https://www.oe324.org/" }],
  MN: [{ name: "Operating Engineers Local 49", where: "Minneapolis", url: "https://www.local49.org/" }],
  MO: [{ name: "Operating Engineers Local 101", where: "Kansas City", url: "https://www.iuoelocal101.org/" }, { name: "Operating Engineers Local 513", where: "Bridgeton (St. Louis area)", url: "https://www.iuoe513.org/" }],
  MS: [{ name: "Operating Engineers Local 624", where: "Richland (Jackson area)", url: "https://www.iuoe624.com/" }],
  MT: [{ name: "Operating Engineers Local 302", where: "Helena, Billings, Missoula and other offices", url: "https://www.iuoe302.org/" }],
  ND: [{ name: "Operating Engineers Local 49", where: "West Fargo", url: "https://www.local49.org/" }],
  NE: [{ name: "Operating Engineers Local 571", where: "Omaha", url: "https://www.iuoe571.org/" }],
  NM: [{ name: "Operating Engineers Local 953", where: "Albuquerque", url: "https://www.iuoelocal953.com/" }],
  OH: [{ name: "Operating Engineers Local 18", where: "Cleveland", url: "https://oe18.org/" }],
  OK: [{ name: "Operating Engineers Local 627", where: "Tulsa", url: "https://iuoelocal627.org/" }],
  OR: [{ name: "Operating Engineers Local 701", where: "Gladstone (Portland area)", url: "https://www.iuoe701.com/" }],
  PA: [{ name: "Operating Engineers Local 66", where: "Pittsburgh", url: "https://www.iuoe66.org/" }, { name: "Operating Engineers Local 542", where: "Fort Washington (Philadelphia area)", url: "https://www.iuoe542.com/" }],
  SD: [{ name: "Operating Engineers Local 49", where: "Sioux Falls", url: "https://www.local49.org/" }],
  TN: [{ name: "Operating Engineers Local 917", where: "Knoxville", url: "https://www.iuoe917.org/" }, { name: "Operating Engineers Local 369", where: "Cordova (Memphis area)", url: "https://iuoe369.com/" }],
  TX: [{ name: "Operating Engineers Local 450", where: "Dayton (Houston area)", url: "https://www.iuoelocal450.org/" }, { name: "Operating Engineers Local 178", where: "Fort Worth", url: "https://www.local178.org/" }],
  VA: [{ name: "Operating Engineers Local 147", where: "Norfolk", url: "https://www.iuoe147.com/" }],
  VT: [{ name: "Operating Engineers Local 98", where: "South Burlington", url: "https://www.iuoelocal98.org/" }],
  WA: [{ name: "Operating Engineers Local 612", where: "Tacoma", url: "https://www.iuoelocal612.org/" }, { name: "Operating Engineers Local 302", where: "Bothell (Seattle area) and other offices", url: "https://www.iuoe302.org/" }],
  WI: [{ name: "Operating Engineers Local 139", where: "Pewaukee (Milwaukee area)", url: "https://www.iuoe139.org/" }],
  WV: [{ name: "Operating Engineers Local 132", where: "Charleston", url: "https://www.iuoe132.org/" }],
  WY: [{ name: "Operating Engineers Local 800", where: "Bar Nunn (Casper area)", url: "https://www.iuoe800training.com/" }],
};

// SMART sheet metal: International Training Institute training center
// finder (sheetmetal-iti.org, by-state JATC data, checked 2026-12-02).
const ITI_DIR = "https://www.sheetmetal-iti.org/find-a-training-center";
const SMART: Record<string, LocalBranch[]> = {
  AK: [{ name: "Alaska Metal & Mechanical Apprenticeship", where: "Anchorage", url: "http://www.local23jatc.org/" }, { name: "Fairbanks Area Sheet Metal Workers JATC", where: "Fairbanks", url: ITI_DIR }],
  AZ: [{ name: "Arizona Sheet Metal JATC", where: "Phoenix", url: "https://smw359.org/" }],
  CA: [{ name: "Southern California Sheet Metal JATC Training Center", where: "City of Industry (Los Angeles area)", url: "https://socalsma.org/" }, { name: "Sheet Metal Local 104 Training Centers", where: "Livermore, San Jose, Fairfield and Castroville (Bay Area)", url: "https://smw104training.org/" }, { name: "Sheet Metal JATC San Diego", where: "San Diego", url: "https://smjatcsd.org/" }],
  CO: [{ name: "Denver Sheet Metal Workers Training Institute", where: "Denver, with centers in Colorado Springs and Grand Junction", url: "https://smarthvac.training/" }],
  HI: [{ name: "Hawaii JATC for the Sheet Metal Industry", where: "Honolulu", url: ITI_DIR }],
  IA: [{ name: "Central Iowa & Waterloo Sheet Metal Joint Apprenticeship Committee", where: "Des Moines", url: ITI_DIR }, { name: "Cedar Rapids/Iowa City Sheet Metal JATC", where: "Cedar Rapids", url: ITI_DIR }],
  ID: [{ name: "Southwest Central Idaho Sheet Metal JATC", where: "Boise", url: "https://www.idjatc.org/" }, { name: "Pocatello & Southeast Idaho Sheet Metal Workers JATC", where: "Firth", url: ITI_DIR }],
  IL: [{ name: "SMART Local 265 JATC", where: "Downers Grove (Chicago area)", url: "https://www.smart265.org/" }, { name: "Sheet Metal Workers Local 73 Training Fund", where: "Bellwood (Chicago area)", url: ITI_DIR }, { name: "Local 218 Springfield Sheet Metal JATC", where: "Springfield", url: "https://smart218training.org/" }],
  IN: [{ name: "Sheet Metal Workers Local 20 JATC", where: "Indianapolis, with centers in Fort Wayne, Evansville, Portage, South Bend, Lafayette and Terre Haute", url: "http://www.smw20training.com/" }],
  KS: [{ name: "Local 29 Sheet Metal JATC", where: "Wichita", url: ITI_DIR }],
  LA: [{ name: "New Orleans Sheet Metal Workers JATC", where: "Metairie", url: ITI_DIR }, { name: "Baton Rouge Sheet Metal JATC", where: "Baton Rouge", url: ITI_DIR }, { name: "Shreveport Sheet Metal JATC", where: "Shreveport", url: ITI_DIR }],
  ME: [{ name: "Sheet Metal Workers Local 17 Training Fund of Maine", where: "Lewiston", url: ITI_DIR }],
  MI: [{ name: "Sheet Metal Workers Local 80 JATC", where: "Warren (Detroit area)", url: "http://www.smw80jac.org/" }, { name: "SMWIA Local 292 JATC", where: "Troy", url: "http://www.smwl292jatc.org/" }, { name: "Western Michigan Sheet Metal JATC", where: "Fruitport", url: ITI_DIR }],
  MN: [{ name: "Metro Area Sheet Metal JATC", where: "White Bear Lake (Twin Cities)", url: "https://www.smw10.org/" }, { name: "Central Minnesota Sheet Metal JATC", where: "St. Cloud", url: "https://www.smw10.org/" }, { name: "Southern Minnesota Sheet Metal JATC", where: "Rochester", url: ITI_DIR }],
  MO: [{ name: "St. Louis Sheet Metal JATC", where: "St. Louis", url: "https://smw36jatc.org/" }, { name: "Sheet Metal Joint Apprenticeship Committee for Greater Kansas City", where: "Raytown", url: "http://www.sheetmetal2jatc.org/" }],
  MT: [{ name: "Montana State Sheet Metal JATC", where: "Butte", url: ITI_DIR }],
  NC: [{ name: "Sheet Metal Workers Union Training of North Carolina", where: "High Point", url: ITI_DIR }],
  NE: [{ name: "Local 3 Omaha Area Sheet Metal JATC", where: "Omaha", url: "http://www.sheetmetalworkerslocal3.org/" }],
  NH: [{ name: "Manchester NH Sheet Metal JATC (Local 17)", where: "Bennington", url: ITI_DIR }],
  NM: [{ name: "SMART Local 49 JATC", where: "Albuquerque", url: "http://smwlu49.org/" }],
  NY: [{ name: "Sheet Metal Workers Local 28 JATC", where: "Jamaica (New York City)", url: ITI_DIR }, { name: "Sheet Metal Workers Local 71 JATC", where: "Buffalo", url: "https://smartlocal71.com/" }, { name: "Rochester Sheet Metal JATC Local 46", where: "Rochester", url: "https://www.smw46.com/" }],
  OH: [{ name: "Sheet Metal Workers Local 33 Cleveland District JATC", where: "Parma (Cleveland area)", url: "https://sheetmetaltraining.org/" }, { name: "Columbus Sheet Metal Workers Apprenticeship", where: "Columbus", url: "https://www.csmwa.org/" }, { name: "Sheet Metal Workers Local 24 Cincinnati Training Trust Fund", where: "Forest Park (Cincinnati area)", url: "https://www.cincysmwa.org/" }],
  OR: [{ name: "Sheet Metal Institute", where: "Portland and Springfield", url: "https://www.sheetmetalinstitute.org/" }],
  PA: [{ name: "Sheet Metal Workers Local 19 JATC", where: "Philadelphia", url: "https://www.smartlu19.org/" }, { name: "Sheet Metal Workers Local 12 JATC", where: "Pittsburgh", url: "https://www.sheetmetalapprenticetraining.com/" }, { name: "SMART Local 44 JATC of Northeastern PA", where: "Wilkes-Barre", url: ITI_DIR }],
  SC: [{ name: "Charleston Area Sheet Metal Workers JATC", where: "Walterboro", url: ITI_DIR }],
  SD: [{ name: "South Dakota Areawide Sheet Metal JATC", where: "Mitchell", url: ITI_DIR }],
  TN: [{ name: "Nashville Sheet Metal JATC", where: "Nashville", url: "http://www.sheetmetal177.com/" }, { name: "Memphis Sheet Metal JATC", where: "Memphis", url: "http://www.smartunion4.org/" }, { name: "Knoxville Area Sheet Metal JATC", where: "Knoxville", url: ITI_DIR }],
  TX: [{ name: "Houston Area Sheet Metal JATC", where: "Waller", url: "https://smart54jatc.org/" }, { name: "Dallas/Fort Worth Sheet Metal JATC", where: "Euless", url: "http://www.dfwsheetmetaljatc.org/" }, { name: "Sheet Metal Workers Local 67 JATC", where: "San Antonio and Austin", url: ITI_DIR }],
  UT: [{ name: "Utah Sheet Metal Education & Training Trust", where: "West Valley City", url: "https://www.utahsheetmetalcareers.org/" }],
  WA: [{ name: "Western Washington Sheet Metal JATC", where: "Everett and DuPont", url: "http://www.wwsmjatc.org/" }, { name: "Northeast Washington-North Idaho Sheet Metal Educational Training Trust", where: "Spokane Valley", url: ITI_DIR }],
  WI: [{ name: "Milwaukee Sheet Metal Workers JATC", where: "Waukesha", url: "https://www.milsmjatc.com/" }, { name: "Fox Valley Sheet Metal JATC", where: "Neenah", url: "http://www.fvasmapprenticeship.org/" }, { name: "Madison Area Sheet Metal JATC", where: "Sun Prairie", url: ITI_DIR }],
  WY: [{ name: "Casper Area Sheet Metal JATC", where: "Casper", url: ITI_DIR }],
};

// Bricklayers (BAC): International Masonry Training and Education Foundation
// training directory, imtef.org/imtef-training-directory (checked 2026-12-02).
// Centers don't have sites of their own, so each links to the directory,
// which lists the training coordinator's phone and email.
const IMTEF_DIR = "https://imtef.org/imtef-training-directory/";
const BAC: Record<string, LocalBranch[]> = {
  AZ: [{ name: "BAC Mountain West Training Center", where: "Phoenix", url: IMTEF_DIR }],
  CA: [{ name: "BAC Local 4 Brick Masons Apprentice Training", where: "La Verne (Los Angeles area)", url: IMTEF_DIR }, { name: "BAC Local 3 California Training Center", where: "Tracy (Northern California)", url: IMTEF_DIR }],
  CO: [{ name: "BAC Mountain West Training Center", where: "Denver", url: IMTEF_DIR }],
  HI: [{ name: "BAC Local 1 Hawaii Masons Training Facility", where: "Honolulu, with sites in Hilo, Kahului and Lihue", url: IMTEF_DIR }],
  IA: [{ name: "BAC Local 3 Iowa Training Center", where: "Marshalltown", url: IMTEF_DIR }],
  IL: [{ name: "District Council Training Center of Illinois", where: "Addison (Chicago area)", url: IMTEF_DIR }, { name: "BAC Local 8 Illinois JATC", where: "Springfield", url: IMTEF_DIR }],
  IN: [{ name: "BAC Local 4 Indiana/Kentucky Training Center", where: "Indianapolis, with sites in Fort Wayne, Griffith, Columbus, Vincennes and Warsaw", url: IMTEF_DIR }],
  MI: [{ name: "BAC Local 2 Michigan Training Center", where: "Warren (Detroit area) and Lansing", url: IMTEF_DIR }],
  MN: [{ name: "BAC Local 1 Minnesota/North Dakota Training Center", where: "New Hope (Twin Cities)", url: IMTEF_DIR }],
  MO: [{ name: "BAC Local 1 Missouri Training Center", where: "Earth City (St. Louis area)", url: IMTEF_DIR }, { name: "BAC Local 15 Training Center", where: "North Kansas City, Jefferson City and Springfield", url: IMTEF_DIR }],
  MT: [{ name: "BAC Local 1 Oregon/Washington/Idaho/Montana Training Center", where: "Missoula", url: IMTEF_DIR }],
  NE: [{ name: "BAC Local 15 Training Center", where: "Omaha", url: IMTEF_DIR }],
  NM: [{ name: "BAC Mountain West Training Center", where: "Albuquerque", url: IMTEF_DIR }],
  OH: [{ name: "Northern Ohio Regional Masonry Training Center", where: "Amherst", url: IMTEF_DIR }, { name: "Southern Ohio Regional Masonry Training Center", where: "Batavia (Cincinnati area)", url: IMTEF_DIR }],
  OK: [{ name: "BAC Local 5 Oklahoma/Texas Training Center", where: "Oklahoma City", url: IMTEF_DIR }],
  OR: [{ name: "BAC Local 1 Oregon/Washington/Idaho/Montana Training Center", where: "Portland", url: IMTEF_DIR }],
  PA: [{ name: "BAC Local 1 Pennsylvania Training Center", where: "Philadelphia", url: IMTEF_DIR }, { name: "BAC Local 9 Training Center", where: "Pittsburgh", url: IMTEF_DIR }, { name: "BAC Local 5 Training Center", where: "Harrisburg", url: IMTEF_DIR }],
  TN: [{ name: "BAC Local 8 Southeast Training Center", where: "Nashville", url: IMTEF_DIR }],
  TX: [{ name: "BAC Local 5 Oklahoma/Texas Training Center", where: "Houston", url: IMTEF_DIR }],
  UT: [{ name: "BAC Mountain West Training Center", where: "Murray (Salt Lake City area)", url: IMTEF_DIR }],
  WA: [{ name: "BAC Local 1 Washington/Alaska Training Center", where: "Seattle", url: IMTEF_DIR }, { name: "BAC Local 1 Oregon/Washington/Idaho/Montana Training Center", where: "Spokane", url: IMTEF_DIR }],
  WI: [{ name: "Wisconsin Bricklayers Training Center", where: "New Berlin (Milwaukee area)", url: IMTEF_DIR }, { name: "Northeast Wisconsin Area JAC", where: "Green Bay", url: IMTEF_DIR }],
};


// Carpenters and millwrights (UBC): the UBC training center map
// (map.carpenters.org, linked from carpenters.org/training-center; checked
// 2026-12-02). Each url is that center's own page on the UBC map. Millwright
// entries use only centers whose name says they train millwrights.
const UBC = "https://map.carpenters.org/?training-center=";
const UBC_CARPENTERS: Record<string, LocalBranch[]> = {
  AK: [{ name: "Anchorage Carpenters Training Center", where: "Anchorage", url: UBC + "anchorage-training-center-134" }, { name: "Fairbanks Carpenters Training Center", where: "Fairbanks", url: UBC + "fairbanks-training-center-98" }],
  AL: [{ name: "Central Alabama Carpenters and Millwrights Training Center", where: "Pelham (Birmingham area)", url: UBC + "central-alabama-carpenters-and-millwrights-training-center-48" }, { name: "North Alabama Carpenters Training Center", where: "Florence", url: UBC + "north-alabama-carpenters-training-center-84" }],
  AR: [{ name: "Russellville Carpenters and Millwrights Training Center", where: "Russellville", url: UBC + "russellville-carpenters-and-millwrights-training-center-286" }],
  AZ: [{ name: "Phoenix Carpenters Training Center", where: "Phoenix", url: UBC + "phoenix-training-center-58" }],
  CA: [{ name: "Carpenters Training Committee for Northern California", where: "Pleasanton, with centers in Fairfield, Fresno and Morgan Hill", url: UBC + "carpenters-training-committee-for-northern-california-district-office-3-119" }, { name: "Whittier Carpenters Training Center", where: "Whittier (Los Angeles area)", url: UBC + "whittier-training-center-198" }, { name: "San Diego Carpenters Training Center", where: "San Diego", url: UBC + "san-diego-training-center-201" }],
  CO: [{ name: "Denver Carpenters Training Center", where: "Denver", url: UBC + "denver-training-center-75" }],
  HI: [{ name: "Hawaii Carpenters and Drywall Training Fund Center", where: "Kapolei", url: UBC + "hawaii-carpenters-and-drywall-training-fund-center-124" }],
  IA: [{ name: "Carpenters Training Institute, Des Moines Campus", where: "Altoona", url: UBC + "carpenters-training-institute-des-moines-campus-10" }, { name: "Carpenters Training Institute, Five Rivers Campus", where: "Cedar Rapids", url: UBC + "carpenters-training-institute-five-rivers-campus-89" }],
  ID: [{ name: "Boise Carpenters Training Center", where: "Boise", url: UBC + "boise-training-center-206" }, { name: "Idaho Falls Carpenters Training Center", where: "Idaho Falls", url: UBC + "idaho-falls-training-center-207" }],
  KS: [{ name: "Mid-America Carpenters Regional Council Training Center, Topeka Campus", where: "Topeka", url: UBC + "mid-america-carpenters-regional-council-apprentice-and-training-center-topeka-kansas-campus-144" }],
  LA: [{ name: "Metairie Carpenters Training Center", where: "Metairie (New Orleans area)", url: UBC + "metairie-training-center-82" }, { name: "Baton Rouge Carpenters & Millwrights Training Center", where: "Baton Rouge", url: UBC + "baton-rouge-carpenters-millwrights-training-center-184" }],
  MT: [{ name: "Helena Carpenters Training Center", where: "Helena", url: UBC + "helena-training-center-130" }, { name: "Billings Carpenters Training Center", where: "Billings", url: UBC + "billings-training-center-92" }],
  NC: [{ name: "Charlotte Carpenters Training Center", where: "Charlotte", url: UBC + "charlotte-training-center-1413" }, { name: "Raleigh/Durham Carpenters Training Center", where: "Durham", url: UBC + "raleigh-durham-training-center-1420" }],
  NE: [{ name: "Carpenters Training Institute, Omaha Campus", where: "Papillion (Omaha area)", url: UBC + "carpenters-training-institute-omaha-campus-81" }],
  NM: [{ name: "Albuquerque Carpenters Training Center", where: "Albuquerque", url: UBC + "albuquerque-training-center-96" }],
  OK: [{ name: "Oklahoma City Carpenters Training Center", where: "Oklahoma City", url: UBC + "oklahoma-city-carpenters-training-center-285" }, { name: "Tulsa Carpenters Training Center", where: "Tulsa", url: UBC + "tulsa-carpenters-training-center-191" }],
  OR: [{ name: "Portland Carpenters Training Center", where: "Portland", url: UBC + "portland-training-center-202" }, { name: "Tangent Carpenters Training Center", where: "Tangent (Willamette Valley)", url: UBC + "tangent-training-center-718" }],
  UT: [{ name: "Utah Carpenters Training Center", where: "West Jordan", url: UBC + "utah-training-center-341" }],
  VA: [{ name: "Eastern Atlantic States Carpenters Technical Centers, Ashland", where: "Ashland (Richmond area)", url: UBC + "easctc-ashland-1374" }, { name: "Eastern Atlantic States Carpenters Technical Centers, Charles City", where: "Charles City", url: UBC + "easctc-charles-city-298" }],
  WA: [{ name: "Kent Carpenters Training Center", where: "Kent (Seattle area)", url: UBC + "kent-training-center-287" }, { name: "DuPont Carpenters Training Center", where: "DuPont", url: UBC + "dupont-training-center-1409" }, { name: "Spokane Carpenters Training Center", where: "Spokane", url: UBC + "spokane-training-center-362" }],
  WV: [{ name: "Eastern Atlantic States Carpenters Technical Centers, Nitro", where: "Nitro (Charleston area)", url: UBC + "easctc-nitro-1335" }, { name: "Eastern Atlantic States Carpenters Technical Centers, Bridgeport", where: "Bridgeport", url: UBC + "easctc-bridgeport-1336" }],
};
const UBC_MILLWRIGHTS: Record<string, LocalBranch[]> = {
  AL: [{ name: "Central Alabama Carpenters and Millwrights Training Center", where: "Pelham (Birmingham area)", url: UBC + "central-alabama-carpenters-and-millwrights-training-center-48" }],
  AR: [{ name: "Russellville Carpenters and Millwrights Training Center", where: "Russellville", url: UBC + "russellville-carpenters-and-millwrights-training-center-286" }],
  FL: [{ name: "Millwrights Statewide Training Center", where: "Tampa", url: UBC + "millwrights-statewide-training-center-74" }],
  IL: [{ name: "Mid-America Carpenters Regional Council Illowa Millwrights Apprentice & Training", where: "East Moline", url: UBC + "mid-america-carpenters-regional-council-illowa-millwrights-apprentice-training-116" }],
  LA: [{ name: "Baton Rouge Carpenters & Millwrights Training Center", where: "Baton Rouge", url: UBC + "baton-rouge-carpenters-millwrights-training-center-184" }],
  MI: [{ name: "Detroit Millwright Training Center", where: "Detroit", url: UBC + "detroit-millwright-training-center-13" }, { name: "Wayland Millwright Training Center", where: "Wayland (Grand Rapids area)", url: UBC + "wayland-millwright-training-center-63" }, { name: "Marquette Millwrights Training Center", where: "Negaunee (Upper Peninsula)", url: UBC + "marquette-millwrights-training-center-1281" }],
  MS: [{ name: "Moss Point Carpenter & Millwright Training Center", where: "Moss Point", url: UBC + "moss-point-carpenter-millwright-training-center-282" }],
  TN: [{ name: "East Tennessee Carpenters and Millwrights Training Center", where: "Oak Ridge", url: UBC + "east-tennessee-carpenters-and-millwrights-training-center-149" }, { name: "Tri-State Carpenters & Millwrights Training Center", where: "Chattanooga", url: UBC + "tri-state-carpenters-millwrights-training-center-150" }],
  TX: [{ name: "Houston Carpenters and Millwrights Training Center", where: "Pasadena (Houston area)", url: UBC + "houston-carpenters-and-millwrights-training-center-19" }, { name: "Arlington Carpenter & Millwright Training Center", where: "Arlington (Dallas-Fort Worth)", url: UBC + "arlington-carpenter-millwright-training-center-14" }],
};

// UA plumbers and pipefitters: ua.org/find-a-local-union (checked
// 2026-12-02). Sprinkler fitter locals (281, 483, 669, 699, 704 and others)
// are left out: they have their own program page. Each local runs its own
// JATC; the UA directory lists its address and phone.
const UA_DIR = "https://ua.org/find-a-local-union/";
const UA: Record<string, LocalBranch[]> = {
  AK: [{ name: "UA Local 367", where: "Anchorage", url: UA_DIR }, { name: "UA Local 375", where: "Fairbanks", url: UA_DIR }],
  AZ: [{ name: "UA Local 469", where: "Phoenix", url: UA_DIR }],
  CA: [{ name: "UA Local 78", where: "Los Angeles", url: UA_DIR }, { name: "UA Local 38", where: "San Francisco", url: UA_DIR }, { name: "UA Local 230", where: "San Diego", url: UA_DIR }],
  CO: [{ name: "UA Local 3", where: "Aurora (Denver area)", url: UA_DIR }, { name: "UA Local 208", where: "Denver", url: UA_DIR }],
  HI: [{ name: "UA Local 675", where: "Honolulu", url: UA_DIR }],
  ID: [{ name: "UA Local 296", where: "Meridian (Boise area)", url: UA_DIR }, { name: "UA Local 648", where: "Pocatello", url: UA_DIR }],
  IL: [{ name: "UA Local 130", where: "Chicago (plumbers)", url: UA_DIR }, { name: "UA Local 597", where: "Chicago (pipefitters)", url: UA_DIR }, { name: "UA Local 137", where: "Springfield", url: UA_DIR }],
  IN: [{ name: "UA Local 440", where: "Indianapolis", url: UA_DIR }, { name: "UA Local 166", where: "Fort Wayne", url: UA_DIR }, { name: "UA Local 210", where: "Merrillville (Northwest Indiana)", url: UA_DIR }],
  IA: [{ name: "UA Local 33", where: "Des Moines", url: UA_DIR }, { name: "UA Local 125", where: "Cedar Rapids", url: UA_DIR }],
  LA: [{ name: "UA Local 60", where: "Metairie (New Orleans area)", url: UA_DIR }, { name: "UA Local 198", where: "Baton Rouge", url: UA_DIR }, { name: "UA Local 141", where: "Shreveport", url: UA_DIR }],
  MI: [{ name: "UA Local 98", where: "Madison Heights (Detroit area)", url: UA_DIR }, { name: "UA Local 636", where: "Farmington Hills (Detroit area)", url: UA_DIR }, { name: "UA Local 333", where: "Lansing", url: UA_DIR }],
  MN: [{ name: "UA Local 15", where: "Maple Grove (Minneapolis area)", url: UA_DIR }, { name: "UA Local 34", where: "St. Paul", url: UA_DIR }, { name: "UA Local 539", where: "Minneapolis", url: UA_DIR }],
  MS: [{ name: "UA Local 619", where: "Vicksburg", url: UA_DIR }, { name: "UA Local 568", where: "Saucier (Gulfport area)", url: UA_DIR }, { name: "UA Local 436", where: "Pascagoula", url: UA_DIR }],
  MO: [{ name: "UA Local 562", where: "Earth City (St. Louis area)", url: UA_DIR }, { name: "UA Local 8", where: "Kansas City", url: UA_DIR }, { name: "UA Local 178", where: "Springfield", url: UA_DIR }],
  MT: [{ name: "UA Local 30", where: "Billings", url: UA_DIR }, { name: "UA Local 41", where: "Butte", url: UA_DIR }, { name: "UA Local 459", where: "Missoula", url: UA_DIR }],
  NE: [{ name: "UA Local 16", where: "Omaha", url: UA_DIR }, { name: "UA Local 464", where: "Omaha", url: UA_DIR }],
  OH: [{ name: "UA Local 189", where: "Columbus", url: UA_DIR }, { name: "UA Local 55", where: "Brooklyn Heights (Cleveland area)", url: UA_DIR }, { name: "UA Local 392", where: "Cincinnati", url: UA_DIR }],
  OK: [{ name: "UA Local 344", where: "Oklahoma City", url: UA_DIR }, { name: "UA Local 430", where: "Tulsa", url: UA_DIR }],
  OR: [{ name: "UA Local 290", where: "Tualatin (Portland area)", url: UA_DIR }],
  PA: [{ name: "UA Local 690", where: "Philadelphia (plumbers)", url: UA_DIR }, { name: "UA Local 420", where: "Philadelphia (pipefitters)", url: UA_DIR }, { name: "UA Local 27", where: "Coraopolis (Pittsburgh area)", url: UA_DIR }],
  SC: [{ name: "UA Local 421", where: "North Charleston", url: UA_DIR }],
  UT: [{ name: "UA Local 140", where: "Salt Lake City", url: UA_DIR }],
  WA: [{ name: "UA Local 32", where: "Renton (Seattle area)", url: UA_DIR }, { name: "UA Local 44", where: "Spokane", url: UA_DIR }, { name: "UA Local 598", where: "Pasco", url: UA_DIR }],
  WI: [{ name: "UA Local 75", where: "Milwaukee", url: UA_DIR }, { name: "UA Local 601", where: "Milwaukee", url: UA_DIR }, { name: "UA Local 400", where: "Kaukauna (Fox Valley)", url: UA_DIR }],
  WY: [{ name: "UA Local 192", where: "Cheyenne", url: UA_DIR }],
};

// Elevator constructors: NEIEP training site list, neiep.org/contact-us
// (checked 2026-12-02). NEIEP runs the classroom side of the IUEC
// apprenticeship at these sites; states without one use remote learning
// and keep the placeholder.
const NEIEP_DIR = "https://www.neiep.org/contact-us/#neiep-locations";
const NEIEP: Record<string, LocalBranch[]> = {
  AK: [{ name: "NEIEP elevator constructor classroom training", where: "Anchorage", url: NEIEP_DIR }],
  AZ: [{ name: "NEIEP elevator constructor classroom training", where: "Phoenix and Tucson", url: NEIEP_DIR }],
  CT: [{ name: "NEIEP elevator constructor classroom training", where: "Meriden (Hartford area)", url: NEIEP_DIR }],
  HI: [{ name: "NEIEP elevator constructor classroom training", where: "Honolulu", url: NEIEP_DIR }],
  IA: [{ name: "NEIEP elevator constructor classroom training", where: "Des Moines, Swisher and Sioux City", url: NEIEP_DIR }],
  ID: [{ name: "NEIEP elevator constructor classroom training", where: "Boise", url: NEIEP_DIR }],
  IL: [{ name: "NEIEP elevator constructor classroom training", where: "Chicago Ridge (Chicago area), Peoria and Moline", url: NEIEP_DIR }],
  IN: [{ name: "NEIEP elevator constructor classroom training", where: "Indianapolis, Fort Wayne, South Bend and Evansville", url: NEIEP_DIR }],
  MA: [{ name: "NEIEP elevator constructor classroom training", where: "Dorchester (Boston), Woburn and Fiskdale (Springfield area)", url: NEIEP_DIR }],
  ME: [{ name: "NEIEP elevator constructor classroom training", where: "Lewiston", url: NEIEP_DIR }],
  MI: [{ name: "NEIEP elevator constructor classroom training", where: "Detroit and Lansing", url: NEIEP_DIR }],
  MN: [{ name: "NEIEP elevator constructor classroom training", where: "Little Canada (Twin Cities) and Rochester", url: NEIEP_DIR }],
  ND: [{ name: "NEIEP elevator constructor classroom training", where: "Fargo", url: NEIEP_DIR }],
  NE: [{ name: "NEIEP elevator constructor classroom training", where: "Omaha", url: NEIEP_DIR }],
  OH: [{ name: "NEIEP elevator constructor classroom training", where: "Brook Park (Cleveland area), Columbus, Cincinnati, Toledo and Kent (Akron area)", url: NEIEP_DIR }],
  OR: [{ name: "NEIEP elevator constructor classroom training", where: "Portland", url: NEIEP_DIR }],
  PA: [{ name: "NEIEP elevator constructor classroom training", where: "Philadelphia, Pittsburgh, Harrisburg, Pittston and Erie", url: NEIEP_DIR }],
  RI: [{ name: "NEIEP elevator constructor classroom training", where: "Warwick (NEIEP's national training center)", url: NEIEP_DIR }],
  UT: [{ name: "NEIEP elevator constructor classroom training", where: "Salt Lake City", url: NEIEP_DIR }],
  WA: [{ name: "NEIEP elevator constructor classroom training", where: "Seattle, Everett, Fife and Spokane", url: NEIEP_DIR }],
  WI: [{ name: "NEIEP elevator constructor classroom training", where: "New Berlin (Milwaukee area), Madison and Appleton", url: NEIEP_DIR }],
};

// Sprinkler fitters: UA Sprinkler Fitters Local 669 JATC runs the union
// apprenticeship in all or part of 48 states (training669.org; checked
// 2026-12-02). Metro areas with their own sprinkler local (from the UA
// directory) list it first.
const LOCAL_669: LocalBranch = {
  name: "UA Sprinkler Fitters Local 669 JATC",
  where: "Statewide (apply through a union sprinkler contractor or a Local 669 profile)",
  url: "https://www.training669.org/",
};
const SPRINKLER: Record<string, LocalBranch[]> = {
  AZ: [LOCAL_669],
  CO: [LOCAL_669],
  CT: [LOCAL_669],
  IA: [LOCAL_669],
  ID: [LOCAL_669],
  IL: [{ name: "Sprinkler Fitters UA Local 281", where: "Alsip (Chicago area)", url: UA_DIR }, LOCAL_669],
  IN: [LOCAL_669],
  MD: [LOCAL_669],
  ME: [LOCAL_669],
  MI: [{ name: "Sprinkler Fitters UA Local 704", where: "Southfield (Detroit area)", url: UA_DIR }, LOCAL_669],
  MN: [{ name: "Sprinkler Fitters UA Local 417", where: "Shoreview (Twin Cities)", url: UA_DIR }, LOCAL_669],
  ND: [LOCAL_669],
  NE: [LOCAL_669],
  NH: [LOCAL_669],
  OH: [LOCAL_669],
  PA: [{ name: "Sprinkler Fitters UA Local 692", where: "Philadelphia", url: UA_DIR }, LOCAL_669],
  RI: [LOCAL_669],
  SD: [LOCAL_669],
  UT: [LOCAL_669],
  VT: [LOCAL_669],
  WI: [LOCAL_669],
  WY: [LOCAL_669],
};

// IBEW-NECA electricians: electrical training ALLIANCE inside JATC locator,
// electricaltrainingalliance.org/locateaTrainingCenter/Inside (checked
// 2026-12-02). Utility-run programs (Salt River Project, Seattle City Light)
// are left out.
const ETA_DIR = "https://www.electricaltrainingalliance.org/locateaTrainingCenter/Inside";
const IBEW: Record<string, LocalBranch[]> = {
  AK: [{ name: "Alaska Joint Electrical Apprenticeship and Training Trust", where: "Anchorage", url: "http://alaskaelectricalapprenticeship.org/" }],
  AZ: [{ name: "Phoenix Electrical JATC", where: "Phoenix", url: ETA_DIR }, { name: "Tucson Electrical JATC", where: "Tucson", url: ETA_DIR }],
  CA: [{ name: "Los Angeles County Electrical Training Institute", where: "Commerce (Los Angeles area)", url: "http://www.laett.com/" }, { name: "Alameda County Electrical JATC", where: "San Leandro (Bay Area)", url: "http://www.595jatc.org/" }, { name: "San Diego Electrical Training Trust", where: "San Diego", url: "http://www.etiedu.org/" }],
  HI: [{ name: "Hawaii Electricians JATC", where: "Honolulu", url: ETA_DIR }],
  ID: [{ name: "Southwestern Idaho Electrical JATC", where: "Boise", url: ETA_DIR }, { name: "Eastern Idaho Electrical JATC", where: "Pocatello", url: "https://www.eijatc.org/" }],
  OR: [{ name: "NECA-IBEW Electrical JATC", where: "Portland", url: ETA_DIR }, { name: "Central Electrical JATC", where: "Tangent", url: ETA_DIR }],
  WA: [{ name: "Puget Sound Electrical JATC", where: "Renton (Seattle area)", url: "http://www.psejatc.org/" }, { name: "Inland Empire Electrical Training Trust", where: "Spokane", url: "https://www.inlandelectrical.org/" }, { name: "SW Washington Electrical JATC", where: "Tacoma", url: ETA_DIR }],
  WY: [{ name: "Wyoming Electrical JATC", where: "Casper", url: "http://www.wyojatc.org/" }],
};

// Painters and glaziers (IUPAT): iupat.org/find-an-iupat-office (checked
// 2026-12-02). IUPAT runs apprenticeship through district councils that
// each serve several states; the directory lists the states served.
const DC77 = (st: string): LocalBranch => ({ name: "IUPAT District Council 77", where: `Decatur, Georgia (serves ${st})`, url: "https://iupatdc77.org/" });
const DC5 = (st: string): LocalBranch => ({ name: "IUPAT District Council 5", where: `Tukwila, Washington (serves ${st})`, url: "https://www.iupatdc5.org/" });
const DC58_TN: LocalBranch = { name: "IUPAT District Council 58", where: "Collinsville, Illinois (serves central and western Tennessee)", url: "https://www.dc58iupat.net/" };
const IUPAT_PAINTERS: Record<string, LocalBranch[]> = {
  AL: [DC77("Alabama")],
  NC: [DC77("North Carolina")],
  SC: [DC77("South Carolina")],
  TN: [DC77("Tennessee"), DC58_TN],
};
const IUPAT_GLAZIERS: Record<string, LocalBranch[]> = {
  ...IUPAT_PAINTERS,
  CA: [
    { name: "IUPAT District Council 16", where: "Livermore (Northern California)", url: "https://www.dc16iupat.org/" },
    { name: "IUPAT District Council 36", where: "Monterey Park (Southern California)", url: "https://www.dc36.org/" },
  ],
  HI: [{ name: "IUPAT District Council 50", where: "Honolulu", url: "https://www.dc50.org/" }],
  OR: [DC5("Oregon")],
  WA: [{ ...DC5("Washington"), where: "Tukwila (Seattle area)" }],
};

// Roofers: unionroofers.com/where-we-are, by-state filter with each local's
// counties served (checked 2026-12-02). No roofers local is based in these
// states; these are the locals whose territory covers them.
const ROOFERS_136 = (st: string): LocalBranch => ({ name: "Roofers and Waterproofers Local 136", where: `Atlanta, Georgia (serves ${st})`, url: "https://www.roofersandwaterprooferslocal136.com/" });
const ROOFERS_123 = (st: string): LocalBranch => ({ name: "Roofers Local 123", where: `Fort Worth, Texas (serves most of ${st})`, url: "https://unionroofers.com/where-we-are/" });
const ROOFERS: Record<string, LocalBranch[]> = {
  AL: [ROOFERS_123("Alabama"), ROOFERS_136("parts of Alabama")],
  FL: [ROOFERS_123("Florida"), ROOFERS_136("parts of Florida")],
  NC: [ROOFERS_136("North Carolina")],
  SC: [ROOFERS_136("South Carolina")],
  TN: [ROOFERS_136("Tennessee")],
};

export const LOCAL_BRANCHES: Record<string, Record<string, LocalBranch[]>> = {
  "liuna-laborer-apprenticeship": LIUNA,
  "ironworkers-apprenticeship": IRONWORKERS,
  "iuoe-heavy-equipment-operator-apprenticeship": IUOE,
  "smart-sheet-metal-apprenticeship": SMART,
  "bac-bricklayer-apprenticeship": BAC,
  "ubc-carpenter-apprenticeship": UBC_CARPENTERS,
  "ubc-millwright-apprenticeship": UBC_MILLWRIGHTS,
  "ua-plumber-pipefitter-apprenticeship": UA,
  "neiep-elevator-constructor-apprenticeship": NEIEP,
  "ua-sprinkler-fitter-apprenticeship": SPRINKLER,
  "ibew-neca-electrical-apprenticeship": IBEW,
  "iupat-painter-apprenticeship": IUPAT_PAINTERS,
  "iupat-glazier-apprenticeship": IUPAT_GLAZIERS,
  "roofers-union-apprenticeship": ROOFERS,
};
