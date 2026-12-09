// Generated from config/hubs-project-history.json by scripts/build_hubs_project_history.py.
// Do not edit by hand: change the dataset and run the script.
export default {
 "format": "hubs-project-history-v1",
 "generated": "2026-12-09",
 "projects": [
  {
   "id": "hauenstein_base_tunnel_1916",
   "name": "Hauenstein Base Tunnel (1916)",
   "localName": "Hauenstein-Basistunnel",
   "countries": [
    "CH"
   ],
   "corridors": [
    "basel-bern"
   ],
   "section": {
    "from": "Sommerau",
    "to": "Tecknau",
    "fromLatLon": [
     47.43,
     7.85
    ],
    "toLatLon": [
     47.43,
     7.84
    ],
    "km": 8.1,
    "kmSourceIds": [
     "hb_wp_hauenstein"
    ]
   },
   "type": "tunnel",
   "designSpeedKmh": null,
   "operatingSpeedKmh": null,
   "milestones": [
    {
     "kind": "construction_start",
     "date": "1912",
     "sourceIds": [
      "natmus"
     ]
    },
    {
     "kind": "opened",
     "date": "1916-01-08",
     "sourceIds": [
      "lotsberg",
      "natmus"
     ]
    }
   ],
   "summary": "8.1 km double-track base tunnel on the Basel-Olten line, built 1912-1916; the first Swiss base tunnel, under renovation in the 2020s.",
   "sources": [
    {
     "id": "natmus",
     "title": "Hauenstein Base Tunnel",
     "publisher": "Swiss National Museum blog",
     "url": "https://blog.nationalmuseum.ch/en/2022/01/hauenstein-base-tunnel/",
     "accessed": "2026-12-08"
    },
    {
     "id": "lotsberg",
     "title": "Swiss rail tunnel table",
     "publisher": "lotsberg.net",
     "url": "https://www.lotsberg.net/data/sveits/rail.html",
     "accessed": "2026-12-08"
    },
    {
     "id": "hb_wp_hauenstein",
     "title": "Hauenstein Base Tunnel",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Hauenstein_Base_Tunnel",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "An 8.1 km base tunnel took long-distance Basel–Olten trains off the steep 1858 summit line",
    "sourceIds": [
     "natmus",
     "hb_wp_hauenstein"
    ]
   },
   "before": {
    "route": {
     "value": "old Hauenstein line via Läufelfingen summit tunnel",
     "sourceIds": [
      "hb_wp_hauenstein"
     ],
     "note": "summit line has 26.3 per mille grades; freight needed bank engines"
    }
   },
   "engFacts": [
    {
     "text": "Tunnel is 8,135 m long; ground broken 31 Jan 1912, breakthrough 10 Jul 1914, 18 months ahead of contract",
     "sourceIds": [
      "natmus"
     ]
    },
    {
     "text": "Built by Julius Berger Tiefbau AG of Berlin; heavy water ingress strained pumps and halted some north-side work",
     "sourceIds": [
      "natmus"
     ]
    }
   ],
   "nameSourceIds": [
    "hb_wp_hauenstein"
   ]
  },
  {
   "id": "belgrade_bar_railway",
   "name": "Belgrade–Bar railway",
   "countries": [
    "RS",
    "ME"
   ],
   "corridors": [
    "belgrade-podgorica"
   ],
   "section": {
    "from": "Belgrade",
    "to": "Bar",
    "fromLatLon": [
     44.81,
     20.46
    ],
    "toLatLon": [
     42.1,
     19.09
    ],
    "km": 476,
    "kmSourceIds": [
     "wbr"
    ]
   },
   "type": "tunnel",
   "designSpeedKmh": null,
   "operatingSpeedKmh": null,
   "milestones": [
    {
     "kind": "opened",
     "date": "1976-05-28",
     "sourceIds": [
      "wbr"
     ]
    },
    {
     "kind": "full_opening",
     "date": "1977",
     "sourceIds": [
      "wbr"
     ]
    }
   ],
   "summary": "Mountain main line with 254 tunnels; opened 28 May 1976, electrified by end-1977; EIB-backed Montenegrin upgrade is the first in about 40 years.",
   "sources": [
    {
     "id": "wbr",
     "title": "Belgrade–Bar railway",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Belgrade%E2%80%93Bar_railway",
     "accessed": "2026-12-08"
    },
    {
     "id": "eib",
     "title": "The Montenegro railway upgrade is the first in 40 years",
     "publisher": "EIB",
     "url": "https://www.eib.org/en/stories/montenegro-railway-upgrade",
     "accessed": "2026-12-08"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "New 476 km single-track electric mountain line linking Belgrade with the Adriatic port of Bar, opened 1976.",
    "sourceIds": [
     "wbr"
    ]
   },
   "after": {
    "electrification": {
     "value": "25 kV 50 Hz AC",
     "sourceIds": [
      "wbr"
     ],
     "note": "whole length, completed end-1977"
    }
   },
   "engFacts": [
    {
     "text": "Mala Rijeka Viaduct is Europe's highest railway bridge; it was the world's highest until 2001.",
     "sourceIds": [
      "eib"
     ]
    },
    {
     "text": "About one third of the Montenegrin section runs in tunnels or on viaducts.",
     "sourceIds": [
      "eib"
     ]
    },
    {
     "text": "EUR 45m Montenegrin upgrade (EUR 20m EIB loan, EUR 20m EU grant) replaces 1976-era signalling.",
     "sourceIds": [
      "eib"
     ]
    }
   ],
   "journeyEffect": [
    {
     "pair": "Belgrade–Bar",
     "after": "7:00",
     "sourceIds": [
      "wbr"
     ],
     "sourceIdsBy": {
      "after": [
       "wbr"
      ]
     }
    }
   ]
  },
  {
   "id": "direttissima_florence_rome",
   "name": "Florence–Rome Direttissima",
   "localName": "Direttissima Firenze–Roma",
   "countries": [
    "IT"
   ],
   "corridors": [
    "florence-rome"
   ],
   "section": {
    "from": "Florence",
    "to": "Rome",
    "fromLatLon": [
     43.78,
     11.25
    ],
    "toLatLon": [
     41.9,
     12.5
    ],
    "km": 254,
    "kmSourceIds": [
     "dd_webuild"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": null,
   "operatingSpeedKmh": 250,
   "milestones": [
    {
     "kind": "partial_opening",
     "date": "1977-02-24",
     "sourceIds": [
      "wp"
     ]
    },
    {
     "kind": "partial_opening",
     "date": "1985-09-29",
     "sourceIds": [
      "wp"
     ]
    },
    {
     "kind": "partial_opening",
     "date": "1986-05-30",
     "sourceIds": [
      "wp"
     ]
    },
    {
     "kind": "full_opening",
     "date": "1992-05-26",
     "sourceIds": [
      "wp"
     ]
    }
   ],
   "summary": "Europe's first high-speed line to open: Rome–Città della Pieve in 1977, completed via Arezzo–Valdarno in 1992; 3 kV DC, 250 km/h.",
   "sources": [
    {
     "id": "wp",
     "title": "Wikipedia article",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Florence%E2%80%93Rome_high-speed_railway",
     "accessed": "2026-12-08"
    },
    {
     "id": "dd_webuild",
     "title": "Rome-Florence Direttissima High Speed Railway",
     "publisher": "Webuild",
     "url": "https://www.webuildgroup.com/en/projects/railways-metros/the-direttissima-rome-florence-railway-line/",
     "accessed": "2026-12-09"
    },
    {
     "id": "dirett_wk2",
     "title": "Ferrovia Firenze-Roma",
     "publisher": "Wikipedia",
     "url": "https://it.wikipedia.org/wiki/Ferrovia_Firenze-Roma",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "A new 254 km Rome–Florence line, 60 km shorter than the older line, which stayed in use alongside it",
    "sourceIds": [
     "dd_webuild"
    ]
   },
   "before": {
    "route": {
     "value": "older, 60 km longer Rome–Florence line",
     "sourceIds": [
      "dd_webuild"
     ]
    },
    "lineSpeedKmh": {
     "value": 100,
     "sourceIds": [
      "dirett_wk2"
     ],
     "note": "old Florence–Rome line: generally up to 100 km/h, except on some stretches"
    },
    "electrification": {
     "value": "3 kV DC",
     "note": "old Florence–Rome line",
     "sourceIds": [
      "dirett_wk2"
     ]
    }
   },
   "after": {
    "lineSpeedKmh": {
     "value": 250,
     "sourceIds": [
      "dd_webuild"
     ],
     "note": "builder: speeds up to 250 km/h"
    },
    "electrification": {
     "value": "3 kV DC",
     "sourceIds": [
      "wp"
     ]
    }
   },
   "engFacts": [
    {
     "text": "Builder's Lot 1 alone has 9 tunnels totalling 19 km, 14 viaducts and two bridges over the Tiber",
     "sourceIds": [
      "dd_webuild"
     ]
    },
    {
     "text": "Paglia viaduct is 5,375 m long: 205 spans of 25 m plus five arched spans of 50 m",
     "sourceIds": [
      "wp"
     ]
    }
   ],
   "operatingSpeedSourceIds": [
    "wp"
   ],
   "journeyEffect": [
    {
     "pair": "Florence–Rome",
     "after": "1:20",
     "sourceIds": [
      "wp"
     ],
     "sourceIdsBy": {
      "after": [
       "wp"
      ]
     }
    }
   ]
  },
  {
   "id": "hannover_wuerzburg_nbs",
   "name": "Hanover–Würzburg high-speed line",
   "localName": "Schnellfahrstrecke Hannover–Würzburg",
   "countries": [
    "DE"
   ],
   "corridors": [
    "hannover-frankfurt"
   ],
   "section": {
    "from": "Hannover",
    "to": "Würzburg",
    "fromLatLon": [
     52.38,
     9.74
    ],
    "toLatLon": [
     49.8,
     9.94
    ],
    "km": 327,
    "kmSourceIds": [
     "db-hw19"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": null,
   "operatingSpeedKmh": 250,
   "milestones": [
    {
     "kind": "construction_start",
     "date": "1973-08",
     "sourceIds": [
      "w-han",
      "db-hw19"
     ]
    },
    {
     "kind": "partial_opening",
     "date": "1979",
     "sourceIds": [
      "w-han"
     ]
    },
    {
     "kind": "partial_opening",
     "date": "1988",
     "sourceIds": [
      "w-han"
     ]
    },
    {
     "kind": "full_opening",
     "date": "1991",
     "sourceIds": [
      "w-han"
     ]
    }
   ],
   "journeyEffect": [
    {
     "pair": "Fulda–Würzburg (IC)",
     "before": "1:03",
     "after": "0:39",
     "sourceIds": [
      "w-han"
     ]
    }
   ],
   "summary": "327 km mixed-traffic line, built from 1973 and opened in stages from 1979 to 1991; 61 tunnels (~121 km), max gradient 1.25%.",
   "sources": [
    {
     "id": "w-han",
     "title": "Hanover–Würzburg high-speed railway",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Hanover%E2%80%93W%C3%BCrzburg_high-speed_railway",
     "accessed": "2026-12-08"
    },
    {
     "id": "db-hw19",
     "title": "Faktenblatt Strecke Hannover–Würzburg: Kompletterneuerung",
     "publisher": "Deutsche Bahn",
     "url": "https://www.deutschebahn.com/resource/blob/6859522/de313dca686141b90c555326ecb9269d/MP-Bauen-Faktenblatt-Hannover-Wuerzburg_122019-data.pdf",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "high",
   "corridorSections": {
    "hannover-frankfurt": {
     "from": "Hannover",
     "to": "Fulda",
     "fromLatLon": [
      52.38,
      9.74
     ],
     "toLatLon": [
      50.55,
      9.68
     ]
    }
   },
   "whatChanged": {
    "text": "327 km new high-speed line through Lower Saxony, Hesse and Bavaria with 63 tunnels and 49 bridges, opened fully 2 June 1991",
    "sourceIds": [
     "db-hw19"
    ]
   },
   "after": {
    "lineSpeedKmh": {
     "value": 280,
     "sourceIds": [
      "db-hw19"
     ],
     "note": "passenger trains; freight max 160 km/h"
    }
   },
   "engFacts": [
    {
     "text": "63 tunnels and 49 bridges on 327 km",
     "sourceIds": [
      "db-hw19"
     ]
    },
    {
     "text": "About 110 long-distance and 26 freight trains a day (2019)",
     "sourceIds": [
      "db-hw19"
     ]
    },
    {
     "text": "2019–2023 renewal: 557 km of track, 235 switches, about 700,000 sleepers and 1 million t of ballast",
     "sourceIds": [
      "db-hw19"
     ]
    }
   ],
   "operatingSpeedSourceIds": [
    "w-han"
   ]
  },
  {
   "id": "lgv_sud_est",
   "name": "LGV Sud-Est (Paris–Lyon high-speed line)",
   "localName": "LGV Sud-Est",
   "countries": [
    "FR"
   ],
   "corridors": [
    "paris-lyon",
    "paris-geneva"
   ],
   "section": {
    "from": "Combs-la-Ville (Paris)",
    "to": "Sathonay-Camp (Lyon)",
    "fromLatLon": [
     48.65,
     2.56
    ],
    "toLatLon": [
     45.82,
     4.88
    ],
    "km": 409,
    "kmSourceIds": [
     "w"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": 300,
   "operatingSpeedKmh": 300,
   "milestones": [
    {
     "kind": "approved",
     "date": "1971-03-26",
     "sourceIds": [
      "w"
     ]
    },
    {
     "kind": "construction_start",
     "date": "1976-12-07",
     "sourceIds": [
      "w"
     ]
    },
    {
     "kind": "partial_opening",
     "date": "1981-09-22",
     "sourceIds": [
      "w"
     ]
    },
    {
     "kind": "full_opening",
     "date": "1983-09-25",
     "sourceIds": [
      "w"
     ]
    }
   ],
   "summary": "First French TGV line: Saint-Florentin–Lyon opened Sept 1981, Paris section Sept 1983; 409 km, no tunnels, gradients up to 3.5%.",
   "sources": [
    {
     "id": "w",
     "title": "LGV Sud-Est",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/LGV_Sud-Est",
     "accessed": "2026-12-08"
    },
    {
     "id": "lse_wp_stflorentin",
     "title": "Saint-Florentin, Yonne (coordinates only)",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Saint-Florentin,_Yonne",
     "accessed": "2026-12-09"
    },
    {
     "id": "b33_wp_paris_marseille",
     "title": "Paris–Marseille railway",
     "publisher": "Wikipedia (en)",
     "url": "https://en.wikipedia.org/wiki/Paris%E2%80%93Marseille_railway",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "New 409 km high-speed line Paris–Lyon bypassing Dijon, replacing the 512 km classic line for TGV services",
    "sourceIds": [
     "w"
    ]
   },
   "after": {
    "electrification": {
     "value": "25 kV 50 Hz AC",
     "sourceIds": [
      "w"
     ]
    }
   },
   "sections": [
    {
     "from": "Saint-Florentin",
     "to": "Sathonay-Camp (Lyon)",
     "fromLatLon": [
      48.0,
      3.73
     ],
     "toLatLon": [
      45.82,
      4.88
     ],
     "opened": "1981-09-22",
     "sourceIds": [
      "w"
     ]
    },
    {
     "from": "Combs-la-Ville (Paris)",
     "to": "Saint-Florentin",
     "fromLatLon": [
      48.65,
      2.56
     ],
     "toLatLon": [
      48.0,
      3.73
     ],
     "opened": "1983-09-25",
     "sourceIds": [
      "w"
     ]
    }
   ],
   "engFacts": [
    {
     "text": "No tunnels on the line: gradients of up to 3.5% were used instead, against 0.8% on the classic line",
     "sourceIds": [
      "w"
     ]
    },
    {
     "text": "Route is 87 km shorter than the 512 km classic line, mainly by avoiding Dijon and other built-up areas",
     "sourceIds": [
      "w"
     ]
    }
   ],
   "designSpeedSourceIds": [
    "w"
   ],
   "operatingSpeedSourceIds": [
    "w"
   ],
   "before": {
    "electrification": {
     "value": "1.5 kV DC",
     "note": "infobox of the classic Paris–Marseille line via Dijon",
     "sourceIds": [
      "b33_wp_paris_marseille"
     ]
    }
   }
  },
  {
   "id": "mannheim_stuttgart_nbs",
   "name": "Mannheim–Stuttgart high-speed line",
   "localName": "Schnellfahrstrecke Mannheim–Stuttgart",
   "countries": [
    "DE"
   ],
   "corridors": [
    "frankfurt-stuttgart"
   ],
   "section": {
    "from": "Mannheim",
    "to": "Stuttgart",
    "fromLatLon": [
     49.48,
     8.47
    ],
    "toLatLon": [
     48.78,
     9.18
    ],
    "km": 99,
    "kmSourceIds": [
     "ms_db_fakten_2019"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": 300,
   "operatingSpeedKmh": 250,
   "milestones": [
    {
     "kind": "construction_start",
     "date": "1976",
     "sourceIds": [
      "v_dewiki_man",
      "w-man"
     ]
    },
    {
     "kind": "partial_opening",
     "date": "1987-05",
     "sourceIds": [
      "w-man"
     ]
    },
    {
     "kind": "full_opening",
     "date": "1991-05",
     "sourceIds": [
      "w-man"
     ]
    }
   ],
   "journeyEffect": [
    {
     "pair": "Mannheim–Stuttgart",
     "before": "1:17",
     "after": "0:40",
     "sourceIds": [
      "v_dewiki_man",
      "w-man"
     ],
     "sourceIdsBy": {
      "before": [
       "v_dewiki_man",
       "w-man"
      ],
      "after": [
       "w-man",
       "v_dewiki_man"
      ]
     }
    }
   ],
   "summary": "About 99 km mixed-traffic line with 15 tunnels and max gradient 1.25%; first section 1987, commercial opening May 1991 (ICE from 2 June 1991).",
   "sources": [
    {
     "id": "w-man",
     "title": "Mannheim–Stuttgart high-speed railway",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Mannheim%E2%80%93Stuttgart_high-speed_railway",
     "accessed": "2026-12-08"
    },
    {
     "id": "ms_db_fakten_2019",
     "title": "Faktenblatt Schnellfahrstrecke Mannheim–Stuttgart (Dec 2019)",
     "publisher": "Deutsche Bahn",
     "url": "https://www.deutschebahn.com/resource/blob/6859508/f9754eb25ebbed20ea68b4e1ff7dfbfe/MP-Bauen-Faktenblatt-SFS-Mannheim-Stuttgart-data.pdf",
     "accessed": "2026-12-09"
    },
    {
     "id": "v_dewiki_man",
     "title": "Schnellfahrstrecke Mannheim–Stuttgart",
     "publisher": "Wikipedia (de)",
     "url": "https://de.wikipedia.org/wiki/Schnellfahrstrecke_Mannheim%E2%80%93Stuttgart",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "high",
   "whatChanged": {
    "text": "99 km new high-speed line through Baden-Württemberg hills, replacing slow valley routes; Mannheim–Stuttgart 77 to 40 min",
    "sourceIds": [
     "ms_db_fakten_2019",
     "w-man",
     "v_dewiki_man"
    ]
   },
   "after": {
    "lineSpeedKmh": {
     "value": 280,
     "sourceIds": [
      "ms_db_fakten_2019"
     ],
     "note": "passenger max; freight max 160 km/h"
    }
   },
   "engFacts": [
    {
     "text": "99 km route: 22 km on embankments, 38 km in cuttings, 90 bridges and 15 tunnels",
     "sourceIds": [
      "ms_db_fakten_2019"
     ]
    },
    {
     "text": "Carries about 185 long-distance trains and 24 freight trains a day (2019)",
     "sourceIds": [
      "ms_db_fakten_2019"
     ]
    },
    {
     "text": "2020 renewal: 190 km of track and 54 switches replaced in a 205-day full closure",
     "sourceIds": [
      "ms_db_fakten_2019"
     ]
    }
   ],
   "designSpeedSourceIds": [
    "w-man"
   ],
   "operatingSpeedSourceIds": [
    "w-man"
   ],
   "conflicts": [
    {
     "fields": [
      "journeyEffect.0.before",
      "journeyEffect.0.after",
      "whatChanged"
     ],
     "text": "v_dewiki_man: 77 → 40 min (1991); w-man: 90 → 44 min (1991)",
     "sourceIds": [
      "w-man",
      "v_dewiki_man"
     ]
    }
   ]
  },
  {
   "id": "lgv_atlantique",
   "name": "LGV Atlantique",
   "localName": "LGV Atlantique",
   "countries": [
    "FR"
   ],
   "corridors": [
    "paris-bordeaux"
   ],
   "section": {
    "from": "Paris-Montparnasse (Montrouge)",
    "to": "Courtalain / Connerré–Tours",
    "fromLatLon": [
     48.84,
     2.32
    ],
    "toLatLon": [
     47.39,
     0.69
    ],
    "km": 232,
    "kmSourceIds": [
     "w"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": null,
   "operatingSpeedKmh": 300,
   "milestones": [
    {
     "kind": "approved",
     "date": "1984-05-25",
     "sourceIds": [
      "w"
     ]
    },
    {
     "kind": "construction_start",
     "date": "1985-02-15",
     "sourceIds": [
      "w"
     ]
    },
    {
     "kind": "partial_opening",
     "date": "1989-09-24",
     "sourceIds": [
      "w"
     ]
    },
    {
     "kind": "full_opening",
     "date": "1990-09-25",
     "sourceIds": [
      "w"
     ]
    }
   ],
   "summary": "Paris–Le Mans branch opened Sept 1989 and Courtalain–Tours branch Sept 1990; trunk later extended by LGV SEA to Bordeaux.",
   "sources": [
    {
     "id": "w",
     "title": "LGV Atlantique",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/LGV_Atlantique",
     "accessed": "2026-12-08"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "New 300 km/h line from Paris Montparnasse splitting at Courtalain for Le Mans (1989) and Tours (1990)",
    "sourceIds": [
     "w"
    ]
   },
   "after": {
    "signalling": {
     "value": "TVM-300",
     "sourceIds": [
      "w"
     ]
    }
   },
   "engFacts": [
    {
     "text": "Villejust tunnel, 4,805 m, south of Massy",
     "sourceIds": [
      "w"
     ]
    },
    {
     "text": "World speed record of 515.3 km/h set on the line on 18 May 1990",
     "sourceIds": [
      "w"
     ]
    }
   ],
   "operatingSpeedSourceIds": [
    "w"
   ]
  },
  {
   "id": "ecml_electrification",
   "name": "East Coast Main Line electrification",
   "countries": [
    "GB"
   ],
   "corridors": [
    "london-edinburgh"
   ],
   "section": {
    "from": "London King's Cross",
    "to": "Edinburgh Waverley",
    "fromLatLon": [
     51.53,
     -0.12
    ],
    "toLatLon": [
     55.95,
     -3.19
    ],
    "km": 632,
    "kmSourceIds": [
     "wp-ecml"
    ]
   },
   "type": "electrification",
   "designSpeedKmh": null,
   "operatingSpeedKmh": 201,
   "milestones": [
    {
     "kind": "opened",
     "date": "1991",
     "sourceIds": [
      "wp-ecml"
     ]
    }
   ],
   "summary": "25 kV overhead electrification of the ECML to Edinburgh completed in 1991.",
   "sources": [
    {
     "id": "wp-ecml",
     "title": "East Coast Main Line",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/East_Coast_Main_Line",
     "accessed": "2026-12-08"
    },
    {
     "id": "ecml_hansard_1991",
     "title": "East Coast Line (Electrification), HC Deb 27 November 1991 vol 199 c505W",
     "publisher": "UK Parliament (Hansard)",
     "url": "https://api.parliament.uk/historic-hansard/written-answers/1991/nov/27/east-coast-line-electrification",
     "accessed": "2026-12-09"
    },
    {
     "id": "ecml_hansard_1990",
     "title": "East Coast Electrification, HC Deb 22 October 1990 vol 178 cc61-2W",
     "publisher": "UK Parliament (Hansard)",
     "url": "https://api.parliament.uk/historic-hansard/written-answers/1990/oct/22/east-coast-electrification",
     "accessed": "2026-12-09"
    },
    {
     "id": "ecml_avanti",
     "title": "Exploring UK rail electrification",
     "publisher": "Avanti West Coast",
     "url": "https://www.avantiwestcoast.co.uk/railway-200/uk-locomotives/exploring-uk-rail-electrification",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "25 kV overhead wiring King's Cross-Edinburgh (1976-1991) let electric InterCity 225 trains replace diesel HSTs on the whole route",
    "sourceIds": [
     "wp-ecml",
     "ecml_hansard_1991"
    ]
   },
   "after": {
    "electrification": {
     "value": "25 kV AC overhead",
     "sourceIds": [
      "wp-ecml"
     ]
    }
   },
   "engFacts": [
    {
     "text": "Public electric services over the whole newly electrified line began 8 July 1991",
     "sourceIds": [
      "ecml_hansard_1991"
     ]
    },
    {
     "text": "By Oct 1990 wiring reached Leeds, beyond York to Northallerton, and Edinburgh-Berwick",
     "sourceIds": [
      "ecml_hansard_1990"
     ]
    },
    {
     "text": "Aug 1991: a heat-expanded return conductor shorted the overhead line at Portobello, Edinburgh",
     "sourceIds": [
      "ecml_hansard_1991"
     ]
    }
   ],
   "before": {
    "lineSpeedKmh": {
     "value": 201,
     "sourceIds": [
      "wp-ecml"
     ],
     "note": "max speed of HSTs on the ECML before electrification"
    }
   },
   "operatingSpeedSourceIds": [
    "wp-ecml"
   ],
   "journeyEffect": [
    {
     "pair": "London–Edinburgh",
     "before": "4:30",
     "sourceIds": [
      "wp-ecml"
     ],
     "sourceIdsBy": {
      "before": [
       "wp-ecml"
      ]
     }
    }
   ]
  },
  {
   "id": "madrid_seville_ave",
   "name": "Madrid–Seville high-speed line (AVE)",
   "countries": [
    "ES"
   ],
   "corridors": [
    "madrid-seville"
   ],
   "section": {
    "from": "Madrid Atocha",
    "to": "Seville Santa Justa",
    "fromLatLon": [
     40.41,
     -3.69
    ],
    "toLatLon": [
     37.39,
     -5.98
    ],
    "km": 471,
    "kmSourceIds": [
     "wp-hsr-es"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": 300,
   "operatingSpeedKmh": 300,
   "milestones": [
    {
     "kind": "opened",
     "date": "1992-04",
     "sourceIds": [
      "alstom-ave30",
      "wp-hsr-es"
     ]
    }
   ],
   "summary": "First Spanish standard-gauge high-speed line, opened April 1992 ahead of Expo '92; 471 km.",
   "sources": [
    {
     "id": "alstom-ave30",
     "title": "Alstom celebra el 30 aniversario del primer tren de alta velocidad de España",
     "publisher": "Alstom",
     "url": "https://www.alstom.com/es/press-releases-news/2022/4/alstom-celebra-el-30-aniversario-del-primer-tren-de-alta-velocidad-de",
     "accessed": "2026-12-08"
    },
    {
     "id": "wp-hsr-es",
     "title": "High-speed rail in Spain",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/High-speed_rail_in_Spain",
     "accessed": "2026-12-08"
    },
    {
     "id": "es_vl_25hs",
     "title": "Vía Libre Special: 25 Years of Spanish High Speed Rail (p.15, Madrid–Seville)",
     "publisher": "Vía Libre (Fundación de los Ferrocarriles Españoles)",
     "url": "https://www.vialibre.org/vldigital/VL617Special25HS/files/basic-html/page15.html",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "New 474 km standard-gauge high-speed line from Madrid via Ciudad Real and Córdoba to Seville (NAFA), first in Spain.",
    "sourceIds": [
     "es_vl_25hs"
    ]
   },
   "after": {
    "lineSpeedKmh": {
     "value": 300,
     "sourceIds": [
      "es_vl_25hs"
     ],
     "note": "designed for 300; raised from 250 to 300 by later camber works"
    },
    "electrification": {
     "value": "1x25 kV 50 Hz AC",
     "sourceIds": [
      "es_vl_25hs"
     ]
    },
    "signalling": {
     "value": "LZB and ASFA 200",
     "sourceIds": [
      "es_vl_25hs"
     ]
    }
   },
   "engFacts": [
    {
     "text": "17 tunnels totalling 16,030 m and 32 viaducts totalling 8,355 m.",
     "sourceIds": [
      "es_vl_25hs"
     ]
    },
    {
     "text": "LZB gave continuous two-way track-train data, allowing automatic driving.",
     "sourceIds": [
      "es_vl_25hs"
     ]
    },
    {
     "text": "Renfe Serie 100 trains, the first in Spain to exceed 300 km/h, opened service on 21 April 1992.",
     "sourceIds": [
      "alstom-ave30"
     ]
    }
   ],
   "designSpeedSourceIds": [
    "es_vl_25hs"
   ],
   "operatingSpeedSourceIds": [
    "es_vl_25hs"
   ],
   "journeyEffect": [
    {
     "pair": "Madrid–Seville",
     "after": "2:30",
     "sourceIds": [
      "wp-hsr-es"
     ],
     "sourceIdsBy": {
      "after": [
       "wp-hsr-es"
      ]
     }
    }
   ],
   "conflicts": [
    {
     "fields": [
      "after.lineSpeedKmh"
     ],
     "text": "es_vl_25hs: 300; wp-hsr-es: 270",
     "sourceIds": [
      "es_vl_25hs",
      "wp-hsr-es"
     ]
    }
   ]
  },
  {
   "id": "lgv_rhone_alpes",
   "name": "LGV Rhône-Alpes",
   "localName": "LGV Rhône-Alpes",
   "countries": [
    "FR"
   ],
   "corridors": [
    "lyon-marseille"
   ],
   "section": {
    "from": "Montanay (Lyon)",
    "to": "Valence area",
    "fromLatLon": [
     45.88,
     4.87
    ],
    "toLatLon": [
     44.99,
     4.98
    ],
    "km": 115,
    "kmSourceIds": [
     "w"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": 300,
   "operatingSpeedKmh": 300,
   "milestones": [
    {
     "kind": "approved",
     "date": "1989-10-28",
     "sourceIds": [
      "w"
     ]
    },
    {
     "kind": "partial_opening",
     "date": "1992-12-13",
     "sourceIds": [
      "w"
     ]
    },
    {
     "kind": "full_opening",
     "date": "1994-07-03",
     "sourceIds": [
      "w"
     ]
    }
   ],
   "summary": "Southward extension of the Paris–Lyon line past Lyon: 42 km opened Dec 1992, remaining 73 km to the Valence area in July 1994.",
   "sources": [
    {
     "id": "w",
     "title": "LGV Rhône-Alpes",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/LGV_Rh%C3%B4ne-Alpes",
     "accessed": "2026-12-08"
    },
    {
     "id": "b33_fr_lgv_rhone_alpes",
     "title": "LGV Rhône-Alpes",
     "publisher": "Wikipedia (fr)",
     "url": "https://fr.wikipedia.org/wiki/LGV_Rh%C3%B4ne-Alpes",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "A 115 km high-speed bypass east of Lyon, extending the Paris–Lyon LGV south from Montanay to Valence TGV",
    "sourceIds": [
     "w"
    ]
   },
   "after": {
    "electrification": {
     "value": "25 kV 50 Hz AC",
     "sourceIds": [
      "w"
     ]
    }
   },
   "designSpeedSourceIds": [
    "w"
   ],
   "operatingSpeedSourceIds": [
    "w"
   ],
   "journeyEffect": [
    {
     "pair": "Paris–Valence",
     "before": "2:51",
     "after": "2:20",
     "sourceIds": [
      "b33_fr_lgv_rhone_alpes"
     ],
     "sourceIdsBy": {
      "before": [
       "b33_fr_lgv_rhone_alpes"
      ],
      "after": [
       "b33_fr_lgv_rhone_alpes"
      ]
     }
    }
   ]
  },
  {
   "id": "lgv_nord",
   "name": "LGV Nord",
   "countries": [
    "FR"
   ],
   "corridors": [
    "london-paris",
    "paris-brussels"
   ],
   "section": {
    "from": "Gonesse (Paris)",
    "to": "Lille / Calais Fréthun",
    "fromLatLon": [
     48.99,
     2.45
    ],
    "toLatLon": [
     50.63,
     3.07
    ],
    "km": 333,
    "kmSourceIds": [
     "wp-lgvn"
    ]
   },
   "type": "new_hsl",
   "operatingSpeedKmh": 300,
   "milestones": [
    {
     "kind": "opened",
     "date": "1993",
     "sourceIds": [
      "wp-lgvn"
     ]
    }
   ],
   "summary": "French high-speed line from Paris towards Lille, the Channel Tunnel and Belgium, opened in 1993.",
   "sources": [
    {
     "id": "wp-lgvn",
     "title": "LGV Nord",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/LGV_Nord",
     "accessed": "2026-12-08"
    },
    {
     "id": "senat93",
     "title": "Avis budgétaire 1993-1994, transports terrestres (n° 103, tome 18)",
     "publisher": "Sénat",
     "url": "https://www.senat.fr/rap/1993-1994/i1993_1994_0103_18.pdf",
     "accessed": "2026-12-09"
    },
    {
     "id": "b33_frlgvn",
     "title": "LGV Nord",
     "publisher": "Wikipedia (fr)",
     "url": "https://fr.wikipedia.org/wiki/LGV_Nord",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "New high-speed line from Gonesse (Paris) to Lille, the Channel Tunnel and Belgium; TGV Nord served Lille from 23 May 1993",
    "sourceIds": [
     "senat93"
    ]
   },
   "engFacts": [
    {
     "text": "TGV Haute-Picardie station sited in open country at Ablaincourt-Pressoir, halfway between Amiens and Saint-Quentin",
     "sourceIds": [
      "senat93"
     ]
    }
   ],
   "operatingSpeedSourceIds": [
    "wp-lgvn"
   ],
   "journeyEffect": [
    {
     "pair": "Paris–Lille",
     "after": "1:00",
     "sourceIds": [
      "b33_frlgvn"
     ],
     "sourceIdsBy": {
      "after": [
       "b33_frlgvn"
      ]
     }
    }
   ]
  },
  {
   "id": "channel_tunnel",
   "name": "Channel Tunnel",
   "countries": [
    "GB",
    "FR"
   ],
   "corridors": [
    "london-paris",
    "london-brussels"
   ],
   "section": {
    "from": "Folkestone",
    "to": "Coquelles",
    "fromLatLon": [
     51.09,
     1.15
    ],
    "toLatLon": [
     50.93,
     1.78
    ],
    "km": 50,
    "kmSourceIds": [
     "ct_getlink_30y"
    ]
   },
   "type": "tunnel",
   "designSpeedKmh": null,
   "operatingSpeedKmh": 160,
   "milestones": [
    {
     "kind": "opened",
     "date": "1994-05-06",
     "sourceIds": [
      "hist-ch",
      "v_wct"
     ]
    }
   ],
   "plannedOpenings": [
    {
     "announced": "1989-11",
     "target": "1993-06",
     "sourceIds": [
      "csm-ch89"
     ]
    }
   ],
   "slipYears": 1,
   "summary": "50 km undersea rail tunnel formally opened 6 May 1994; opening had slipped about a year from the 1993 target.",
   "sources": [
    {
     "id": "hist-ch",
     "title": "English Channel Tunnel opens",
     "publisher": "History.com",
     "url": "https://www.history.com/this-day-in-history/english-channel-tunnel-opens",
     "accessed": "2026-12-08"
    },
    {
     "id": "hans-ch94",
     "title": "Channel Tunnel (written answer, 3 May 1994)",
     "publisher": "UK Parliament Hansard",
     "url": "https://api.parliament.uk/historic-hansard/written-answers/1994/may/03/channel-tunnel",
     "accessed": "2026-12-08"
    },
    {
     "id": "csm-ch89",
     "title": "Channel Tunnel Is Delayed",
     "publisher": "Christian Science Monitor",
     "url": "https://csmonitor.com/1989/1113/otun.html",
     "accessed": "2026-12-08"
    },
    {
     "id": "ct_getlink_30y",
     "title": "Channel Tunnel 30 years anniversary press kit (6 May 2024)",
     "publisher": "Getlink",
     "url": "https://press.getlinkgroup.com/assets/press-kit-30-years-anniversary-060524-pdf-0a9a-0791e.html",
     "accessed": "2026-12-09"
    },
    {
     "id": "v_wct",
     "title": "Channel Tunnel",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Channel_Tunnel",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "Fixed rail link under the Channel: two single-track rail tunnels plus a service tunnel, Folkestone–Coquelles",
    "sourceIds": [
     "ct_getlink_30y"
    ]
   },
   "after": {
    "tracks": {
     "value": 2,
     "sourceIds": [
      "ct_getlink_30y"
     ],
     "note": "two single-track one-way rail tunnels plus a service tunnel"
    }
   },
   "engFacts": [
    {
     "text": "50.5 km long, of which 37 km is under the sea",
     "sourceIds": [
      "ct_getlink_30y"
     ]
    },
    {
     "text": "Dug by 11 tunnel boring machines; first French TBM ('Brigitte') started down the Sangatte shaft, 40 m below ground",
     "sourceIds": [
      "ct_getlink_30y"
     ]
    },
    {
     "text": "First Franco-British junction under the Channel made in the service tunnel on 1 December 1990",
     "sourceIds": [
      "ct_getlink_30y"
     ]
    }
   ],
   "operatingSpeedSourceIds": [
    "v_wct"
   ]
  },
  {
   "id": "milan_bologna_av",
   "name": "Milan–Bologna high-speed line",
   "localName": "Linea AV/AC Milano–Bologna",
   "countries": [
    "IT"
   ],
   "corridors": [
    "milan-bologna"
   ],
   "section": {
    "from": "Milan",
    "to": "Bologna",
    "fromLatLon": [
     45.49,
     9.2
    ],
    "toLatLon": [
     44.51,
     11.34
    ],
    "km": 214,
    "kmSourceIds": [
     "wp"
    ]
   },
   "type": "new_hsl",
   "operatingSpeedKmh": 300,
   "milestones": [
    {
     "kind": "approved",
     "date": "1993-12-21",
     "sourceIds": [
      "wp"
     ]
    },
    {
     "kind": "partial_opening",
     "date": "1997",
     "sourceIds": [
      "wp"
     ]
    },
    {
     "kind": "opened",
     "date": "2008-12-13",
     "sourceIds": [
      "wp"
     ]
    }
   ],
   "summary": "Mostly opened 13 Dec 2008 (first piece Rogoredo–Sordio 1997); works took 96 months and €6.9bn against 69 months and €4.9bn estimated.",
   "sources": [
    {
     "id": "wp",
     "title": "Wikipedia article",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Milan%E2%80%93Bologna_high-speed_railway",
     "accessed": "2026-12-08"
    },
    {
     "id": "vn09",
     "title": "Milano-Roma in tre ore, nuovo record dell'alta velocità (about 50 min saved vs then-current timing)",
     "publisher": "VareseNews",
     "url": "https://www.varesenews.it/2009/03/milano-roma-in-tre-ore-nuovo-record-dell-alta-velocita/183273/",
     "accessed": "2026-12-08"
    },
    {
     "id": "vn09b",
     "title": "Dal 13 dicembre Milano-Roma sotto le tre ore (2h59)",
     "publisher": "VareseNews",
     "url": "https://www.varesenews.it/2009/10/dal-13-dicembre-milano-roma-sotto-le-tre-ore/165503/",
     "accessed": "2026-12-08"
    },
    {
     "id": "mb_rfi_linea",
     "title": "Linea Milano–Bologna (works notice)",
     "publisher": "RFI",
     "url": "https://www.rfi.it/it/rete/i-nostri-progetti/principali-interventi-lavori-programmati/linea-milano---bologna.html",
     "accessed": "2026-12-09"
    },
    {
     "id": "b33_mb_trad_it",
     "title": "Ferrovia Milano-Bologna",
     "publisher": "Wikipedia (it)",
     "url": "https://it.wikipedia.org/wiki/Ferrovia_Milano-Bologna",
     "accessed": "2026-12-09"
    },
    {
     "id": "b33_mb_av_it",
     "title": "Ferrovia Milano-Bologna (alta velocità)",
     "publisher": "Wikipedia (it)",
     "url": "https://it.wikipedia.org/wiki/Ferrovia_Milano-Bologna_(alta_velocit%C3%A0)",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "New 182 km high-speed line beside the old Milan–Bologna route, freeing it for regional and freight trains",
    "sourceIds": [
     "mb_rfi_linea"
    ]
   },
   "after": {
    "electrification": {
     "value": "25 kV 50 Hz AC",
     "sourceIds": [
      "wp"
     ],
     "note": "3 kV DC on the end sections near Milan and Bologna"
    },
    "lineSpeedKmh": {
     "value": 300,
     "note": "design speed",
     "sourceIds": [
      "wp"
     ]
    },
    "tracks": {
     "value": 2,
     "sourceIds": [
      "b33_mb_av_it"
     ]
    }
   },
   "engFacts": [
    {
     "text": "182 km main line with 40 switches and 8 interconnections (28 km) to the conventional network",
     "sourceIds": [
      "mb_rfi_linea"
     ]
    },
    {
     "text": "Replacement switches on the line are about 140 m long and weigh 200 tonnes each",
     "sourceIds": [
      "mb_rfi_linea"
     ]
    }
   ],
   "operatingSpeedSourceIds": [
    "wp"
   ],
   "journeyEffect": [
    {
     "pair": "Milan–Bologna",
     "after": "1:05",
     "sourceIds": [
      "wp"
     ],
     "sourceIdsBy": {
      "after": [
       "wp"
      ]
     }
    }
   ],
   "before": {
    "lineSpeedKmh": {
     "value": 180,
     "note": "old line, still in use alongside",
     "sourceIds": [
      "b33_mb_trad_it"
     ]
    },
    "tracks": {
     "value": 2,
     "sourceIds": [
      "b33_mb_trad_it"
     ]
    },
    "electrification": {
     "value": "3 kV DC",
     "sourceIds": [
      "b33_mb_trad_it"
     ]
    }
   }
  },
  {
   "id": "belgium_hsl1",
   "name": "Belgian HSL 1",
   "countries": [
    "BE"
   ],
   "corridors": [
    "paris-brussels",
    "london-brussels"
   ],
   "section": {
    "from": "French border (Lembeek)",
    "to": "Brussels",
    "fromLatLon": [
     50.55,
     3.97
    ],
    "toLatLon": [
     50.84,
     4.35
    ],
    "km": 71,
    "kmSourceIds": [
     "wp-hsl1"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": 300,
   "operatingSpeedKmh": 300,
   "milestones": [
    {
     "kind": "opened",
     "date": "1997-12",
     "sourceIds": [
      "wp-hsr-be"
     ]
    }
   ],
   "journeyEffect": [
    {
     "pair": "Paris–Brussels, 1996 → Dec 1997",
     "before": "2:07",
     "after": "1:25",
     "sourceIds": [
      "wp-thalys"
     ]
    }
   ],
   "summary": "Belgian high-speed line to the French border, opened in 1997.",
   "sources": [
    {
     "id": "wp-hsr-be",
     "title": "High-speed rail in Belgium",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/High-speed_rail_in_Belgium",
     "accessed": "2026-12-08"
    },
    {
     "id": "wp-thalys",
     "title": "Thalys",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Thalys",
     "accessed": "2026-12-08"
    },
    {
     "id": "hsl1_vda",
     "title": "10 years of renovation for the Brussels-Paris high-speed line",
     "publisher": "Voyages d'Affaires",
     "url": "https://www.voyages-d-affaires.com/en/renovating-the-brussels-paris-high-speed-line",
     "accessed": "2026-12-09"
    },
    {
     "id": "wp-hsl1",
     "title": "HSL 1",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/HSL_1",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "Belgium's first high-speed line, Brussels to the French border, opened in 1997 for 300 km/h running",
    "sourceIds": [
     "hsl1_vda",
     "wp-hsl1"
    ]
   },
   "after": {
    "lineSpeedKmh": {
     "value": 300,
     "sourceIds": [
      "hsl1_vda"
     ]
    },
    "signalling": {
     "value": "TVM-430 cab signalling",
     "sourceIds": [
      "wp-hsl1"
     ]
    }
   },
   "engFacts": [
    {
     "text": "Carries around 100 trains a day; renewal runs to 2035 with a budget of 310 million",
     "sourceIds": [
      "hsl1_vda"
     ]
    },
    {
     "text": "2024 renewal phase planned 35.2 km of new rail, about 30,000 sleepers and 5,500 t of ballast",
     "sourceIds": [
      "hsl1_vda"
     ]
    }
   ],
   "designSpeedSourceIds": [
    "wp-thalys"
   ],
   "operatingSpeedSourceIds": [
    "wp-hsl1"
   ],
   "nameSourceIds": [
    "wp-hsl1"
   ]
  },
  {
   "id": "hannover_berlin_hsl",
   "name": "Hanover–Berlin high-speed line",
   "localName": "Schnellfahrstrecke Hannover–Berlin",
   "countries": [
    "DE"
   ],
   "corridors": [
    "hannover-berlin"
   ],
   "section": {
    "from": "Hannover",
    "to": "Berlin",
    "fromLatLon": [
     52.38,
     9.74
    ],
    "toLatLon": [
     52.52,
     13.37
    ],
    "km": 258,
    "kmSourceIds": [
     "w-hb"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": 250,
   "operatingSpeedKmh": 250,
   "milestones": [
    {
     "kind": "construction_start",
     "date": "1992-11-11",
     "sourceIds": [
      "w-hb"
     ]
    },
    {
     "kind": "partial_opening",
     "date": "1998-05-24",
     "sourceIds": [
      "w-hb"
     ]
    },
    {
     "kind": "full_opening",
     "date": "1998-09-20",
     "sourceIds": [
      "w-hb"
     ]
    }
   ],
   "journeyEffect": [
    {
     "pair": "Hannover–Berlin",
     "before": "4:12",
     "after": "1:30",
     "sourceIds": [
      "w-hb"
     ]
    }
   ],
   "summary": "About 258 km line designed for 250 km/h; section Wolfsburg–Stendal opened May 1998, whole line September 1998, a year after the 1997 target.",
   "sources": [
    {
     "id": "w-hb",
     "title": "Hanover–Berlin high-speed railway",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Hanover%E2%80%93Berlin_high-speed_railway",
     "accessed": "2026-12-08"
    },
    {
     "id": "hb_signal_1998",
     "title": "Neubaustrecke Berlin–Hannover in Betrieb (SIGNAL 08-09/1998)",
     "publisher": "IGEB / signalarchiv.de",
     "url": "https://signalarchiv.de/pdf/10003844.pdf",
     "accessed": "2026-12-09"
    },
    {
     "id": "hb_signal_2005",
     "title": "2006 nur noch eingeschränkter Ausbau? (SIGNAL 03/2005)",
     "publisher": "IGEB / signalarchiv.de",
     "url": "https://signalarchiv.de/pdf/10002724.pdf",
     "accessed": "2026-12-09"
    },
    {
     "id": "b33_de_sfs_hannover_berlin",
     "title": "Schnellfahrstrecke Hannover–Berlin",
     "publisher": "Wikipedia (de)",
     "url": "https://de.wikipedia.org/wiki/Schnellfahrstrecke_Hannover%E2%80%93Berlin",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "high",
   "whatChanged": {
    "text": "New and upgraded line via Stendal and Wolfsburg; the hourly ICE Berlin–Düsseldorf left the route via Magdeburg and Potsdam",
    "sourceIds": [
     "hb_signal_1998"
    ]
   },
   "before": {
    "route": {
     "value": "via Potsdam and Magdeburg",
     "sourceIds": [
      "hb_signal_1998"
     ]
    }
   },
   "after": {
    "route": {
     "value": "new/upgraded line via Wolfsburg and Stendal",
     "sourceIds": [
      "hb_signal_1998"
     ]
    },
    "trainsPerHour": {
     "value": 1,
     "sourceIds": [
      "hb_signal_1998"
     ],
     "note": "ICE line 10 Berlin-Düsseldorf hourly; 17 pairs/day, previously 9"
    }
   },
   "engFacts": [
    {
     "text": "First German line built mostly on slab (ballastless) track; Elbe bridge at Hämerten is 812 m long",
     "sourceIds": [
      "w-hb"
     ]
    },
    {
     "text": "At opening ICE 2 trains were limited to 200 km/h when running driving-trailer first",
     "sourceIds": [
      "hb_signal_1998"
     ]
    },
    {
     "text": "Line speeds: Lehrte-Wolfsburg 200 km/h; 180 km new line Berlin-Wolfsburg 250 km/h",
     "sourceIds": [
      "hb_signal_2005"
     ]
    }
   ],
   "designSpeedSourceIds": [
    "w-hb"
   ],
   "operatingSpeedSourceIds": [
    "w-hb"
   ],
   "conflicts": [
    {
     "fields": [
      "journeyEffect.0.after"
     ],
     "text": "w-hb: 1:30; b33_de_sfs_hannover_berlin: 1:47",
     "sourceIds": [
      "w-hb",
      "b33_de_sfs_hannover_berlin"
     ]
    }
   ]
  },
  {
   "id": "cologne_rhine_main_hsl",
   "name": "Cologne–Rhine/Main high-speed line",
   "localName": "Schnellfahrstrecke Köln–Rhein/Main",
   "countries": [
    "DE"
   ],
   "corridors": [
    "cologne-frankfurt"
   ],
   "section": {
    "from": "Cologne",
    "to": "Frankfurt",
    "fromLatLon": [
     50.94,
     6.96
    ],
    "toLatLon": [
     50.11,
     8.66
    ],
    "km": 180,
    "kmSourceIds": [
     "w-cf"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": 300,
   "operatingSpeedKmh": 300,
   "milestones": [
    {
     "kind": "construction_start",
     "date": "1995-12-13",
     "sourceIds": [
      "w-cf"
     ]
    },
    {
     "kind": "partial_opening",
     "date": "1999-05-30",
     "sourceIds": [
      "w-cf"
     ]
    },
    {
     "kind": "opened",
     "date": "2002-07-25",
     "sourceIds": [
      "w-cf"
     ]
    },
    {
     "kind": "full_opening",
     "date": "2002-12",
     "sourceIds": [
      "w-cf"
     ]
    }
   ],
   "summary": "180 km line for 300 km/h, up to 4% gradient; airport station opened 1999, line inaugurated July 2002 with regular ICE 3 service from August 2002.",
   "sources": [
    {
     "id": "w-cf",
     "title": "Cologne–Frankfurt high-speed railway",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Cologne%E2%80%93Frankfurt_high-speed_railway",
     "accessed": "2026-12-08"
    },
    {
     "id": "db_mischbetrieb",
     "title": "Mischbetrieb",
     "publisher": "Deutsche Bahn",
     "url": "https://www.deutschebahn.com/de/Mischbetrieb-7032850",
     "accessed": "2026-12-09"
    },
    {
     "id": "b33_de_sfs_koeln_rheinmain",
     "title": "Schnellfahrstrecke Köln–Rhein/Main",
     "publisher": "Wikipedia (de)",
     "url": "https://de.wikipedia.org/wiki/Schnellfahrstrecke_K%C3%B6ln%E2%80%93Rhein/Main",
     "accessed": "2026-12-09"
    },
    {
     "id": "b33_de_linke_rheinstrecke",
     "title": "Linke Rheinstrecke",
     "publisher": "Wikipedia (de)",
     "url": "https://de.wikipedia.org/wiki/Linke_Rheinstrecke",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "New passenger-only 180 km line Cologne–Frankfurt for 300 km/h, bypassing the winding Rhine valley route.",
    "sourceIds": [
     "db_mischbetrieb",
     "w-cf"
    ]
   },
   "after": {
    "lineSpeedKmh": {
     "value": 300,
     "sourceIds": [
      "db_mischbetrieb",
      "w-cf"
     ],
     "note": "Germany's first line designed for 300 km/h",
     "sourceIdsBy": {
      "value": [
       "db_mischbetrieb",
       "w-cf"
      ],
      "note": [
       "db_mischbetrieb"
      ]
     }
    },
    "signalling": {
     "value": "LZB",
     "sourceIds": [
      "w-cf"
     ],
     "note": "ETCS Level 2 planned from 2028"
    },
    "tracks": {
     "value": 2,
     "sourceIds": [
      "b33_de_sfs_koeln_rheinmain"
     ]
    },
    "electrification": {
     "value": "15 kV 16.7 Hz AC",
     "sourceIds": [
      "b33_de_sfs_koeln_rheinmain"
     ]
    }
   },
   "engFacts": [
    {
     "text": "Gradients up to 4%, possible because only high-speed trains are allowed on the line.",
     "sourceIds": [
      "db_mischbetrieb"
     ]
    },
    {
     "text": "Germany's first line designed for 300 km/h, opened 2002.",
     "sourceIds": [
      "db_mischbetrieb"
     ]
    }
   ],
   "designSpeedSourceIds": [
    "db_mischbetrieb"
   ],
   "operatingSpeedSourceIds": [
    "w-cf"
   ],
   "journeyEffect": [
    {
     "pair": "Cologne–Frankfurt",
     "before": "2:15",
     "after": "1:16",
     "sourceIds": [
      "b33_de_sfs_koeln_rheinmain"
     ],
     "sourceIdsBy": {
      "before": [
       "b33_de_sfs_koeln_rheinmain"
      ],
      "after": [
       "b33_de_sfs_koeln_rheinmain"
      ]
     }
    }
   ],
   "before": {
    "lineSpeedKmh": {
     "value": 160,
     "note": "old route mainly via the left Rhine line Cologne–Mainz",
     "sourceIds": [
      "b33_de_linke_rheinstrecke"
     ]
    },
    "tracks": {
     "value": 2,
     "note": "old route mainly via the left Rhine line Cologne–Mainz",
     "sourceIds": [
      "b33_de_linke_rheinstrecke"
     ]
    },
    "electrification": {
     "value": "15 kV 16.7 Hz AC",
     "note": "old route mainly via the left Rhine line Cologne–Mainz",
     "sourceIds": [
      "b33_de_linke_rheinstrecke"
     ]
    }
   }
  },
  {
   "id": "oresund_bridge",
   "name": "Øresund Bridge (rail and road link)",
   "countries": [
    "DK",
    "SE"
   ],
   "corridors": [
    "copenhagen-stockholm",
    "copenhagen-gothenburg"
   ],
   "section": {
    "from": "Copenhagen Airport (Kastrup)",
    "to": "Lernacken / Malmö Hyllie",
    "fromLatLon": [
     55.63,
     12.65
    ],
    "toLatLon": [
     55.56,
     12.95
    ],
    "km": 16,
    "kmSourceIds": [
     "or_facts"
    ]
   },
   "type": "bridge",
   "designSpeedKmh": null,
   "operatingSpeedKmh": null,
   "milestones": [
    {
     "kind": "construction_start",
     "date": "1995",
     "sourceIds": [
      "hist",
      "wl",
      "or_facts"
     ]
    },
    {
     "kind": "opened",
     "date": "2000-07-01",
     "sourceIds": [
      "hist",
      "or_facts"
     ]
    }
   ],
   "summary": "Combined rail and road bridge and tunnel between Denmark and Sweden; opened 1 July 2000; rail trip Copenhagen–Malmö about 35–40 minutes.",
   "sources": [
    {
     "id": "hist",
     "title": "Øresundsbron historical milestones",
     "publisher": "Øresundsbron",
     "url": "https://www.oresundsbron.com/about-oresundsbron/about-us/history/historical-milestones",
     "accessed": "2026-12-08"
    },
    {
     "id": "wl",
     "title": "Øresund Line",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/%C3%98resund_Line",
     "accessed": "2026-12-08"
    },
    {
     "id": "wwb",
     "title": "Øresund Bridge",
     "publisher": "Wikipedia",
     "url": "https://www.wikiwand.com/en/%C3%98resund_Bridge",
     "accessed": "2026-12-08"
    },
    {
     "id": "or_facts",
     "title": "Facts about Øresundsbron",
     "publisher": "Øresundsbron",
     "url": "https://www.oresundsbron.com/en/about-oresundsbron/about-us/facts-about-oresundsbron",
     "accessed": "2026-12-09"
    },
    {
     "id": "or_rail",
     "title": "The Railway",
     "publisher": "Øresundsbron",
     "url": "https://www.oresundsbron.com/en/about-oresundsbron/about-us/facts-about-oresundsbron/the-railway",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "A 15.9 km fixed bridge, island and tunnel link with a double-track railway between Copenhagen Airport and Lernacken (Malmö)",
    "sourceIds": [
     "or_facts",
     "or_rail"
    ]
   },
   "after": {
    "tracks": {
     "value": 2,
     "sourceIds": [
      "or_rail"
     ]
    },
    "lineSpeedKmh": {
     "value": 200,
     "sourceIds": [
      "or_rail"
     ],
     "note": "coast-to-coast track built for up to 200 km/h"
    },
    "signalling": {
     "value": "two systems, Swedish and Danish, switching on Peberholm",
     "sourceIds": [
      "or_rail"
     ]
    }
   },
   "engFacts": [
    {
     "text": "7,845 m bridge, 4,055 m artificial island Peberholm and 4,050 m immersed tunnel; cost DKK 30.1bn (2000 prices)",
     "sourceIds": [
      "or_facts"
     ]
    },
    {
     "text": "The immersed tunnel is built from 20 elements; the first was towed to Drogden on 8 August 1997",
     "sourceIds": [
      "hist"
     ]
    },
    {
     "text": "Trains switch between Swedish and Danish railway systems on Peberholm at full speed",
     "sourceIds": [
      "or_rail"
     ]
    }
   ]
  },
  {
   "id": "lgv_mediterranee",
   "name": "LGV Méditerranée",
   "localName": "LGV Méditerranée",
   "countries": [
    "FR"
   ],
   "corridors": [
    "lyon-marseille"
   ],
   "section": {
    "from": "Valence area",
    "to": "Marseille (Marseille-Saint-Charles)",
    "fromLatLon": [
     44.99,
     4.98
    ],
    "toLatLon": [
     43.3,
     5.38
    ],
    "km": 250,
    "kmSourceIds": [
     "w",
     "elysee01"
    ]
   },
   "type": "new_hsl",
   "operatingSpeedKmh": 320,
   "milestones": [
    {
     "kind": "opened",
     "date": "2001-06-10",
     "sourceIds": [
      "ina"
     ]
    }
   ],
   "plannedOpenings": [
    {
     "announced": "1999-08",
     "target": "2001-06",
     "sourceIds": [
      "an"
     ]
    }
   ],
   "slipYears": 0,
   "summary": "Valence–Marseille high-speed line, inaugurated 7 June 2001 and in commercial service from 10 June 2001; main line about 250 km, 320 km/h.",
   "sources": [
    {
     "id": "w",
     "title": "LGV Méditerranée",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/LGV_M%C3%A9diterran%C3%A9e",
     "accessed": "2026-12-08"
    },
    {
     "id": "ina",
     "title": "La mise en service du TGV Méditerranée (search listing; commercial date 10 June 2001)",
     "publisher": "INA / provence7 summary",
     "url": "https://www.provence7.com/a-a-z-des-articles/histoire-des-tgv-sud-est-mediterranee-provence/",
     "accessed": "2026-12-08"
    },
    {
     "id": "an",
     "title": "Réponse ministérielle QE 28787 (DUP May 1994; commissioning planned June 2001)",
     "publisher": "Assemblée nationale",
     "url": "https://questions.assemblee-nationale.fr/dyn/11/questions/QANR5L11QE28787.pdf",
     "accessed": "2026-12-08"
    },
    {
     "id": "elysee01",
     "title": "Discours de M. Jacques Chirac sur le TGV, Avignon, 7 juin 2001",
     "publisher": "Élysée",
     "url": "https://www.elysee.fr/jacques-chirac/2001/06/07/discours-de-m-jacques-chirac-president-de-la-republique-sur-le-tgv-son-role-dans-lamenagement-du-territoire-dans-la-construction-europeenne-et-dans-la-protection-de-lenvironnement-la-modernisation-du-reseau-ferre-francais-et-la-necessite-damelio",
     "accessed": "2026-12-09"
    },
    {
     "id": "b33_fr_lgv_mediterranee",
     "title": "LGV Méditerranée",
     "publisher": "Wikipedia (fr)",
     "url": "https://fr.wikipedia.org/wiki/LGV_M%C3%A9diterran%C3%A9e",
     "accessed": "2026-12-09"
    },
    {
     "id": "b33_wp_paris_marseille",
     "title": "Paris–Marseille railway",
     "publisher": "Wikipedia (en)",
     "url": "https://en.wikipedia.org/wiki/Paris%E2%80%93Marseille_railway",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "About 250 km of new high-speed line from Valence to Marseille and Nîmes, extending the TGV Sud-Est toward the Mediterranean",
    "sourceIds": [
     "an",
     "w"
    ],
    "sourceIdsBy": {
     "text": [
      "an",
      "w"
     ]
    }
   },
   "engFacts": [
    {
     "text": "About 500 bridges and other structures along the new line",
     "sourceIds": [
      "elysee01"
     ]
    },
    {
     "text": "Declared of public utility June 1994; civil works from 1995; last Rhône crossing at Caderousse due to finish summer 1999",
     "sourceIds": [
      "an"
     ]
    }
   ],
   "operatingSpeedSourceIds": [
    "w"
   ],
   "conflicts": [
    {
     "fields": [
      "section.km"
     ],
     "text": "w infobox: 216 + 28 = 244 km (derived sum); w text and elysee01 (2001): 250 km",
     "sourceIds": [
      "w",
      "elysee01"
     ]
    }
   ],
   "journeyEffect": [
    {
     "pair": "Paris–Marseille",
     "after": "3:00",
     "sourceIds": [
      "b33_fr_lgv_mediterranee"
     ],
     "sourceIdsBy": {
      "after": [
       "b33_fr_lgv_mediterranee"
      ]
     }
    }
   ],
   "before": {
    "electrification": {
     "value": "1.5 kV DC",
     "note": "infobox of the classic Paris–Marseille line",
     "sourceIds": [
      "b33_wp_paris_marseille"
     ]
    }
   },
   "after": {
    "electrification": {
     "value": "25 kV 50 Hz AC",
     "note": "infobox",
     "sourceIds": [
      "w"
     ]
    }
   }
  },
  {
   "id": "belgium_hsl2",
   "name": "Belgian HSL 2 (Leuven–Ans)",
   "countries": [
    "BE"
   ],
   "corridors": [
    "brussels-cologne"
   ],
   "section": {
    "from": "Leuven",
    "to": "Ans",
    "fromLatLon": [
     50.88,
     4.72
    ],
    "toLatLon": [
     50.66,
     5.51
    ],
    "km": 66,
    "kmSourceIds": [
     "be_wp_hsl2"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": 300,
   "operatingSpeedKmh": 300,
   "milestones": [
    {
     "kind": "opened",
     "date": "2002-12",
     "sourceIds": [
      "wp-hsr-be"
     ]
    }
   ],
   "summary": "Leuven–Liège high-speed line, opened in 2002.",
   "sources": [
    {
     "id": "wp-hsr-be",
     "title": "High-speed rail in Belgium",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/High-speed_rail_in_Belgium",
     "accessed": "2026-12-08"
    },
    {
     "id": "be_ertms_infrabel",
     "title": "INFRABEL, Belgium (member profile)",
     "publisher": "ERTMS Users Group",
     "url": "https://ertms.be/members/infrabel-belgium",
     "accessed": "2026-12-09"
    },
    {
     "id": "be_wp_hsl2",
     "title": "HSL 2",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/HSL_2",
     "accessed": "2026-12-09"
    },
    {
     "id": "b33_nl_spoorlijn36",
     "title": "Spoorlijn 36",
     "publisher": "Wikipedia (nl)",
     "url": "https://nl.wikipedia.org/wiki/Spoorlijn_36",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "New Leuven–Ans high-speed line alongside the E40, used by Eurostar (ex-Thalys), ICE and fast InterCity trains towards Liège and Germany",
    "sourceIds": [
     "be_wp_hsl2"
    ]
   },
   "after": {
    "lineSpeedKmh": {
     "value": 300,
     "sourceIds": [
      "be_ertms_infrabel"
     ]
    },
    "signalling": {
     "value": "ETCS Level 1 (since end 2017)",
     "sourceIds": [
      "be_ertms_infrabel"
     ],
     "note": "migrated to ETCS L1 at end of 2017; TBL2 earlier"
    },
    "electrification": {
     "value": "25 kV 50 Hz AC",
     "sourceIds": [
      "be_wp_hsl2"
     ]
    },
    "tracks": {
     "value": 2,
     "sourceIds": [
      "be_wp_hsl2"
     ]
    }
   },
   "engFacts": [
    {
     "text": "Infrabel lists line L2 Leuven–Ans as 64 km, opened 2002, migrated to ETCS Level 1 (Baseline 2.3.0d) at 300 km/h in 2017",
     "sourceIds": [
      "be_ertms_infrabel"
     ]
    },
    {
     "text": "Feeder Brussels–Leuven line 36/36N: 28 km of four tracks, ETCS L1 for 200 km/h since March 2012",
     "sourceIds": [
      "be_ertms_infrabel"
     ]
    }
   ],
   "designSpeedSourceIds": [
    "be_wp_hsl2"
   ],
   "operatingSpeedSourceIds": [
    "be_wp_hsl2"
   ],
   "nameSourceIds": [
    "be_ertms_infrabel"
   ],
   "before": {
    "lineSpeedKmh": {
     "value": 140,
     "note": "old route on the classic Leuven–Ans line",
     "sourceIds": [
      "b33_nl_spoorlijn36"
     ]
    },
    "tracks": {
     "value": 2,
     "note": "old route on the classic Leuven–Ans line",
     "sourceIds": [
      "b33_nl_spoorlijn36"
     ]
    },
    "electrification": {
     "value": "3 kV",
     "note": "old route on the classic Leuven–Ans line",
     "sourceIds": [
      "b33_nl_spoorlijn36"
     ]
    }
   }
  },
  {
   "id": "hs1_section_1",
   "name": "High Speed 1, section 1 (Channel Tunnel to Fawkham Junction)",
   "countries": [
    "GB"
   ],
   "corridors": [
    "london-paris",
    "london-brussels"
   ],
   "section": {
    "from": "Channel Tunnel portal",
    "to": "Fawkham Junction",
    "fromLatLon": [
     51.09,
     1.15
    ],
    "toLatLon": [
     51.4,
     0.3
    ],
    "km": 74,
    "kmSourceIds": [
     "wp-hs1"
    ]
   },
   "type": "new_hsl",
   "operatingSpeedKmh": 300,
   "milestones": [
    {
     "kind": "opened",
     "date": "2003-09-28",
     "sourceIds": [
      "wp-hs1"
     ]
    }
   ],
   "journeyEffect": [
    {
     "pair": "London–Paris",
     "after": "2:35",
     "sourceIds": [
      "wp-hs1"
     ]
    }
   ],
   "summary": "First 74 km of the Channel Tunnel Rail Link opened September 2003; cut London–Paris by about 21 minutes to 2h35.",
   "sources": [
    {
     "id": "wp-hs1",
     "title": "High Speed 1",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/High_Speed_1",
     "accessed": "2026-12-08"
    },
    {
     "id": "ice-hs1",
     "title": "High Speed 1 and St Pancras station",
     "publisher": "Institution of Civil Engineers",
     "url": "https://www.ice.org.uk/what-is-civil-engineering/what-do-civil-engineers-do/high-speed-one-and-st-pancras-station",
     "accessed": "2026-12-08"
    },
    {
     "id": "hs1_nr_2003",
     "title": "Network Rail takes control of CTRL phase 1 high speed rail link (29 Sep 2003)",
     "publisher": "Network Rail",
     "url": "https://www.networkrailmediacentre.co.uk/news/network-rail-takes-control-of-ctrl-phase-1-high-speed-rail-link",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "74 km new 300 km/h line from the Channel Tunnel to Fawkham Junction; Eurostar left slower existing Kent lines",
    "sourceIds": [
     "hs1_nr_2003",
     "wp-hs1"
    ]
   },
   "after": {
    "lineSpeedKmh": {
     "value": 300,
     "sourceIds": [
      "hs1_nr_2003"
     ]
    }
   },
   "engFacts": [
    {
     "text": "Cost £1.9bn for 46 miles (74 km); Britain's first major new railway in over a century",
     "sourceIds": [
      "hs1_nr_2003"
     ]
    },
    {
     "text": "Includes a tunnel under the North Downs and a viaduct over the River Medway",
     "sourceIds": [
      "hs1_nr_2003"
     ]
    }
   ],
   "before": {
    "lineSpeedKmh": {
     "value": 160,
     "sourceIds": [
      "wp-hs1"
     ],
     "note": "Eurostar max speed on existing tracks from London Waterloo to the Channel",
     "stretch": "existing tracks from London Waterloo to the Channel"
    }
   },
   "operatingSpeedSourceIds": [
    "hs1_nr_2003"
   ],
   "nameSourceIds": [
    "wp-hs1"
   ]
  },
  {
   "id": "madrid_barcelona_hsl",
   "name": "Madrid–Zaragoza–Barcelona high-speed line",
   "countries": [
    "ES"
   ],
   "corridors": [
    "madrid-barcelona"
   ],
   "section": {
    "from": "Madrid Atocha",
    "to": "Barcelona Sants",
    "fromLatLon": [
     40.41,
     -3.69
    ],
    "toLatLon": [
     41.38,
     2.14
    ],
    "km": 621,
    "kmSourceIds": [
     "wp-mad-bcn"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": 350,
   "operatingSpeedKmh": 300,
   "milestones": [
    {
     "kind": "partial_opening",
     "date": "2003-10-11",
     "sourceIds": [
      "wp-mad-bcn"
     ]
    },
    {
     "kind": "partial_opening",
     "date": "2006-12",
     "sourceIds": [
      "wp-mad-bcn"
     ]
    },
    {
     "kind": "full_opening",
     "date": "2008-02-20",
     "sourceIds": [
      "wp-mad-bcn",
      "wp-hsr-es"
     ]
    }
   ],
   "plannedOpenings": [
    {
     "announced": "2003",
     "target": "2004",
     "sourceIds": [
      "wp-mad-bcn",
      "v_eswiki"
     ],
     "sourceIdsBy": {
      "target": [
       "wp-mad-bcn",
       "v_eswiki"
      ],
      "announced": [
       "v_eswiki"
      ]
     }
    },
    {
     "announced": "2007",
     "target": "2007-12",
     "sourceIds": [
      "v_eswiki"
     ]
    }
   ],
   "slipYears": 4,
   "summary": "Opened in stages 2003-2008; arrival in Barcelona was targeted for 2004, then 2005, then Dec 2007, and service began 20 Feb 2008.",
   "sources": [
    {
     "id": "wp-mad-bcn",
     "title": "Madrid–Barcelona high-speed rail line",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Madrid%E2%80%93Barcelona_high-speed_rail_line",
     "accessed": "2026-12-08"
    },
    {
     "id": "wp-hsr-es",
     "title": "High-speed rail in Spain",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/High-speed_rail_in_Spain",
     "accessed": "2026-12-08"
    },
    {
     "id": "ara-15",
     "title": "15 anys de l'AVE Barcelona-Madrid",
     "publisher": "Ara",
     "url": "https://es.ara.cat/sociedad/movilidad/15-anos-ave-barcelona-madrid-cronica-llegada-esperada_130_4631335.html",
     "accessed": "2026-12-08"
    },
    {
     "id": "mb_wp_lleida",
     "title": "Lleida Pirineus railway station (coordinates)",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Lleida_Pirineus_railway_station",
     "accessed": "2026-12-09"
    },
    {
     "id": "mb_wp_camp",
     "title": "Camp de Tarragona railway station (coordinates)",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Camp_de_Tarragona_railway_station",
     "accessed": "2026-12-09"
    },
    {
     "id": "v_eswiki",
     "title": "Línea de alta velocidad Madrid-Zaragoza-Barcelona-Frontera francesa",
     "publisher": "Wikipedia (es)",
     "url": "https://es.wikipedia.org/wiki/L%C3%ADnea_de_alta_velocidad_Madrid-Zaragoza-Barcelona-Frontera_francesa",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "New 621 km high-speed line Madrid–Zaragoza–Barcelona, opened in stages 2003–2008; Madrid–Barcelona now about 2 h 30",
    "sourceIds": [
     "wp-mad-bcn",
     "wp-hsr-es"
    ]
   },
   "after": {
    "lineSpeedKmh": {
     "value": 300,
     "sourceIds": [
      "wp-mad-bcn"
     ],
     "note": "maximum since 7 May 2007; 200 km/h at opening in 2003"
    }
   },
   "sections": [
    {
     "from": "Madrid Atocha",
     "to": "Lleida",
     "fromLatLon": [
      40.41,
      -3.69
     ],
     "toLatLon": [
      41.62,
      0.63
     ],
     "km": 442,
     "opened": "2003-10-11",
     "sourceIds": [
      "wp-mad-bcn",
      "mb_wp_lleida",
      "v_eswiki"
     ],
     "sourceIdsBy": {
      "km": [
       "wp-mad-bcn",
       "mb_wp_lleida",
       "v_eswiki"
      ],
      "opened": [
       "wp-mad-bcn",
       "v_eswiki"
      ]
     }
    },
    {
     "from": "Lleida",
     "to": "Camp de Tarragona",
     "fromLatLon": [
      41.62,
      0.63
     ],
     "toLatLon": [
      41.19,
      1.27
     ],
     "opened": "2006-12-19",
     "sourceIds": [
      "wp-mad-bcn",
      "mb_wp_camp",
      "v_eswiki"
     ]
    },
    {
     "from": "Camp de Tarragona",
     "to": "Barcelona Sants",
     "fromLatLon": [
      41.19,
      1.27
     ],
     "toLatLon": [
      41.38,
      2.14
     ],
     "opened": "2008-02-20",
     "sourceIds": [
      "wp-mad-bcn"
     ]
    }
   ],
   "designSpeedSourceIds": [
    "wp-mad-bcn"
   ],
   "operatingSpeedSourceIds": [
    "wp-mad-bcn"
   ],
   "conflicts": [
    {
     "fields": [
      "sections.0.opened"
     ],
     "text": "wp-mad-bcn: commercial service began 11 Oct 2003; v_eswiki: Madrid–Lérida inaugurated 10 Oct 2003",
     "sourceIds": [
      "wp-mad-bcn",
      "v_eswiki"
     ]
    },
    {
     "fields": [
      "sections.1.opened"
     ],
     "text": "wp-mad-bcn: AVE to Camp de Tarragona 18 Dec 2006; mb_wp_camp and v_eswiki: opened 19 Dec 2006",
     "sourceIds": [
      "wp-mad-bcn",
      "mb_wp_camp",
      "v_eswiki"
     ]
    }
   ],
   "journeyEffect": [
    {
     "pair": "Madrid–Barcelona",
     "after": "2:38",
     "sourceIds": [
      "ara-15"
     ],
     "sourceIdsBy": {
      "after": [
       "ara-15"
      ]
     }
    }
   ]
  },
  {
   "id": "hamburg_berlin_230_upgrade",
   "name": "Hamburg–Berlin 230 km/h upgrade",
   "countries": [
    "DE"
   ],
   "corridors": [
    "hamburg-berlin"
   ],
   "section": {
    "from": "Hamburg",
    "to": "Berlin",
    "fromLatLon": [
     53.55,
     10.01
    ],
    "toLatLon": [
     52.52,
     13.37
    ],
    "km": 263,
    "kmSourceIds": [
     "w-bh"
    ]
   },
   "type": "upgrade",
   "designSpeedKmh": 230,
   "operatingSpeedKmh": 230,
   "milestones": [
    {
     "kind": "construction_start",
     "date": "2002",
     "sourceIds": [
      "w-bh"
     ]
    },
    {
     "kind": "full_opening",
     "date": "2004-12-12",
     "sourceIds": [
      "w-bh"
     ]
    }
   ],
   "journeyEffect": [
    {
     "pair": "Hamburg–Berlin",
     "before": "2:20",
     "after": "1:30",
     "sourceIds": [
      "w-bh"
     ]
    }
   ],
   "summary": "Existing line upgraded from 160 to 230 km/h on 263 km after Transrapid was cancelled; about EUR 650m; completed for the 12 Dec 2004 timetable.",
   "sources": [
    {
     "id": "w-bh",
     "title": "Berlin–Hamburg line",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Berlin-Hamburg_line",
     "accessed": "2026-12-08"
    },
    {
     "id": "hb230_signal_2005",
     "title": "BestZeit und HöchstPreis: Ausbaustrecke Berlin–Hamburg für Hochgeschwindigkeit in Betrieb genommen (SIGNAL 01/2005)",
     "publisher": "IGEB / signalarchiv.de",
     "url": "https://signalarchiv.de/pdf/10002669.pdf",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "high",
   "whatChanged": {
    "text": "Existing line via Wittenberge rebuilt from 160 to 230 km/h with LZB, the first German upgraded line at 230 km/h",
    "sourceIds": [
     "hb230_signal_2005"
    ]
   },
   "before": {
    "lineSpeedKmh": {
     "value": 160,
     "sourceIds": [
      "hb230_signal_2005"
     ],
     "note": "after the 1990s VDE 2 upgrade"
    },
    "route": {
     "value": "existing line via Wittenberge",
     "sourceIds": [
      "hb230_signal_2005"
     ]
    },
    "electrification": {
     "value": "electrified",
     "note": "system not stated for the earlier state",
     "sourceIds": [
      "w-bh"
     ]
    }
   },
   "after": {
    "lineSpeedKmh": {
     "value": 230,
     "sourceIds": [
      "hb230_signal_2005"
     ]
    },
    "route": {
     "value": "same line via Wittenberge",
     "sourceIds": [
      "hb230_signal_2005"
     ]
    },
    "signalling": {
     "value": "LZB (type CE 72 II)",
     "sourceIds": [
      "hb230_signal_2005"
     ],
     "note": "560 km of cable loop laid"
    },
    "electrification": {
     "value": "15 kV 16.7 Hz AC",
     "sourceIds": [
      "w-bh"
     ]
    }
   },
   "engFacts": [
    {
     "text": "56 level crossings removed for speeds above 160 km/h; 517 km of catenary rebuilt or renewed (type Re 200 mod)",
     "sourceIds": [
      "hb230_signal_2005"
     ]
    },
    {
     "text": "Work on 263 of 287 route-km; Nauen-Wittenberge fully closed 14 Jul-27 Sep 2003; 11 km of boggy ground stabilised",
     "sourceIds": [
      "hb230_signal_2005"
     ]
    },
    {
     "text": "About EUR 650m for the 230 km/h stage, decided Feb 2000 when Transrapid was dropped; EUR 2.46bn since 1991 overall",
     "sourceIds": [
      "hb230_signal_2005"
     ]
    }
   ],
   "designSpeedSourceIds": [
    "hb230_signal_2005"
   ],
   "operatingSpeedSourceIds": [
    "w-bh"
   ],
   "nameSourceIds": [
    "w-bh"
   ]
  },
  {
   "id": "mattstetten_rothrist_nbs",
   "name": "Mattstetten-Rothrist new line (Rail 2000)",
   "localName": "Neubaustrecke Mattstetten-Rothrist",
   "countries": [
    "CH"
   ],
   "corridors": [
    "zurich-bern",
    "basel-bern"
   ],
   "section": {
    "from": "Mattstetten",
    "to": "Rothrist",
    "fromLatLon": [
     47.01,
     7.52
    ],
    "toLatLon": [
     47.31,
     7.89
    ],
    "km": 45,
    "kmSourceIds": [
     "admin04"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": 200,
   "operatingSpeedKmh": 200,
   "milestones": [
    {
     "kind": "opened",
     "date": "2004-12-12",
     "sourceIds": [
      "wikiolten"
     ]
    }
   ],
   "summary": "About 45 km new line between Bern and Olten area, Switzerland's first 200 km/h line; opened with the 12 Dec 2004 timetable (Rail 2000 first stage).",
   "sources": [
    {
     "id": "wikiolten",
     "title": "Olten-Bern railway line",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Olten%E2%80%93Bern_railway_line",
     "accessed": "2026-12-08"
    },
    {
     "id": "admin04",
     "title": "SBB media conference speech on the start of operations, 12 Oct 2004",
     "publisher": "SBB (Swiss Federal Administration news service)",
     "url": "https://www.newsd.admin.ch/newsd/message/attachments/666.pdf",
     "accessed": "2026-12-08"
    },
    {
     "id": "wiki",
     "title": "Mattstetten-Rothrist new line",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Mattstetten%E2%80%93Rothrist_new_line",
     "accessed": "2026-12-08"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "New 45 km double-track line Mattstetten–Rothrist, the CHF 1.68bn backbone of Rail 2000, bypassing the old Bern–Olten line.",
    "sourceIds": [
     "admin04"
    ]
   },
   "after": {
    "signalling": {
     "value": "ETCS Level 2",
     "sourceIds": [
      "wiki"
     ],
     "note": "in use from 18 Mar 2007; 200 km/h from Dec 2007"
    },
    "lineSpeedKmh": {
     "value": 200,
     "sourceIds": [
      "wiki"
     ],
     "note": "max speed; 160 km/h at the ETCS L2 start in March 2007, 200 km/h from Dec 2007"
    }
   },
   "engFacts": [
    {
     "text": "At CHF 1.68bn the 45 km new line was by far the largest single Rail 2000 construction project.",
     "sourceIds": [
      "admin04"
     ]
    },
    {
     "text": "Operation at 2-minute train headways was tested before the December 2004 opening.",
     "sourceIds": [
      "admin04"
     ]
    },
    {
     "text": "Maintenance was concentrated into 42 night closures a year, falling to 16 from 2007.",
     "sourceIds": [
      "admin04"
     ]
    }
   ],
   "designSpeedSourceIds": [
    "wiki"
   ],
   "operatingSpeedSourceIds": [
    "wiki"
   ],
   "nameSourceIds": [
    "wiki"
   ]
  },
  {
   "id": "rome_naples_av",
   "name": "Rome–Naples high-speed line",
   "localName": "Linea AV/AC Roma–Napoli",
   "countries": [
    "IT"
   ],
   "corridors": [
    "rome-naples"
   ],
   "section": {
    "from": "Rome",
    "to": "Naples",
    "fromLatLon": [
     41.9,
     12.5
    ],
    "toLatLon": [
     40.85,
     14.27
    ],
    "km": 204.6,
    "kmSourceIds": [
     "wp"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": 300,
   "operatingSpeedKmh": 300,
   "milestones": [
    {
     "kind": "construction_start",
     "date": "1995-05",
     "sourceIds": [
      "wp"
     ]
    },
    {
     "kind": "partial_opening",
     "date": "2005-12-19",
     "sourceIds": [
      "wp"
     ]
    },
    {
     "kind": "full_opening",
     "date": "2009-12-13",
     "sourceIds": [
      "wp"
     ]
    }
   ],
   "summary": "25 kV AC line with ETCS Level 2, first section Rome–Gricignano 2005, Gricignano–Naples completed Dec 2009; about 70 min Rome–Naples.",
   "sources": [
    {
     "id": "wp",
     "title": "Wikipedia article",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Rome%E2%80%93Naples_high-speed_railway",
     "accessed": "2026-12-08"
    },
    {
     "id": "v_wiki2",
     "title": "High-speed rail in Italy",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/High-speed_rail_in_Italy",
     "accessed": "2026-12-09"
    },
    {
     "id": "b33_it_roma_napoli_av",
     "title": "Ferrovia Roma-Napoli (alta velocità)",
     "publisher": "Wikipedia (it)",
     "url": "https://it.wikipedia.org/wiki/Ferrovia_Roma-Napoli_(alta_velocit%C3%A0)",
     "accessed": "2026-12-09"
    },
    {
     "id": "b33_wp_rome_formia_naples",
     "title": "Rome–Formia–Naples railway",
     "publisher": "Wikipedia (en)",
     "url": "https://en.wikipedia.org/wiki/Rome%E2%80%93Formia%E2%80%93Naples_railway",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "A 204.6 km 300 km/h line from Rome to Gricignano, with a link into Napoli Centrale, cutting the trip to about 70 min",
    "sourceIds": [
     "wp"
    ]
   },
   "after": {
    "signalling": {
     "value": "ETCS Level 2",
     "sourceIds": [
      "wp"
     ],
     "note": "first in the world in normal operation"
    },
    "electrification": {
     "value": "25 kV 50 Hz AC",
     "sourceIds": [
      "wp"
     ]
    }
   },
   "designSpeedSourceIds": [
    "wp"
   ],
   "operatingSpeedSourceIds": [
    "wp"
   ],
   "journeyEffect": [
    {
     "pair": "Rome–Naples",
     "after": "1:10",
     "sourceIds": [
      "b33_it_roma_napoli_av"
     ],
     "sourceIdsBy": {
      "after": [
       "b33_it_roma_napoli_av"
      ]
     }
    }
   ],
   "before": {
    "electrification": {
     "value": "3 kV DC",
     "note": "infobox of the old direttissima via Formia",
     "sourceIds": [
      "b33_wp_rome_formia_naples"
     ]
    }
   }
  },
  {
   "id": "turin_milan_av",
   "name": "Turin–Milan high-speed line",
   "localName": "Linea AV/AC Torino–Milano",
   "countries": [
    "IT"
   ],
   "corridors": [
    "turin-milan"
   ],
   "section": {
    "from": "Turin",
    "to": "Milan",
    "fromLatLon": [
     45.06,
     7.68
    ],
    "toLatLon": [
     45.49,
     9.2
    ],
    "km": 125,
    "kmSourceIds": [
     "wp"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": null,
   "operatingSpeedKmh": 300,
   "milestones": [
    {
     "kind": "partial_opening",
     "date": "2006-02-10",
     "sourceIds": [
      "wp"
     ]
    },
    {
     "kind": "full_opening",
     "date": "2009-12-05",
     "sourceIds": [
      "wp"
     ]
    }
   ],
   "plannedOpenings": [
    {
     "announced": "2005-09",
     "target": "2009",
     "sourceIds": [
      "vn05"
     ]
    }
   ],
   "slipYears": 0,
   "summary": "25 kV AC line: Turin–Novara (about 85 km) opened 10 Feb 2006 for the Winter Olympics; Novara–Milan opened 5 Dec 2009.",
   "sources": [
    {
     "id": "wp",
     "title": "Wikipedia article",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Turin%E2%80%93Milan_high-speed_railway",
     "accessed": "2026-12-08"
    },
    {
     "id": "vn05",
     "title": "Alta velocità, tutti i dati della ricerca (2005 forecast: Turin–Novara and Novara–Milan ready 2009)",
     "publisher": "VareseNews",
     "url": "https://www.varesenews.it/2005/09/alta-velocita-tutti-i-dati-della-ricerca/271405/",
     "accessed": "2026-12-08"
    },
    {
     "id": "rfi-tar26",
     "title": "Allegato 4: Approfondimenti e integrazioni sulle linee selezionate del perimetro (sistema tariffario 2025-2029)",
     "publisher": "RFI",
     "url": "https://www.rfi.it/content/dam/rfi/offerta/sistema-tariffario-2025-2029/meccanismi-premi-penalita/31-07-2026/Allegato%204_Approfondimenti%20e%20integrazioni%20sulle%20linee%20selezionate%20del%20perimetro.pdf",
     "accessed": "2026-12-09"
    },
    {
     "id": "v_wiki2",
     "title": "High-speed rail in Italy",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/High-speed_rail_in_Italy",
     "accessed": "2026-12-09"
    },
    {
     "id": "b33_ittm",
     "title": "Ferrovia Torino-Milano (alta velocità)",
     "publisher": "Wikipedia (it)",
     "url": "https://it.wikipedia.org/wiki/Ferrovia_Torino-Milano_(alta_velocit%C3%A0)",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "New high-speed line Turin–Milan alongside the motorway, opened Turin–Novara 2006 and Novara–Milan 2009",
    "sourceIds": [
     "wp"
    ]
   },
   "engFacts": [
    {
     "text": "Santhià viaduct, 3.8 km, is among the line's most important structures",
     "sourceIds": [
      "wp"
     ]
    },
    {
     "text": "RFI lists the Torino–Milano AV/AC section at 132 km with a weighted average line speed of 253 km/h",
     "sourceIds": [
      "rfi-tar26"
     ]
    }
   ],
   "operatingSpeedSourceIds": [
    "v_wiki2"
   ],
   "journeyEffect": [
    {
     "pair": "Turin–Milan",
     "before": "1:22",
     "after": "0:50",
     "sourceIds": [
      "vn05",
      "b33_ittm"
     ],
     "sourceIdsBy": {
      "before": [
       "vn05"
      ],
      "after": [
       "b33_ittm"
      ]
     }
    }
   ]
  },
  {
   "id": "nuremberg_ingolstadt_hsl",
   "name": "Nuremberg–Ingolstadt high-speed line",
   "localName": "Schnellfahrstrecke Nürnberg–Ingolstadt",
   "countries": [
    "DE"
   ],
   "corridors": [
    "munich-berlin"
   ],
   "section": {
    "from": "Nuremberg",
    "to": "Ingolstadt",
    "fromLatLon": [
     49.45,
     11.08
    ],
    "toLatLon": [
     48.76,
     11.43
    ],
    "km": 78,
    "kmSourceIds": [
     "w-ni"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": 300,
   "operatingSpeedKmh": 300,
   "milestones": [
    {
     "kind": "opened",
     "date": "2006-05-13",
     "sourceIds": [
      "w-ni"
     ]
    },
    {
     "kind": "partial_opening",
     "date": "2006-05-28",
     "sourceIds": [
      "w-ni"
     ]
    },
    {
     "kind": "full_opening",
     "date": "2006-12-10",
     "sourceIds": [
      "w-ni"
     ]
    }
   ],
   "plannedOpenings": [
    {
     "announced": "1992",
     "target": "1998",
     "sourceIds": [
      "w-ni"
     ]
    },
    {
     "announced": "1998",
     "target": "2003",
     "sourceIds": [
      "w-ni"
     ]
    }
   ],
   "slipYears": 8,
   "journeyEffect": [
    {
     "pair": "Nuremberg–Munich",
     "before": "1:40",
     "after": "1:02",
     "sourceIds": [
      "w-ni"
     ]
    }
   ],
   "summary": "About 78 km line for 300 km/h with nine tunnels (~27 km); inaugurated May 2006, full timetable use December 2006.",
   "sources": [
    {
     "id": "w-ni",
     "title": "Nuremberg–Ingolstadt high-speed railway",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Nuremberg%E2%80%93Ingolstadt_high-speed_railway",
     "accessed": "2026-12-08"
    },
    {
     "id": "ni_bt_15_5972",
     "title": "Bericht zum Ausbau der Schienenwege 2005 (Drucksache 15/5972), project 23",
     "publisher": "Deutscher Bundestag / Federal Government",
     "url": "https://dserver.bundestag.de/btd/15/059/1505972.pdf",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "New 300 km/h line Nuremberg–Ingolstadt beside the A9 plus upgraded Ingolstadt–Munich, cutting Nuremberg–Munich to about an hour",
    "sourceIds": [
     "ni_bt_15_5972"
    ]
   },
   "after": {
    "lineSpeedKmh": {
     "value": 300,
     "sourceIds": [
      "ni_bt_15_5972"
     ],
     "note": "design speed of the new Nuremberg–Ingolstadt section"
    }
   },
   "engFacts": [
    {
     "text": "Nine tunnels totalling 27.0 km and 120 railway bridges on the Nuremberg–Ingolstadt–Munich project",
     "sourceIds": [
      "ni_bt_15_5972"
     ]
    },
    {
     "text": "Plans were changed to ballastless slab track (Feste Fahrbahn) instead of ballast on the new section",
     "sourceIds": [
      "ni_bt_15_5972"
     ]
    },
    {
     "text": "Forecast total cost 3,346 million euros (2005); Danube crossing at Ingolstadt widened to three tracks",
     "sourceIds": [
      "ni_bt_15_5972"
     ]
    }
   ],
   "designSpeedSourceIds": [
    "ni_bt_15_5972"
   ],
   "operatingSpeedSourceIds": [
    "w-ni"
   ]
  },
  {
   "id": "berlin_hbf_north_south",
   "name": "Berlin Hauptbahnhof and North–South main line",
   "countries": [
    "DE"
   ],
   "corridors": [
    "hamburg-berlin",
    "hannover-berlin",
    "munich-berlin",
    "berlin-dresden",
    "frankfurt-berlin"
   ],
   "section": {
    "from": "Berlin Gesundbrunnen",
    "to": "Berlin Südkreuz",
    "fromLatLon": [
     52.55,
     13.39
    ],
    "toLatLon": [
     52.48,
     13.37
    ],
    "km": 9,
    "kmSourceIds": [
     "v_wiki_nsml"
    ]
   },
   "type": "station",
   "designSpeedKmh": null,
   "operatingSpeedKmh": null,
   "milestones": [
    {
     "kind": "construction_start",
     "date": "1995",
     "sourceIds": [
      "w-bhf"
     ]
    },
    {
     "kind": "opened",
     "date": "2006-05-28",
     "sourceIds": [
      "w-bhf"
     ]
    }
   ],
   "plannedOpenings": [
    {
     "announced": "1998",
     "target": "2003",
     "sourceIds": [
      "w-bhf"
     ]
    },
    {
     "announced": "1999",
     "target": "2004",
     "sourceIds": [
      "w-bhf"
     ]
    },
    {
     "announced": "2001",
     "target": "2006",
     "sourceIds": [
      "w-bhf"
     ]
    }
   ],
   "slipYears": 3,
   "summary": "Central station and Tiergarten tunnels (built 1995-2005) opened 28 May 2006; commissioning slipped from 2003 to 2006. Km is approximate.",
   "sources": [
    {
     "id": "w-bhf",
     "title": "Berlin Hauptbahnhof",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Berlin_Hauptbahnhof",
     "accessed": "2026-12-08"
    },
    {
     "id": "bhf_berlin_2006",
     "title": "Der neue Glaspalast an der Spree",
     "publisher": "Land Berlin (berlin.de)",
     "url": "https://www.berlin.de/aktuell/ausgaben/2006/dezember/ereignisse/artikel.223559.php",
     "accessed": "2026-12-09"
    },
    {
     "id": "v_dewiki",
     "title": "Berlin Hauptbahnhof",
     "publisher": "Wikipedia (de)",
     "url": "https://de.wikipedia.org/wiki/Berlin_Hauptbahnhof",
     "accessed": "2026-12-09"
    },
    {
     "id": "v_wiki_nsml",
     "title": "Berlin North–South mainline",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Berlin_North%E2%80%93South_mainline",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "New central station with an underground north–south line; long-distance trains left Zoo station for Hbf, Gesundbrunnen, Südkreuz",
    "sourceIds": [
     "bhf_berlin_2006"
    ]
   },
   "engFacts": [
    {
     "text": "Five levels linked by 54 escalators and 16 lifts; east–west line on the upper level, north–south underground",
     "sourceIds": [
      "v_dewiki"
     ]
    },
    {
     "text": "Glass roof shortened from 430 m to 321 m to meet the 2006 World Cup deadline",
     "sourceIds": [
      "v_dewiki"
     ]
    },
    {
     "text": "Station and adjoining section financed in 1997 at €700 million; DB put the final cost at €1.2 billion",
     "sourceIds": [
      "v_dewiki"
     ]
    }
   ]
  },
  {
   "id": "milan_treviglio_brescia_av",
   "name": "Milan–Treviglio and Treviglio–Brescia high-speed sections",
   "localName": "AV/AC Milano–Treviglio e Treviglio–Brescia",
   "countries": [
    "IT"
   ],
   "corridors": [
    "milan-verona"
   ],
   "section": {
    "from": "Milan",
    "to": "Brescia",
    "fromLatLon": [
     45.49,
     9.2
    ],
    "toLatLon": [
     45.53,
     10.21
    ]
   },
   "type": "new_hsl",
   "operatingSpeedKmh": 300,
   "milestones": [
    {
     "kind": "partial_opening",
     "date": "2007-06-10",
     "sourceIds": [
      "wp-mi-vr"
     ]
    },
    {
     "kind": "opened",
     "date": "2016-12-11",
     "sourceIds": [
      "fs-tvbs"
     ]
    }
   ],
   "summary": "About 30 km Milan–Treviglio in service since 10 June 2007; 39.6 km Treviglio–Brescia opened 11 Dec 2016, giving Milan–Brescia in 36 min.",
   "sources": [
    {
     "id": "wp-mi-vr",
     "title": "Milan–Verona high-speed railway",
     "publisher": "Wikipedia (en)",
     "url": "https://en.wikipedia.org/wiki/Milan%E2%80%93Verona_high-speed_railway",
     "accessed": "2026-12-09"
    },
    {
     "id": "fs-tvbs",
     "title": "Linea AV/AC Treviglio – Brescia, il viaggio prova",
     "publisher": "Ferrovie dello Stato Italiane",
     "url": "https://www.fsitaliane.it/content/fsitaliane/it/media/comunicati-stampa/2016/10/17/Linea-AV-AC-Treviglio--Brescia-il-viaggio-prova.html",
     "accessed": "2026-12-09"
    },
    {
     "id": "wp-hsr-it",
     "title": "High-speed rail in Italy",
     "publisher": "Wikipedia (en)",
     "url": "https://en.wikipedia.org/wiki/High-speed_rail_in_Italy",
     "accessed": "2026-12-09"
    },
    {
     "id": "b33_it_milano_venezia",
     "title": "Ferrovia Milano-Venezia",
     "publisher": "Wikipedia (it)",
     "url": "https://it.wikipedia.org/wiki/Ferrovia_Milano-Venezia",
     "accessed": "2026-12-09"
    },
    {
     "id": "b33_it_milano_verona_av",
     "title": "Ferrovia Milano-Verona (alta velocità)",
     "publisher": "Wikipedia (it)",
     "url": "https://it.wikipedia.org/wiki/Ferrovia_Milano-Verona_(alta_velocit%C3%A0)",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "summarySourceIds": [
    "wp-mi-vr"
   ],
   "operatingSpeedSourceIds": [
    "wp-hsr-it"
   ],
   "before": {
    "tracks": {
     "value": 2,
     "note": "old Milan–Venice line",
     "sourceIds": [
      "b33_it_milano_venezia"
     ]
    }
   },
   "after": {
    "tracks": {
     "value": 2,
     "sourceIds": [
      "b33_it_milano_verona_av"
     ]
    }
   }
  },
  {
   "id": "lgv_est_phase_1",
   "name": "LGV Est européenne, phase 1 (Vaires-sur-Marne–Baudrecourt)",
   "localName": "LGV Est européenne 1re phase",
   "countries": [
    "FR"
   ],
   "corridors": [
    "paris-strasbourg"
   ],
   "section": {
    "from": "Vaires-sur-Marne (Paris)",
    "to": "Baudrecourt",
    "fromLatLon": [
     48.87,
     2.64
    ],
    "toLatLon": [
     48.97,
     6.53
    ],
    "km": 300,
    "kmSourceIds": [
     "w"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": 350,
   "operatingSpeedKmh": 320,
   "milestones": [
    {
     "kind": "approved",
     "date": "1996-05-14",
     "sourceIds": [
      "w"
     ]
    },
    {
     "kind": "construction_start",
     "date": "2002-01-28",
     "sourceIds": [
      "w"
     ]
    },
    {
     "kind": "opened",
     "date": "2007-06-10",
     "sourceIds": [
      "w"
     ]
    }
   ],
   "journeyEffect": [
    {
     "pair": "Paris–Strasbourg",
     "before": "4:00",
     "after": "2:20",
     "sourceIds": [
      "w"
     ]
    }
   ],
   "summary": "First 300 km of the Paris–Strasbourg TGV line opened 10 June 2007; a timeline entry gives an original date of Feb 2006.",
   "sources": [
    {
     "id": "w",
     "title": "LGV Est",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/LGV_Est",
     "accessed": "2026-12-08"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "300 km new high-speed line Vaires-sur-Marne-Baudrecourt cut Paris-Strasbourg from about 4h00 to 2h20",
    "sourceIds": [
     "w"
    ]
   },
   "after": {
    "lineSpeedKmh": {
     "value": 320,
     "sourceIds": [
      "w"
     ],
     "note": "designed for 350 km/h, operated at 320"
    },
    "signalling": {
     "value": "TVM 430 and ETCS Level 2",
     "sourceIds": [
      "w"
     ]
    }
   },
   "engFacts": [
    {
     "text": "On 3 April 2007 a TGV set the world rail speed record of 574.8 km/h on this line",
     "sourceIds": [
      "w"
     ]
    },
    {
     "text": "Built 2002-2007; Paris-Frankfurt fell from 6h15 to 3h50 and Paris-Stuttgart from 6h10 to 3h40",
     "sourceIds": [
      "w"
     ]
    }
   ],
   "designSpeedSourceIds": [
    "w"
   ],
   "operatingSpeedSourceIds": [
    "w"
   ],
   "nameSourceIds": [
    "w"
   ],
   "localNameSourceIds": [
    "w"
   ]
  },
  {
   "id": "loetschberg_base_tunnel",
   "name": "Loetschberg Base Tunnel",
   "localName": "Loetschberg-Basistunnel",
   "countries": [
    "CH"
   ],
   "corridors": [
    "bern-milan"
   ],
   "section": {
    "from": "Frutigen",
    "to": "Raron",
    "fromLatLon": [
     46.59,
     7.65
    ],
    "toLatLon": [
     46.31,
     7.8
    ],
    "km": 34.6,
    "kmSourceIds": [
     "bls"
    ]
   },
   "type": "tunnel",
   "designSpeedKmh": 250,
   "operatingSpeedKmh": 200,
   "milestones": [
    {
     "kind": "opened",
     "date": "2007-06-15",
     "sourceIds": [
      "bls",
      "bls17"
     ]
    },
    {
     "kind": "full_opening",
     "date": "2007-12-09",
     "sourceIds": [
      "bls"
     ]
    }
   ],
   "summary": "34.6 km base tunnel (scaled back from 41 km), apex 828 m; opened 15 Jun 2007, about 21 km of it single-track only; full double-track upgrade approved 2024.",
   "sources": [
    {
     "id": "bls",
     "title": "BLS history",
     "publisher": "BLS AG",
     "url": "https://www.bls.ch/en/unternehmen/ueber-uns/unternehmensportraet/geschichte/geschichte-bls-ag",
     "accessed": "2026-12-08"
    },
    {
     "id": "bls17",
     "title": "10 Jahre Loetschberg-Basistunnel",
     "publisher": "BLS AG",
     "url": "https://www.bls.ch/en/unternehmen/medien/medienmitteilungen/2017/06-15-10-jahre-lbt",
     "accessed": "2026-12-08"
    },
    {
     "id": "wiki",
     "title": "Loetschberg Base Tunnel",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/L%C3%B6tschberg_Base_Tunnel",
     "accessed": "2026-12-08"
    },
    {
     "id": "swissinfo",
     "title": "Loetschberg tunnel makes rail history",
     "publisher": "swissinfo.ch",
     "url": "https://www.swissinfo.ch/eng/loetschberg-tunnel-makes-rail-history/4482876",
     "accessed": "2026-12-08"
    },
    {
     "id": "b33_lbt_de",
     "title": "Lötschberg-Basistunnel",
     "publisher": "Wikipedia (de)",
     "url": "https://de.wikipedia.org/wiki/L%C3%B6tschberg-Basistunnel",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "Near-35 km base tunnel Frutigen–Raron bypasses the Lötschberg mountain route, bringing Valais over an hour closer to the Mittelland.",
    "sourceIds": [
     "bls17"
    ]
   },
   "before": {
    "route": {
     "value": "Lötschberg mountain line (now the diversion route)",
     "sourceIds": [
      "bls17"
     ]
    }
   },
   "after": {
    "lineSpeedKmh": {
     "value": 200,
     "sourceIds": [
      "wiki"
     ],
     "note": "passenger operating speed; 250 km/h technical maximum"
    }
   },
   "engFacts": [
    {
     "text": "21 of the tunnel's roughly 35 km are single-track only; a further 14 km bore exists in shell form.",
     "sourceIds": [
      "bls17"
     ]
    },
    {
     "text": "Monitored by 146 video cameras and 2,200 detectors, remotely controlled from Spiez.",
     "sourceIds": [
      "bls17"
     ]
    },
    {
     "text": "Daily Lötschberg crossings rose from 7,600 people before the tunnel to over 13,000 by 2017.",
     "sourceIds": [
      "bls17"
     ]
    }
   ],
   "designSpeedSourceIds": [
    "wiki"
   ],
   "operatingSpeedSourceIds": [
    "wiki"
   ],
   "journeyEffect": [
    {
     "pair": "Bern–Brig",
     "before": "1:19",
     "after": "1:04",
     "sourceIds": [
      "b33_lbt_de"
     ],
     "sourceIdsBy": {
      "before": [
       "b33_lbt_de"
      ],
      "after": [
       "b33_lbt_de"
      ]
     }
    }
   ]
  },
  {
   "id": "hs1_section_2",
   "name": "High Speed 1, section 2 (Ebbsfleet to St Pancras)",
   "countries": [
    "GB"
   ],
   "corridors": [
    "london-paris",
    "london-brussels"
   ],
   "section": {
    "from": "Southfleet Junction",
    "to": "London St Pancras",
    "fromLatLon": [
     51.42,
     0.32
    ],
    "toLatLon": [
     51.53,
     -0.13
    ],
    "km": 39.4,
    "kmSourceIds": [
     "wp-hs1"
    ]
   },
   "type": "new_hsl",
   "operatingSpeedKmh": 230,
   "milestones": [
    {
     "kind": "opened",
     "date": "2007-11-14",
     "sourceIds": [
      "wp-hs1"
     ]
    }
   ],
   "journeyEffect": [
    {
     "pair": "London–Paris",
     "before": "2:35",
     "after": "2:15",
     "sourceIds": [
      "wp-hs1"
     ]
    }
   ],
   "summary": "Second phase of HS1 opened 14 November 2007 with the rebuilt St Pancras terminus; London–Paris about 2h15.",
   "sources": [
    {
     "id": "wp-hs1",
     "title": "High Speed 1",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/High_Speed_1",
     "accessed": "2026-12-08"
    },
    {
     "id": "ice-hs1",
     "title": "High Speed 1 and St Pancras station",
     "publisher": "Institution of Civil Engineers",
     "url": "https://www.ice.org.uk/what-is-civil-engineering/what-do-civil-engineers-do/high-speed-one-and-st-pancras-station",
     "accessed": "2026-12-08"
    },
    {
     "id": "hs1_guide",
     "title": "HS1 New Operator Guide, February 2013",
     "publisher": "HS1 Ltd",
     "url": "https://stpancras-highspeed.com/wp-content/uploads/2025/03/2013-february-hs1-new-operator-guide-1.pdf",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "39.4 km of new high-speed line from Ebbsfleet into a rebuilt St Pancras; Eurostar left the suburban lines into Waterloo",
    "sourceIds": [
     "wp-hs1"
    ]
   },
   "before": {
    "route": {
     "value": "HS1 section 1, then existing suburban lines to Waterloo",
     "sourceIds": [
      "wp-hs1"
     ],
     "note": "existing tracks limited to 160 km/h and shared with local trains"
    },
    "lineSpeedKmh": {
     "value": 160,
     "sourceIds": [
      "wp-hs1"
     ],
     "note": "max speed of Eurostar on existing tracks into London Waterloo before HS1",
     "stretch": "existing tracks into London Waterloo"
    }
   },
   "after": {
    "electrification": {
     "value": "25 kV",
     "sourceIds": [
      "hs1_guide"
     ],
     "note": "nominal voltage in HS1 infrastructure table"
    },
    "signalling": {
     "value": "TVM 430; KVB and colour lights at St Pancras",
     "sourceIds": [
      "hs1_guide"
     ]
    },
    "lineSpeedKmh": {
     "value": 230,
     "sourceIds": [
      "hs1_guide"
     ],
     "note": "max speed Ebbsfleet–St Pancras (tunnels), below the 300 km/h of section 1",
     "stretch": "Ebbsfleet–St Pancras"
    }
   },
   "engFacts": [
    {
     "text": "HS1 includes 25 km of tunnels beneath London, with special track to cut ground-borne noise for homes above",
     "sourceIds": [
      "hs1_guide"
     ]
    },
    {
     "text": "Domestic high-speed trains reach St Pancras from Ebbsfleet in 17 minutes",
     "sourceIds": [
      "hs1_guide"
     ]
    }
   ],
   "operatingSpeedSourceIds": [
    "hs1_guide"
   ],
   "nameSourceIds": [
    "wp-hs1"
   ]
  },
  {
   "id": "madrid_valladolid_guadarrama",
   "name": "Madrid–Segovia–Valladolid HSL incl. Guadarrama tunnel",
   "countries": [
    "ES"
   ],
   "corridors": [
    "madrid-bilbao"
   ],
   "section": {
    "from": "Madrid Chamartín",
    "to": "Valladolid Campo Grande",
    "fromLatLon": [
     40.47,
     -3.68
    ],
    "toLatLon": [
     41.64,
     -4.72
    ],
    "km": 179,
    "kmSourceIds": [
     "wp-mad-vall"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": 350,
   "operatingSpeedKmh": 300,
   "milestones": [
    {
     "kind": "partial_opening",
     "date": "2007-12-22",
     "sourceIds": [
      "wp-mad-vall"
     ]
    },
    {
     "kind": "opened",
     "date": "2007-12-23",
     "sourceIds": [
      "moncloa-0712"
     ]
    }
   ],
   "journeyEffect": [
    {
     "pair": "Madrid–Valladolid",
     "before": "2:25",
     "after": "0:56",
     "sourceIds": [
      "moncloa-0712",
      "wp-mad-vall"
     ],
     "sourceIdsBy": {
      "before": [
       "moncloa-0712"
      ],
      "after": [
       "wp-mad-vall",
       "moncloa-0712"
      ]
     }
    }
   ],
   "summary": "Inaugurated 22 Dec 2007, commercial service from 23 Dec; includes 28.4 km Guadarrama tunnel; Madrid–Valladolid 2:30 to 0:56.",
   "sources": [
    {
     "id": "wp-guad",
     "title": "Guadarrama Tunnel",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Guadarrama_Tunnel",
     "accessed": "2026-12-08"
    },
    {
     "id": "wp-mad-vall",
     "title": "Madrid–Valladolid high speed rail line",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Madrid%E2%80%93Asturias_high-speed_rail_line",
     "accessed": "2026-12-08"
    },
    {
     "id": "eib-vall",
     "title": "EIB loan for Madrid-Segovia-Valladolid high speed train line",
     "publisher": "European Investment Bank",
     "url": "https://www.eib.org/fr/press/all/2007-088-spain-eib-loan-for-madrid-segovia-valladolid-high-speed-train-line",
     "accessed": "2026-12-08"
    },
    {
     "id": "moncloa-0712",
     "title": "Nota de prensa Valladolid, 22 Dec 2007",
     "publisher": "La Moncloa",
     "url": "https://www.lamoncloa.gob.es/Documents/0251-5026-071222notadeprensavalladolid.pdf",
     "accessed": "2026-12-08"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "New 179.5 km high-speed line via the Guadarrama tunnels, 68.5 km shorter than the old line; Madrid–Valladolid in 56 min, 1.5 h faster",
    "sourceIds": [
     "moncloa-0712"
    ]
   },
   "before": {
    "route": {
     "value": "conventional line, 68.5 km longer",
     "sourceIds": [
      "moncloa-0712"
     ]
    }
   },
   "after": {
    "lineSpeedKmh": {
     "value": 300,
     "sourceIds": [
      "moncloa-0712"
     ],
     "note": "max speed of AVE trains at opening; Alvia 200 km/h rising to 250"
    },
    "route": {
     "value": "new HSL via Segovia and the Guadarrama tunnels",
     "sourceIds": [
      "moncloa-0712"
     ]
    }
   },
   "engFacts": [
    {
     "text": "Guadarrama: twin 28.4 km tubes 30 m apart, cross galleries every 250 m, up to 992 m cover under Peñalara",
     "sourceIds": [
      "moncloa-0712"
     ]
    },
    {
     "text": "500 m emergency hall midway in the tunnels holds more than 1,200 people",
     "sourceIds": [
      "moncloa-0712"
     ]
    },
    {
     "text": "Arroyo del Valle viaduct: 1,755 m long with a 120 m central arch and piers up to 80 m high",
     "sourceIds": [
      "moncloa-0712"
     ]
    }
   ],
   "designSpeedSourceIds": [
    "wp-mad-vall"
   ],
   "operatingSpeedSourceIds": [
    "wp-mad-vall"
   ],
   "conflicts": [
    {
     "fields": [
      "journeyEffect.0.before"
     ],
     "text": "moncloa-0712: 2:25 (2004) → 0:56 (2007); wp-mad-vall: Talgo 2:23 → AVE 0:54 (table), 2½ h → 56 min (text)",
     "sourceIds": [
      "wp-mad-vall",
      "moncloa-0712"
     ]
    }
   ]
  },
  {
   "id": "wcml_modernisation",
   "name": "West Coast Main Line route modernisation",
   "countries": [
    "GB"
   ],
   "corridors": [
    "london-birmingham",
    "birmingham-manchester"
   ],
   "section": {
    "from": "London Euston",
    "to": "Glasgow Central",
    "fromLatLon": [
     51.53,
     -0.13
    ],
    "toLatLon": [
     55.86,
     -4.26
    ],
    "km": 642,
    "kmSourceIds": [
     "wcml_m_wk4"
    ]
   },
   "type": "upgrade",
   "designSpeedKmh": null,
   "operatingSpeedKmh": 201,
   "milestones": [
    {
     "kind": "full_opening",
     "date": "2008-12",
     "sourceIds": [
      "wp-wcml"
     ]
    }
   ],
   "plannedOpenings": [
    {
     "target": "2005",
     "sourceIds": [
      "wcml_m_wk4"
     ]
    },
    {
     "target": "2008",
     "sourceIds": [
      "wcml_m_wk4"
     ]
    }
   ],
   "slipYears": 3,
   "journeyEffect": [
    {
     "pair": "London–Manchester",
     "after": "2:06",
     "sourceIds": [
      "vt-2008"
     ]
    }
   ],
   "summary": "Upgrade to 125 mph with tilting trains; originally forecast for 2005 at about £2.2bn, final cost about £8.5bn.",
   "sources": [
    {
     "id": "wp-wcml",
     "title": "West Coast Main Line route modernisation",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/West_Coast_Main_Line_route_modernisation",
     "accessed": "2026-12-08"
    },
    {
     "id": "nao-wcml",
     "title": "The Modernisation of the West Coast Main Line",
     "publisher": "National Audit Office",
     "url": "https://www.nao.org.uk/reports/the-modernisation-of-the-west-coast-main-line/",
     "accessed": "2026-12-08"
    },
    {
     "id": "bte-2006",
     "title": "New timetable (Euston–Manchester 2h06 vs 2h41)",
     "publisher": "Business Travel News Europe",
     "url": "https://www.businesstravelnewseurope.com/Ground-Transport/Virgin-Trains-ups-connections-to-the-capital",
     "accessed": "2026-12-08"
    },
    {
     "id": "vt-2008",
     "title": "Virgin Trains press release on the December 2008 timetable (12 May 2009)",
     "publisher": "Virgin Trains",
     "url": "https://www.mynewsdesk.com/uk/virgintrains/pressreleases/faster-frequent-new-better-cheaper-quicker-simpler-866123",
     "accessed": "2026-12-08"
    },
    {
     "id": "wcml_m_wk4",
     "title": "West Coast Main Line",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/West_Coast_Main_Line",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "corridorSections": {
    "london-birmingham": {
     "from": "London Euston",
     "to": "Birmingham New Street",
     "fromLatLon": [
      51.53,
      -0.13
     ],
     "toLatLon": [
      52.48,
      -1.9
     ]
    },
    "birmingham-manchester": {
     "from": "Birmingham New Street",
     "to": "Manchester Piccadilly",
     "fromLatLon": [
      52.48,
      -1.9
     ],
     "toLatLon": [
      53.48,
      -2.23
     ]
    }
   },
   "whatChanged": {
    "text": "Rebuild of the West Coast Main Line for 125 mph tilting trains, renewing infrastructure from the 1950s-70s modernisation",
    "sourceIds": [
     "nao-wcml",
     "wcml_m_wk4"
    ]
   },
   "before": {
    "trainsPerHour": {
     "value": 1,
     "sourceIds": [
      "vt-2008"
     ],
     "note": "London–Manchester Virgin trains before Sept 2004 (then 2/h)",
     "stretch": "London–Manchester"
    },
    "lineSpeedKmh": {
     "value": 177,
     "sourceIds": [
      "wcml_m_wk4"
     ],
     "note": "previous maximum line speed on the WCML before modernisation"
    }
   },
   "after": {
    "trainsPerHour": {
     "value": 3,
     "sourceIds": [
      "vt-2008"
     ],
     "note": "London–Manchester and London–Birmingham Virgin trains, Dec 2008 timetable",
     "stretch": "London–Manchester and London–Birmingham"
    },
    "lineSpeedKmh": {
     "value": 201,
     "sourceIds": [
      "wcml_m_wk4"
     ],
     "note": "max line speed after modernisation (Pendolinos only)"
    }
   },
   "engFacts": [
    {
     "text": "About £350m was spent developing new technology that was later dropped from the scheme",
     "sourceIds": [
      "nao-wcml"
     ]
    },
    {
     "text": "The 1998 agreement had targeted 140 mph running from mid-2002",
     "sourceIds": [
      "nao-wcml"
     ]
    }
   ],
   "operatingSpeedSourceIds": [
    "wcml_m_wk4"
   ]
  },
  {
   "id": "belgium_hsl3",
   "name": "Belgian HSL 3 (Liège–German border)",
   "countries": [
    "BE"
   ],
   "corridors": [
    "brussels-cologne"
   ],
   "section": {
    "from": "Liège",
    "to": "Lichtenbusch (German border)",
    "fromLatLon": [
     50.62,
     5.57
    ],
    "toLatLon": [
     50.71,
     6.07
    ],
    "km": 42,
    "kmSourceIds": [
     "wp-hsl3"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": 260,
   "operatingSpeedKmh": 260,
   "milestones": [
    {
     "kind": "construction_start",
     "date": "2001",
     "sourceIds": [
      "wp-hsl3"
     ]
    },
    {
     "kind": "opened",
     "date": "2009-06-14",
     "sourceIds": [
      "wp-hsl3"
     ]
    }
   ],
   "journeyEffect": [
    {
     "pair": "Liège–Cologne",
     "after": "1:01",
     "sourceIds": [
      "wp-hsl3"
     ]
    }
   ],
   "summary": "Built 2001–2007 but trains started using it only in June 2009.",
   "sources": [
    {
     "id": "wp-hsl3",
     "title": "HSL 3",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/HSL_3",
     "accessed": "2026-12-08"
    },
    {
     "id": "wp-hsr-be",
     "title": "High-speed rail in Belgium",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/High-speed_rail_in_Belgium",
     "accessed": "2026-12-08"
    },
    {
     "id": "wp-thalys",
     "title": "Thalys",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Thalys",
     "accessed": "2026-12-08"
    },
    {
     "id": "hsl3_vinci_soumagne",
     "title": "Soumagne Tunnel",
     "publisher": "VINCI Construction Grands Projets",
     "url": "https://www.vinci-construction-projets.com/en/realisations/soumagne-tunnel/",
     "accessed": "2026-12-09"
    },
    {
     "id": "v_frwiki",
     "title": "LGV 3",
     "publisher": "Wikipedia (fr)",
     "url": "https://fr.wikipedia.org/wiki/LGV_3",
     "accessed": "2026-12-09"
    },
    {
     "id": "b33_wp_be_line37",
     "title": "Belgian railway line 37",
     "publisher": "Wikipedia (en)",
     "url": "https://en.wikipedia.org/wiki/Belgian_railway_line_37",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "New high-speed line Liège–German border with Belgium's longest rail tunnel at Soumagne, bypassing the slow classic line",
    "sourceIds": [
     "hsl3_vinci_soumagne",
     "wp-hsl3"
    ]
   },
   "after": {
    "signalling": {
     "value": "ETCS Level 2",
     "sourceIds": [
      "wp-hsl3"
     ],
     "note": "ETCS L2 problems delayed first trains to June 2009"
    },
    "tracks": {
     "value": 2,
     "note": "infobox",
     "sourceIds": [
      "wp-hsl3"
     ]
    },
    "electrification": {
     "value": "25 kV 50 Hz AC",
     "note": "infobox",
     "sourceIds": [
      "wp-hsl3"
     ]
    }
   },
   "engFacts": [
    {
     "text": "Soumagne Tunnel dug with the New Austrian Tunnelling Method, 110 m² excavated section, 1.7% slope",
     "sourceIds": [
      "hsl3_vinci_soumagne"
     ]
    },
    {
     "text": "Tunnel works May 2001–Aug 2005: 670,000 m³ earthworks, 290,000 m³ concrete, 10,000 t steel",
     "sourceIds": [
      "hsl3_vinci_soumagne"
     ]
    },
    {
     "text": "High-speed trains are limited to 200 km/h in the Soumagne Tunnel",
     "sourceIds": [
      "hsl3_vinci_soumagne"
     ]
    }
   ],
   "designSpeedSourceIds": [
    "v_frwiki"
   ],
   "operatingSpeedSourceIds": [
    "wp-hsl3"
   ],
   "nameSourceIds": [
    "wp-hsl3"
   ],
   "before": {
    "tracks": {
     "value": 2,
     "note": "infobox of the classic Liège–Aachen line",
     "sourceIds": [
      "b33_wp_be_line37"
     ]
    },
    "electrification": {
     "value": "3 kV DC",
     "note": "infobox of the classic Liège–Aachen line",
     "sourceIds": [
      "b33_wp_be_line37"
     ]
    }
   }
  },
  {
   "id": "hsl_zuid",
   "name": "HSL-Zuid (Amsterdam–Rotterdam–Belgian border)",
   "countries": [
    "NL"
   ],
   "corridors": [
    "brussels-amsterdam"
   ],
   "section": {
    "from": "Schiphol/Amsterdam",
    "to": "Belgian border (Hazeldonk/Antwerp)",
    "fromLatLon": [
     52.31,
     4.76
    ],
    "toLatLon": [
     51.43,
     4.66
    ],
    "km": 125,
    "kmSourceIds": [
     "wp-hslzuid"
    ]
   },
   "type": "new_hsl",
   "operatingSpeedKmh": null,
   "milestones": [
    {
     "kind": "partial_opening",
     "date": "2009-09-07",
     "sourceIds": [
      "wp-hslzuid"
     ]
    },
    {
     "kind": "full_opening",
     "date": "2009-12-13",
     "sourceIds": [
      "wp-nl-hslzuid"
     ]
    }
   ],
   "plannedOpenings": [
    {
     "announced": "2005",
     "target": "2007-12",
     "sourceIds": [
      "wp-nl-hslzuid"
     ]
    },
    {
     "target": "2009-07-01",
     "sourceIds": [
      "wp-nl-hslzuid"
     ]
    }
   ],
   "slipYears": 2,
   "summary": "Opened 7 Sept 2009 with 160 km/h interim service; target had slipped from Dec 2007 to July 2009; Fyra V250 suspended in 2013.",
   "sources": [
    {
     "id": "wp-hslzuid",
     "title": "HSL-Zuid",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/HSL-Zuid",
     "accessed": "2026-12-08"
    },
    {
     "id": "wp-nl-hslzuid",
     "title": "HSL-Zuid",
     "publisher": "Wikipedia (nl)",
     "url": "https://nl.wikipedia.org/wiki/HSL-Zuid",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "summarySourceIds": [
    "wp-hslzuid",
    "wp-nl-hslzuid"
   ],
   "journeyEffect": [
    {
     "pair": "Amsterdam–Antwerp",
     "before": "2:00",
     "after": "1:10",
     "sourceIds": [
      "wp-hslzuid"
     ],
     "sourceIdsBy": {
      "before": [
       "wp-hslzuid"
      ],
      "after": [
       "wp-hslzuid"
      ]
     }
    }
   ]
  },
  {
   "id": "liege_guillemins_station",
   "name": "Liège-Guillemins station",
   "countries": [
    "BE"
   ],
   "corridors": [
    "brussels-cologne"
   ],
   "section": {
    "from": "Liège-Guillemins",
    "to": "Liège-Guillemins",
    "fromLatLon": [
     50.62,
     5.57
    ],
    "toLatLon": [
     50.62,
     5.57
    ],
    "km": 0.5,
    "kmSourceIds": [
     "lg_earch"
    ]
   },
   "type": "station",
   "designSpeedKmh": null,
   "operatingSpeedKmh": null,
   "milestones": [
    {
     "kind": "opened",
     "date": "2009-09-18",
     "sourceIds": [
      "wp-liege"
     ]
    }
   ],
   "summary": "Calatrava-designed replacement station officially opened 18 September 2009, after a late-2008 expected completion.",
   "sources": [
    {
     "id": "wp-liege",
     "title": "Liège-Guillemins railway station",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Li%C3%A8ge-Guillemins_railway_station",
     "accessed": "2026-12-08"
    },
    {
     "id": "wp-hsr-be",
     "title": "High-speed rail in Belgium",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/High-speed_rail_in_Belgium",
     "accessed": "2026-12-08"
    },
    {
     "id": "lg_earch",
     "title": "Liège-Guillemins TGV Railway Station, Belgium",
     "publisher": "e-architect",
     "url": "https://www.e-architect.com/belgium/liege-guillemins-tgv-railway-station",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "Calatrava's arched steel-and-glass station replaced the old Guillemins station, judged unfit for high-speed traffic",
    "sourceIds": [
     "lg_earch"
    ]
   },
   "engFacts": [
    {
     "text": "Steel-and-glass roof 410 m long and 160 m wide, spanning up to 158 m between supports; 33,000 m2 of glass",
     "sourceIds": [
      "lg_earch"
     ]
    },
    {
     "text": "Five platforms; roof extends 145 m beyond the 200 m terminal building; 488 m overall",
     "sourceIds": [
      "lg_earch"
     ]
    }
   ]
  },
  {
   "id": "bologna_florence_av",
   "name": "Bologna–Florence high-speed line",
   "localName": "Linea AV/AC Bologna–Firenze",
   "countries": [
    "IT"
   ],
   "corridors": [
    "bologna-florence"
   ],
   "section": {
    "from": "Bologna",
    "to": "Florence",
    "fromLatLon": [
     44.51,
     11.34
    ],
    "toLatLon": [
     43.78,
     11.25
    ],
    "km": 78.5,
    "kmSourceIds": [
     "wp"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": null,
   "operatingSpeedKmh": 300,
   "milestones": [
    {
     "kind": "approved",
     "date": "1992",
     "sourceIds": [
      "wp"
     ]
    },
    {
     "kind": "construction_start",
     "date": "1995-12-06",
     "sourceIds": [
      "v_itwiki",
      "wp"
     ]
    },
    {
     "kind": "opened",
     "date": "2009-12-05",
     "sourceIds": [
      "wp"
     ]
    }
   ],
   "journeyEffect": [
    {
     "pair": "Bologna–Florence",
     "before": "0:59",
     "after": "0:37",
     "sourceIds": [
      "wp"
     ]
    }
   ],
   "summary": "78.5 km line, about 73.8 km in nine tunnels incl. 18.7 km Vaglia; commercial service from 4–5 Dec 2009, cutting 59 to 37 minutes.",
   "sources": [
    {
     "id": "wp",
     "title": "Wikipedia article",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Bologna%E2%80%93Florence_high-speed_railway",
     "accessed": "2026-12-08"
    },
    {
     "id": "ferr",
     "title": "Presentation of Bologna–Florence after Milan–Bologna opening (24 Mar 2009)",
     "publisher": "ferrovie.it",
     "url": "https://www.ferrovie.it/portale/articoli/1143/pdf",
     "accessed": "2026-12-08"
    },
    {
     "id": "bf_webuild",
     "title": "Bologna-Florence high-speed railway",
     "publisher": "Webuild",
     "url": "https://www.webuildgroup.com/en/projects/railways-underground/bologna-florence-high-speed-railway/",
     "accessed": "2026-12-09"
    },
    {
     "id": "v_itwiki",
     "title": "Ferrovia Bologna-Firenze (alta velocità)",
     "publisher": "Wikipedia (it)",
     "url": "https://it.wikipedia.org/wiki/Ferrovia_Bologna-Firenze_(alta_velocit%C3%A0)",
     "accessed": "2026-12-09"
    },
    {
     "id": "b33_it_direttissima",
     "title": "Ferrovia Bologna-Firenze (direttissima)",
     "publisher": "Wikipedia (it)",
     "url": "https://it.wikipedia.org/wiki/Ferrovia_Bologna-Firenze_(direttissima)",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "New 79 km high-speed line almost entirely in tunnel under the Apennines, quadrupling capacity beside the 1934 Direttissima.",
    "sourceIds": [
     "bf_webuild"
    ]
   },
   "after": {
    "signalling": {
     "value": "ETCS Level 2",
     "sourceIds": [
      "wp",
      "v_itwiki"
     ],
     "note": "no lineside signal fallback"
    },
    "lineSpeedKmh": {
     "value": 300,
     "sourceIds": [
      "v_itwiki"
     ]
    },
    "tracks": {
     "value": 2,
     "sourceIds": [
      "v_itwiki"
     ]
    },
    "electrification": {
     "value": "25 kV 50 Hz AC",
     "note": "terminal approaches and interconnections on DC",
     "sourceIds": [
      "v_itwiki"
     ]
    }
   },
   "engFacts": [
    {
     "text": "Of about 79 km, 72 km run in bored tunnels and 1.8 km in cut-and-cover; bridges and viaducts total 1.2 km.",
     "sourceIds": [
      "bf_webuild"
     ]
    },
    {
     "text": "Two junctions with the existing line add 9.5 km of interconnections.",
     "sourceIds": [
      "bf_webuild"
     ]
    }
   ],
   "operatingSpeedSourceIds": [
    "v_itwiki"
   ],
   "before": {
    "lineSpeedKmh": {
     "value": 180,
     "note": "maximum of the parallel Direttissima as stated for its opening",
     "sourceIds": [
      "b33_it_direttissima"
     ]
    },
    "tracks": {
     "value": 2,
     "note": "parallel Direttissima",
     "sourceIds": [
      "b33_it_direttissima"
     ]
    },
    "electrification": {
     "value": "3 kV DC",
     "note": "parallel Direttissima, infobox",
     "sourceIds": [
      "b33_it_direttissima"
     ]
    }
   }
  },
  {
   "id": "malmo_citytunnel",
   "name": "Malmö City Tunnel (Citytunneln)",
   "countries": [
    "SE"
   ],
   "corridors": [
    "copenhagen-stockholm",
    "copenhagen-gothenburg"
   ],
   "section": {
    "from": "Malmö Central area (Triangeln/Hyllie link)",
    "to": "Hyllie",
    "fromLatLon": [
     55.61,
     13.0
    ],
    "toLatLon": [
     55.56,
     12.97
    ],
    "km": 11,
    "kmSourceIds": [
     "wm"
    ]
   },
   "type": "city_link",
   "designSpeedKmh": null,
   "operatingSpeedKmh": null,
   "milestones": [
    {
     "kind": "construction_start",
     "date": "2005",
     "sourceIds": [
      "wm"
     ]
    },
    {
     "kind": "opened",
     "date": "2010-12-04",
     "sourceIds": [
      "wm"
     ]
    }
   ],
   "summary": "Rail tunnel under central Malmö linking Malmö C with Hyllie and the Øresund Bridge; opened 4 December 2010; one source says it finished ahead of schedule.",
   "sources": [
    {
     "id": "sr",
     "title": "Citytunneln invigdes i dag",
     "publisher": "Sveriges Radio",
     "url": "https://www.sverigesradio.se/artikel/4221958",
     "accessed": "2026-12-08"
    },
    {
     "id": "wm",
     "title": "City Tunnel (Malmö)",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/City_Tunnel_(Malm%C3%B6)",
     "accessed": "2026-12-08"
    },
    {
     "id": "mc_tv",
     "title": "Citytunneln",
     "publisher": "Trafikverket",
     "url": "https://www.trafikverket.se/resa-och-trafik/jarnvag/sveriges-jarnvagsnat/citytunneln/",
     "accessed": "2026-12-09"
    },
    {
     "id": "mc_impl",
     "title": "Malmö Citytunnel Lot E201 (reference sheet)",
     "publisher": "Implenia",
     "url": "https://implenia.com/en/references/detail/ref/malmoe-citytunnel-lot-e201/pdf",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "A 17 km double-track electrified link from Malmö C to Lockarp, in tunnel via a new underground Triangeln station",
    "sourceIds": [
     "mc_tv",
     "mc_impl"
    ]
   },
   "after": {
    "tracks": {
     "value": 2,
     "sourceIds": [
      "mc_tv"
     ]
    },
    "electrification": {
     "value": "electrified (voltage not stated)",
     "sourceIds": [
      "mc_tv"
     ]
    },
    "route": {
     "value": "Malmö C–Triangeln–Hyllie–Lockarp, through the tunnel",
     "sourceIds": [
      "mc_tv",
      "mc_impl"
     ]
    }
   },
   "engFacts": [
    {
     "text": "Main tunnel: two single-track tubes of 4.6 km each, bored by two 8.93 m EPB TBMs, linked by 13 cross-passages",
     "sourceIds": [
      "mc_impl"
     ]
    },
    {
     "text": "Triangeln station is a 280 m long, 28 m wide rock cavern dug through bryozoan limestone",
     "sourceIds": [
      "mc_impl"
     ]
    }
   ]
  },
  {
   "id": "haut_bugey_renovation",
   "name": "Haut-Bugey line renovation (Bourg-en-Bresse–Bellegarde)",
   "localName": "Ligne du Haut-Bugey",
   "countries": [
    "FR"
   ],
   "corridors": [
    "paris-geneva"
   ],
   "section": {
    "from": "Bourg-en-Bresse",
    "to": "Bellegarde-sur-Valserine",
    "fromLatLon": [
     46.21,
     5.22
    ],
    "toLatLon": [
     46.11,
     5.82
    ],
    "km": 65,
    "kmSourceIds": [
     "w"
    ]
   },
   "type": "electrification",
   "designSpeedKmh": null,
   "operatingSpeedKmh": 120,
   "milestones": [
    {
     "kind": "opened",
     "date": "2010-12-12",
     "sourceIds": [
      "w"
     ]
    }
   ],
   "plannedOpenings": [
    {
     "announced": "2009-04",
     "target": "2010-09",
     "sourceIds": [
      "w"
     ]
    }
   ],
   "slipYears": 0,
   "journeyEffect": [
    {
     "pair": "Paris–Geneva",
     "before": "3:35",
     "after": "3:05",
     "sourceIds": [
      "w"
     ]
    }
   ],
   "summary": "Electrified and rebuilt Jura line inaugurated 2 Dec 2010, TGV service from 12 Dec 2010; saves roughly 20 minutes Paris–Geneva; max 120 km/h.",
   "sources": [
    {
     "id": "w",
     "title": "Ligne du Haut-Bugey",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Ligne_du_Haut-Bugey",
     "accessed": "2026-12-08"
    }
   ],
   "confidence": "medium",
   "summarySourceIds": [
    "w"
   ],
   "operatingSpeedSourceIds": [
    "w"
   ],
   "before": {
    "lineSpeedKmh": {
     "value": 90,
     "stretch": "Bourg–Ceyzériat",
     "sourceIds": [
      "w"
     ]
    },
    "electrification": {
     "value": "not electrified",
     "sourceIds": [
      "w"
     ]
    }
   },
   "after": {
    "lineSpeedKmh": {
     "value": 120,
     "stretch": "Bourg–Ceyzériat",
     "sourceIds": [
      "w"
     ]
    },
    "electrification": {
     "value": "25 kV 50 Hz AC",
     "sourceIds": [
      "w"
     ]
    }
   }
  },
  {
   "id": "madrid_valencia_hsl",
   "name": "Madrid–Valencia high-speed line (Madrid–Albacete–Valencia)",
   "countries": [
    "ES"
   ],
   "corridors": [
    "madrid-valencia"
   ],
   "section": {
    "from": "Madrid Atocha",
    "to": "Valencia Joaquín Sorolla",
    "fromLatLon": [
     40.41,
     -3.69
    ],
    "toLatLon": [
     39.46,
     -0.38
    ],
    "km": 391,
    "kmSourceIds": [
     "wp-mad-val"
    ]
   },
   "type": "new_hsl",
   "operatingSpeedKmh": 300,
   "milestones": [
    {
     "kind": "opened",
     "date": "2010-12-19",
     "sourceIds": [
      "wp-mad-val",
      "wp-hsr-es"
     ]
    }
   ],
   "summary": "High-speed line opened in December 2010; today part of the Madrid–Valencia corridor.",
   "sources": [
    {
     "id": "wp-mad-val",
     "title": "Madrid–Levante high-speed rail network",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Madrid%E2%80%93Levante_high-speed_rail_network",
     "accessed": "2026-12-08"
    },
    {
     "id": "wp-hsr-es",
     "title": "High-speed rail in Spain",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/High-speed_rail_in_Spain",
     "accessed": "2026-12-08"
    },
    {
     "id": "mv_moncloa_2020",
     "title": "Inauguración de la exposición conmemorativa del décimo aniversario del AVE Madrid-València (19 Dec 2020)",
     "publisher": "La Moncloa (Spanish Government)",
     "url": "https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/transportes/paginas/2020/191220ave.aspx",
     "accessed": "2026-12-09"
    },
    {
     "id": "mv_eib_2009",
     "title": "Spain: EIB finances Madrid-Valencia high-speed line (13 Mar 2009)",
     "publisher": "European Investment Bank",
     "url": "https://www.eib.org/en/press/all/2009-040-spain-eib-finances-madrid-valencia-high-speed-line",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "New 391 km high-speed line via Cuenca replacing a 500 km, 3h+ classic route; Madrid–Valencia now about 100 minutes",
    "sourceIds": [
     "mv_moncloa_2020"
    ]
   },
   "engFacts": [
    {
     "text": "EIB-financed project: 363.8 km of new line between Madrid and Valencia, with new Cuenca and Utiel-Requena stations",
     "sourceIds": [
      "mv_eib_2009"
     ]
    },
    {
     "text": "Investment 6,600 million euros, of which about 2,000 million was EU aid",
     "sourceIds": [
      "mv_moncloa_2020"
     ]
    },
    {
     "text": "Non-stop commercial speed 231 km/h, second only to Madrid–Zaragoza–Barcelona in Spain (248 km/h)",
     "sourceIds": [
      "mv_moncloa_2020"
     ]
    }
   ],
   "operatingSpeedSourceIds": [
    "wp-hsr-es"
   ],
   "conflicts": [
    {
     "fields": [
      "milestones.0.date"
     ],
     "text": "wp-mad-val: entered service 19 Dec 2010 (infobox: opened 18 Dec); wp-hsr-es: commercial trips from 18 Dec 2010",
     "sourceIds": [
      "wp-mad-val",
      "wp-hsr-es"
     ]
    },
    {
     "fields": [
      "journeyEffect.0.after"
     ],
     "text": "wp-mad-val: 1:40; wp-hsr-es: 1:38",
     "sourceIds": [
      "wp-mad-val",
      "wp-hsr-es"
     ]
    }
   ],
   "journeyEffect": [
    {
     "pair": "Madrid–Valencia (before derived: 1:40 + 2:00)",
     "before": "3:40",
     "after": "1:40",
     "sourceIds": [
      "wp-mad-val"
     ],
     "sourceIdsBy": {
      "after": [
       "wp-mad-val"
      ],
      "before": [
       "wp-mad-val"
      ]
     },
     "note": "Alaris on the classic line; after time plus the quoted saving"
    }
   ]
  },
  {
   "id": "perpignan_figueres",
   "name": "Perpignan–Figueres high-speed line incl. Perthus Tunnel",
   "localName": "LGV Perpignan–Figueras / túnel du Perthus",
   "countries": [
    "FR",
    "ES"
   ],
   "corridors": [
    "lyon-barcelona",
    "toulouse-barcelona",
    "barcelona-marseille"
   ],
   "section": {
    "from": "Perpignan",
    "to": "Figueres",
    "fromLatLon": [
     42.7,
     2.88
    ],
    "toLatLon": [
     42.27,
     2.96
    ],
    "km": 44.4,
    "kmSourceIds": [
     "w"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": 350,
   "operatingSpeedKmh": 300,
   "milestones": [
    {
     "kind": "construction_start",
     "date": "2005-07-19",
     "sourceIds": [
      "w",
      "pt"
     ]
    },
    {
     "kind": "opened",
     "date": "2010-12-19",
     "sourceIds": [
      "pt"
     ]
    },
    {
     "kind": "full_opening",
     "date": "2013-12-15",
     "sourceIds": [
      "w",
      "cn"
     ]
    }
   ],
   "plannedOpenings": [
    {
     "announced": "2004-02",
     "target": "2009-02",
     "sourceIds": [
      "aq"
     ]
    }
   ],
   "slipYears": 1,
   "journeyEffect": [
    {
     "pair": "Paris–Barcelona, Dec 2010 (before derived: 7:25 + 1:15)",
     "before": "8:40",
     "after": "7:25",
     "sourceIds": [
      "w"
     ]
    }
   ],
   "summary": "44.4 km line with 8.3 km Perthus Tunnel: opened 19 Dec 2010; Spanish side to Barcelona 8 Jan 2013; direct Paris–Barcelona TGV from 15 Dec 2013.",
   "sources": [
    {
     "id": "w",
     "title": "Perpignan–Barcelona high-speed rail line",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Perpignan%E2%80%93Barcelona_high-speed_rail_line",
     "accessed": "2026-12-08"
    },
    {
     "id": "pt",
     "title": "Perthus Tunnel",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Perthus_Tunnel",
     "accessed": "2026-12-08"
    },
    {
     "id": "cn",
     "title": "The first direct TGV connecting Barcelona and Paris on the 15th of December",
     "publisher": "Catalan News",
     "url": "https://www.catalannews.com/business/item/the-first-direct-tgv-connecting-barcelona-and-paris-on-the-15th-of-december",
     "accessed": "2026-12-08"
    },
    {
     "id": "aq",
     "title": "Question 78907 (concession required works within sixty months)",
     "publisher": "Assemblée nationale",
     "url": "https://questions.assemblee-nationale.fr/dyn/14/questions/QANR5L14QE78907.pdf",
     "accessed": "2026-12-08"
    },
    {
     "id": "pf_sener",
     "title": "International High Speed Line: Figueras–Perpignan (Spain–France)",
     "publisher": "SENER",
     "url": "https://www.group.sener/wp-content/uploads/proyectos/international-high-speed-line-figueras-perpignan-spain-france.pdf",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "44.4 km cross-border standard-gauge line through the Perthus Tunnel; ended the forced change of train at the border",
    "sourceIds": [
     "pf_sener",
     "cn"
    ]
   },
   "before": {
    "route": {
     "value": "change of train near the border (Figueres–Perpignan)",
     "sourceIds": [
      "cn"
     ],
     "note": "from Dec 2010 Figueres connected to a TGV to Paris"
    }
   },
   "after": {
    "lineSpeedKmh": {
     "value": 300,
     "sourceIds": [
      "w",
      "pf_sener"
     ],
     "note": "design speed 350 km/h (pf_sener)",
     "sourceIdsBy": {
      "value": [
       "w"
      ],
      "note": [
       "w",
       "pf_sener"
      ]
     }
    }
   },
   "engFacts": [
    {
     "text": "Le Perthus tunnel under the Pyrenees is 8.4 km long, per its designer SENER",
     "sourceIds": [
      "pf_sener"
     ]
    },
    {
     "text": "First international rail link built under a PPP; private concessionaire certified it for high speed",
     "sourceIds": [
      "pf_sener"
     ]
    },
    {
     "text": "Maximum design speed 350 km/h",
     "sourceIds": [
      "pf_sener"
     ]
    }
   ],
   "designSpeedSourceIds": [
    "w"
   ],
   "operatingSpeedSourceIds": [
    "w"
   ]
  },
  {
   "id": "lgv_rhin_rhone_east",
   "name": "LGV Rhin-Rhône, eastern branch phase 1",
   "localName": "LGV Rhin-Rhône branche Est",
   "countries": [
    "FR"
   ],
   "corridors": [
    "paris-basel"
   ],
   "section": {
    "from": "Villers-les-Pots",
    "to": "Petit-Croix",
    "fromLatLon": [
     47.24,
     5.37
    ],
    "toLatLon": [
     47.55,
     6.95
    ],
    "km": 140,
    "kmSourceIds": [
     "an"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": null,
   "operatingSpeedKmh": 320,
   "milestones": [
    {
     "kind": "construction_start",
     "date": "2006-08-07",
     "sourceIds": [
      "w"
     ]
    },
    {
     "kind": "opened",
     "date": "2011-12-11",
     "sourceIds": [
      "w",
      "an"
     ]
    }
   ],
   "journeyEffect": [
    {
     "pair": "Belfort–Paris",
     "before": "3:25",
     "after": "2:25",
     "sourceIds": [
      "w"
     ]
    }
   ],
   "summary": "140 km first phase of the Rhin-Rhône east branch: opened officially 8 Sept 2011, passenger service from 11 Dec 2011; second phase unfunded.",
   "sources": [
    {
     "id": "w",
     "title": "LGV Rhin-Rhône",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/LGV_Rhin-Rh%C3%B4ne",
     "accessed": "2026-12-08"
    },
    {
     "id": "an",
     "title": "Réponse ministérielle (Assemblée nationale) QE 11547 on LGV Rhin-Rhône",
     "publisher": "Assemblée nationale",
     "url": "https://questions.assemblee-nationale.fr/dyn/14/questions/QANR5L14QE11547.pdf",
     "accessed": "2026-12-08"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "First 140 km of the Rhin-Rhône high-speed line, Villers-les-Pots to Petit-Croix, opened for trains at up to 320 km/h",
    "sourceIds": [
     "an",
     "w"
    ]
   },
   "after": {
    "route": {
     "value": "new line Villers-les-Pots–Petit-Croix (near Dijon–Belfort)",
     "sourceIds": [
      "an"
     ]
    }
   },
   "operatingSpeedSourceIds": [
    "w"
   ],
   "nameSourceIds": [
    "w"
   ]
  },
  {
   "id": "unterinntal_4_track",
   "name": "Lower Inn Valley railway (Kundl/Radfeld-Baumkirchen)",
   "localName": "Unterinntalbahn",
   "countries": [
    "AT"
   ],
   "corridors": [
    "munich-innsbruck"
   ],
   "section": {
    "from": "Kundl/Radfeld",
    "to": "Baumkirchen",
    "fromLatLon": [
     47.43,
     11.92
    ],
    "toLatLon": [
     47.3,
     11.55
    ],
    "km": 41,
    "kmSourceIds": [
     "eib"
    ]
   },
   "type": "upgrade",
   "designSpeedKmh": 250,
   "operatingSpeedKmh": null,
   "milestones": [
    {
     "kind": "opened",
     "date": "2012",
     "sourceIds": [
      "wikiw",
      "eib",
      "oebb"
     ]
    }
   ],
   "summary": "41 km new two-track line beside the existing one, giving four tracks; in service by the Dec 2012 timetable; Schaftenau-Radfeld still being built.",
   "sources": [
    {
     "id": "wikiw",
     "title": "New Lower Inn Valley railway",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/New_Lower_Inn_Valley_railway",
     "accessed": "2026-12-08"
    },
    {
     "id": "eib",
     "title": "Bahnstrecke Unterinntal fertiggestellt",
     "publisher": "European Investment Bank",
     "url": "https://www.eib.org/de/press/all/2012-175-bahnstrecke-unterinntal-fertiggestellt-rekord-darlehen-der-eib-fur-hochleistungstrasse",
     "accessed": "2026-12-08"
    },
    {
     "id": "oebb",
     "title": "Upgrade Kundl-Baumkirchen",
     "publisher": "OeBB Infrastruktur",
     "url": "https://infrastruktur.oebb.at/en/projects-for-austria/railway-lines/brenner-line-kufstein-brenner/upgrade-kundl-baumkirchen",
     "accessed": "2026-12-08"
    },
    {
     "id": "unteri_wk3",
     "title": "Neue Unterinntalbahn",
     "publisher": "Wikipedia",
     "url": "https://de.wikipedia.org/wiki/Neue_Unterinntalbahn",
     "accessed": "2026-12-09"
    },
    {
     "id": "b33_unterinntalbahn_de",
     "title": "Unterinntalbahn",
     "publisher": "Wikipedia (de)",
     "url": "https://de.wikipedia.org/wiki/Unterinntalbahn",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "New two-track line, mostly in tunnel, beside the old one made Kundl/Radfeld-Baumkirchen four-track and split freight from passengers",
    "sourceIds": [
     "eib",
     "oebb"
    ]
   },
   "before": {
    "tracks": {
     "value": 2,
     "sourceIds": [
      "eib"
     ],
     "note": "freight and passenger trains shared one two-track line"
    },
    "lineSpeedKmh": {
     "value": 160,
     "note": "infobox of the existing line",
     "sourceIds": [
      "b33_unterinntalbahn_de"
     ]
    },
    "electrification": {
     "value": "15 kV 16.7 Hz AC",
     "note": "infobox of the existing line",
     "sourceIds": [
      "b33_unterinntalbahn_de"
     ]
    }
   },
   "after": {
    "tracks": {
     "value": 4,
     "sourceIds": [
      "eib"
     ]
    },
    "lineSpeedKmh": {
     "value": 220,
     "sourceIds": [
      "unteri_wk3"
     ],
     "note": "max speed on Kundl–Baumkirchen (design 250); Railjets at 220 since 2013/14"
    },
    "electrification": {
     "value": "15 kV 16.7 Hz AC",
     "note": "infobox entry",
     "sourceIds": [
      "wikiw"
     ]
    }
   },
   "engFacts": [
    {
     "text": "About 34 km of the roughly 40 km new line runs in tunnels",
     "sourceIds": [
      "oebb",
      "unteri_wk3"
     ]
    },
    {
     "text": "Built over nine years; EIB lent EUR 1 billion, its largest loan in Austria at the time",
     "sourceIds": [
      "eib"
     ]
    }
   ],
   "designSpeedSourceIds": [
    "unteri_wk3"
   ]
  },
  {
   "id": "katzenberg_tunnel",
   "name": "Katzenberg Tunnel",
   "countries": [
    "DE"
   ],
   "corridors": [
    "frankfurt-basel"
   ],
   "section": {
    "from": "Efringen-Kirchen",
    "to": "Bad Bellingen",
    "fromLatLon": [
     47.66,
     7.56
    ],
    "toLatLon": [
     47.74,
     7.55
    ],
    "km": 9.385,
    "kmSourceIds": [
     "w-kat"
    ]
   },
   "type": "tunnel",
   "designSpeedKmh": 300,
   "operatingSpeedKmh": 250,
   "milestones": [
    {
     "kind": "construction_start",
     "date": "2003-09-01",
     "sourceIds": [
      "w-kat"
     ]
    },
    {
     "kind": "opened",
     "date": "2012-12-09",
     "sourceIds": [
      "w-kat"
     ]
    }
   ],
   "plannedOpenings": [
    {
     "announced": "2003",
     "target": "2007",
     "sourceIds": [
      "w-kat"
     ]
    }
   ],
   "slipYears": 5,
   "summary": "9.4 km twin-bore tunnel on the Karlsruhe–Basel line; works began Sept 2003, service from 9 Dec 2012 after a December 2011 target slipped.",
   "sources": [
    {
     "id": "w-kat",
     "title": "Katzenberg Tunnel",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Katzenberg_Tunnel",
     "accessed": "2026-12-08"
    },
    {
     "id": "kat_hk",
     "title": "Katzenberg Tunnel (reference project)",
     "publisher": "Herrenknecht AG",
     "url": "https://herrenknecht.com/en/references/referencesdetail/katzenberg-tunnel",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "high",
   "whatChanged": {
    "text": "9.4 km twin-bore tunnel on the upgraded Karlsruhe–Basel line, bypassing the old Rhine valley route near Efringen-Kirchen.",
    "sourceIds": [
     "kat_hk",
     "w-kat"
    ]
   },
   "after": {
    "lineSpeedKmh": {
     "value": 250,
     "sourceIds": [
      "kat_hk"
     ],
     "note": "speed for trains on the finished line per builder page"
    },
    "tracks": {
     "value": 2,
     "sourceIds": [
      "w-kat"
     ],
     "note": "two single-track tubes"
    }
   },
   "engFacts": [
    {
     "text": "Bored by two 11.12 m EPB shields, 'Marion' and 'Inken', from 2005; breakthrough at Bad Bellingen in autumn 2007.",
     "sourceIds": [
      "kat_hk"
     ]
    },
    {
     "text": "About 17,968 m of tunnelling, lined with 63,000 segments, up to 110 m below ground in limestone, sandstone and marl.",
     "sourceIds": [
      "kat_hk"
     ]
    }
   ],
   "designSpeedSourceIds": [
    "w-kat"
   ],
   "operatingSpeedSourceIds": [
    "w-kat"
   ],
   "before": {
    "lineSpeedKmh": {
     "value": 120,
     "note": "highest of the limits quoted for the old line; most of it slower",
     "sourceIds": [
      "w-kat"
     ]
    },
    "tracks": {
     "value": 2,
     "sourceIds": [
      "w-kat"
     ]
    }
   }
  },
  {
   "id": "westbahn_wien_st_poelten_nbs",
   "name": "Vienna-St. Poelten high-speed line incl. Lainzer Tunnel",
   "localName": "Neubaustrecke Wien-St. Poelten",
   "countries": [
    "AT"
   ],
   "corridors": [
    "salzburg-vienna"
   ],
   "section": {
    "from": "Wien Meidling",
    "to": "St. Poelten",
    "fromLatLon": [
     48.17,
     16.33
    ],
    "toLatLon": [
     48.21,
     15.63
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": 250,
   "operatingSpeedKmh": null,
   "milestones": [
    {
     "kind": "opened",
     "date": "2012-12-09",
     "sourceIds": [
      "oebb-ots"
     ]
    }
   ],
   "journeyEffect": [
    {
     "pair": "Wien–St. Poelten (before derived: 0:25 + 0:15)",
     "before": "0:40",
     "after": "0:25",
     "sourceIds": [
      "oebb-ots"
     ],
     "sourceIdsBy": {
      "after": [
       "oebb-ots"
      ],
      "before": [
       "oebb-ots"
      ]
     },
     "note": "fastest railjet; after time plus the quoted saving"
    }
   ],
   "summary": "About 60 km line with Wienerwald and Lainzer tunnels; opened 9 Dec 2012: Vienna–St. Pölten in 25 min, 15 min faster.",
   "sources": [
    {
     "id": "noe",
     "title": "Bahnhistorie seit den 1990er Jahren",
     "publisher": "Province of Lower Austria",
     "url": "https://www.noe.gv.at/noe/Bahninfrastruktur/Bahnhistorie.html",
     "accessed": "2026-12-08"
    },
    {
     "id": "wiki",
     "title": "Wienerwald Tunnel",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Wienerwaldtunnel",
     "accessed": "2026-12-08"
    },
    {
     "id": "ww_impl",
     "title": "Wienerwaldtunnel (reference sheet)",
     "publisher": "Implenia",
     "url": "https://implenia.com/referenzen/detail/ref/wienerwaldtunnel/pdf",
     "accessed": "2026-12-09"
    },
    {
     "id": "oebb-ots",
     "title": "Neue Zeitrechnung auf der Weststrecke: Wien – St. Pölten in 25 Minuten",
     "publisher": "ÖBB (via APA-OTS)",
     "url": "https://www.ots.at/presseaussendung/OTS_20120912_OTS0144/neue-zeitrechnung-auf-der-weststrecke-wien-st-poelten-in-25-minuten",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "A new Vienna–St. Pölten line through the Wienerwald tunnel, with a new Tullnerfeld station, opened December 2012",
    "sourceIds": [
     "noe",
     "ww_impl"
    ]
   },
   "engFacts": [
    {
     "text": "Wienerwald tunnel is about 13 km long: twin 10.77 km single-track TBM tubes and a 2,356 m double-track section",
     "sourceIds": [
      "ww_impl"
     ]
    },
    {
     "text": "The two hard-rock TBMs had 10.69 m shields and bored uphill at a 0.3% gradient, under 6 to 190 m of cover",
     "sourceIds": [
      "ww_impl"
     ]
    }
   ],
   "designSpeedSourceIds": [
    "oebb-ots"
   ]
  },
  {
   "id": "wien_hauptbahnhof",
   "name": "Wien Hauptbahnhof",
   "localName": "Wien Hauptbahnhof",
   "countries": [
    "AT"
   ],
   "corridors": [
    "vienna-graz",
    "salzburg-vienna",
    "vienna-budapest",
    "vienna-bratislava"
   ],
   "section": {
    "from": "Wien Hbf",
    "to": "Wien Hbf",
    "fromLatLon": [
     48.19,
     16.38
    ],
    "toLatLon": [
     48.19,
     16.38
    ]
   },
   "type": "station",
   "designSpeedKmh": null,
   "operatingSpeedKmh": null,
   "milestones": [
    {
     "kind": "construction_start",
     "date": "2007-06",
     "sourceIds": [
      "wiki"
     ]
    },
    {
     "kind": "partial_opening",
     "date": "2012-12-09",
     "sourceIds": [
      "dewiki-wien-hbf"
     ]
    },
    {
     "kind": "opened",
     "date": "2014-10-10",
     "sourceIds": [
      "wiki"
     ]
    },
    {
     "kind": "full_opening",
     "date": "2015-12",
     "sourceIds": [
      "wiki"
     ]
    }
   ],
   "summary": "Through station replacing Wien Sued and Ost termini; local services from 9 Dec 2012, long-distance trains from Dec 2014, formally opened Oct 2014.",
   "sources": [
    {
     "id": "wiki",
     "title": "Wien Hauptbahnhof",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Wien_Hauptbahnhof",
     "accessed": "2026-12-08"
    },
    {
     "id": "dewiki-wien-hbf",
     "title": "Wien Hauptbahnhof",
     "publisher": "Wikipedia (de)",
     "url": "https://de.wikipedia.org/wiki/Wien_Hauptbahnhof",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "summarySourceIds": [
    "dewiki-wien-hbf",
    "wiki"
   ]
  },
  {
   "id": "barcelona_figueres_hsl",
   "name": "Barcelona–Figueres high-speed line",
   "countries": [
    "ES"
   ],
   "corridors": [
    "lyon-barcelona"
   ],
   "section": {
    "from": "Barcelona Sants",
    "to": "Figueres-Vilafant",
    "fromLatLon": [
     41.38,
     2.14
    ],
    "toLatLon": [
     42.3,
     2.94
    ],
    "km": 131,
    "kmSourceIds": [
     "wp-hsr-es"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": 350,
   "operatingSpeedKmh": 290,
   "milestones": [
    {
     "kind": "opened",
     "date": "2013-01-09",
     "sourceIds": [
      "v_wpb"
     ]
    }
   ],
   "summary": "Standard-gauge extension of the Madrid–Barcelona line towards France; commercial service began 9 January 2013.",
   "sources": [
    {
     "id": "uic-fig",
     "title": "Inauguration of the Barcelona-Figueres line",
     "publisher": "UIC e-news 329",
     "url": "https://css0.uic.org/com/enews/nr/329/article/inauguration-of-the-barcelona",
     "accessed": "2026-12-08"
    },
    {
     "id": "wp-hsr-es",
     "title": "High-speed rail in Spain",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/High-speed_rail_in_Spain",
     "accessed": "2026-12-08"
    },
    {
     "id": "catnews",
     "title": "High-Speed Train from Barcelona to France now delayed until the end of 2013",
     "publisher": "Catalan News",
     "url": "https://www.catalannews.com/society-science/item/high-speed-train-from-barcelona-to-france-now-delayed-until-the-end-of-2013",
     "accessed": "2026-12-08"
    },
    {
     "id": "v_wpb",
     "title": "Perpignan–Barcelona high-speed rail line",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Perpignan%E2%80%93Barcelona_high-speed_rail_line",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "summarySourceIds": [
    "v_wpb"
   ],
   "designSpeedSourceIds": [
    "v_wpb"
   ],
   "operatingSpeedSourceIds": [
    "v_wpb"
   ],
   "journeyEffect": [
    {
     "pair": "Barcelona–Figueres",
     "before": "2:00",
     "after": "0:53",
     "sourceIds": [
      "wp-hsr-es"
     ],
     "sourceIdsBy": {
      "before": [
       "wp-hsr-es"
      ],
      "after": [
       "wp-hsr-es"
      ]
     }
    }
   ]
  },
  {
   "id": "bologna_centrale_av_station",
   "name": "Bologna Centrale high-speed underground station",
   "localName": "Stazione AV Bologna Centrale sotterranea",
   "countries": [
    "IT"
   ],
   "corridors": [
    "milan-bologna",
    "bologna-florence"
   ],
   "section": {
    "from": "Bologna Centrale",
    "to": "Bologna Centrale",
    "fromLatLon": [
     44.51,
     11.34
    ],
    "toLatLon": [
     44.51,
     11.34
    ]
   },
   "type": "station",
   "designSpeedKmh": null,
   "operatingSpeedKmh": null,
   "milestones": [
    {
     "kind": "opened",
     "date": "2013-06-08",
     "sourceIds": [
      "wp"
     ]
    }
   ],
   "summary": "Underground through-platforms for high-speed trains at Bologna Centrale, opened 8 June 2013 per the Milan–Bologna line article.",
   "sources": [
    {
     "id": "wp",
     "title": "Wikipedia article",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Milan%E2%80%93Bologna_high-speed_railway",
     "accessed": "2026-12-08"
    },
    {
     "id": "bo_rfi_av",
     "title": "Bologna Centrale AV",
     "publisher": "RFI",
     "url": "https://www.rfi.it/it/stazioni/pagine-stazioni/nodi-intermodali-e-poli-di-attrazione/architetture/bologna-centrale-av.html",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "Underground 4-track high-speed station 23 m below Bologna Centrale, freeing surface tracks for regional and metro trains",
    "sourceIds": [
     "bo_rfi_av"
    ]
   },
   "after": {
    "tracks": {
     "value": 4,
     "sourceIds": [
      "bo_rfi_av"
     ],
     "note": "underground high-speed platform tracks"
    }
   },
   "engFacts": [
    {
     "text": "Station box ('camerone') 640 m long, 41 m wide and 23 m deep, one of Europe's largest urban open-cut digs",
     "sourceIds": [
      "bo_rfi_av"
     ]
    },
    {
     "text": "Three levels: high-speed platforms, an intermediate hall and a kiss-and-ride level",
     "sourceIds": [
      "bo_rfi_av"
     ]
    }
   ]
  },
  {
   "id": "cmk_200kmh_upgrade",
   "name": "Central Rail Line (CMK) 200 km/h upgrade",
   "countries": [
    "PL"
   ],
   "corridors": [
    "warsaw-krakow"
   ],
   "section": {
    "from": "Olszamowice",
    "to": "Zawiercie",
    "fromLatLon": [
     51.15,
     19.6
    ],
    "toLatLon": [
     50.49,
     19.42
    ],
    "km": 80,
    "kmSourceIds": [
     "hsp"
    ]
   },
   "type": "upgrade",
   "designSpeedKmh": 250,
   "operatingSpeedKmh": 200,
   "milestones": [
    {
     "kind": "partial_opening",
     "date": "2014-12-14",
     "sourceIds": [
      "hsp"
     ]
    }
   ],
   "summary": "Pendolino services began 14 Dec 2014; 200 km/h running on an 80 km stretch of the CMK, with ETCS Level 1.",
   "sources": [
    {
     "id": "hsp",
     "title": "High-speed rail in Poland",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/High-speed_rail_in_Poland",
     "accessed": "2026-12-08"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "ETCS Level 1 let new Pendolinos run at 200 km/h on part of the 1970s CMK trunk line, up from 160 km/h",
    "sourceIds": [
     "hsp"
    ]
   },
   "before": {
    "lineSpeedKmh": {
     "value": 160,
     "sourceIds": [
      "hsp"
     ],
     "note": "commercial service limited to 160 km/h before Dec 2014"
    }
   },
   "designSpeedSourceIds": [
    "hsp"
   ],
   "operatingSpeedSourceIds": [
    "hsp"
   ],
   "nameSourceIds": [
    "hsp"
   ],
   "after": {
    "lineSpeedKmh": {
     "value": 200,
     "sourceIds": [
      "hsp"
     ]
    }
   }
  },
  {
   "id": "e65_warsaw_gdansk",
   "name": "E65 Warsaw–Gdańsk–Gdynia modernisation",
   "countries": [
    "PL"
   ],
   "corridors": [
    "warsaw-gdansk"
   ],
   "section": {
    "from": "Warsaw",
    "to": "Gdynia",
    "fromLatLon": [
     52.23,
     21.0
    ],
    "toLatLon": [
     54.52,
     18.54
    ],
    "km": 350,
    "kmSourceIds": [
     "alstom"
    ]
   },
   "type": "upgrade",
   "designSpeedKmh": 200,
   "operatingSpeedKmh": 200,
   "milestones": [
    {
     "kind": "partial_opening",
     "date": "2014-12-14",
     "sourceIds": [
      "hsp"
     ]
    },
    {
     "kind": "partial_opening",
     "date": "2017-12",
     "sourceIds": [
      "hsp"
     ]
    },
    {
     "kind": "full_opening",
     "date": "2020-12-13",
     "sourceIds": [
      "hsp"
     ]
    },
    {
     "kind": "full_opening",
     "date": "2021-04",
     "sourceIds": [
      "alstom"
     ]
    }
   ],
   "journeyEffect": [
    {
     "pair": "Warsaw–Gdańsk",
     "before": "4:30",
     "after": "2:58",
     "sourceIds": [
      "hsp"
     ]
    }
   ],
   "summary": "Staged upgrade: Pendolino cut Warsaw–Gdańsk to 2h58 from Dec 2014; 200 km/h sections from 2017, whole line 200 km/h Dec 2020; ETCS L2 handover Apr 2021.",
   "sources": [
    {
     "id": "hsp",
     "title": "High-speed rail in Poland",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/High-speed_rail_in_Poland",
     "accessed": "2026-12-08"
    },
    {
     "id": "alstom",
     "title": "Alstom, Thales and Nokia consortium completes high-speed signalling upgrade for Poland",
     "publisher": "Alstom",
     "url": "https://www.alstom.com/press-releases-news/2021/4/alstom-thales-and-nokia-consortium-completes-high-speed-signalling",
     "accessed": "2026-12-08"
    },
    {
     "id": "b33_en_warsaw_gdansk",
     "title": "Warsaw–Gdańsk railway",
     "publisher": "Wikipedia (en)",
     "url": "https://en.wikipedia.org/wiki/Warsaw%E2%80%93Gda%C5%84sk_railway",
     "accessed": "2026-12-09"
    },
    {
     "id": "b33_pl_linia9",
     "title": "Linia kolejowa nr 9",
     "publisher": "Wikipedia (pl)",
     "url": "https://pl.wikipedia.org/wiki/Linia_kolejowa_nr_9",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "Warsaw-Gdynia line rebuilt in stages and fitted with ETCS Level 2 and GSM-R so trains can run at up to 200 km/h",
    "sourceIds": [
     "alstom"
    ]
   },
   "after": {
    "lineSpeedKmh": {
     "value": 200,
     "sourceIds": [
      "alstom"
     ]
    },
    "signalling": {
     "value": "ETCS Level 2 with GSM-R",
     "sourceIds": [
      "alstom"
     ]
    },
    "tracks": {
     "value": 2,
     "note": "Warsaw–Gdańsk line",
     "sourceIds": [
      "b33_pl_linia9"
     ]
    },
    "electrification": {
     "value": "3 kV DC",
     "note": "Warsaw–Gdańsk line, infobox",
     "sourceIds": [
      "b33_en_warsaw_gdansk"
     ]
    }
   },
   "engFacts": [
    {
     "text": "Signalling upgrade covered about 350 km and 35 stations, with eight integrated control rooms upgraded",
     "sourceIds": [
      "alstom"
     ]
    },
    {
     "text": "Polish safety authority's approval of 200 km/h under ETCS Level 2 was the first such decision in Poland",
     "sourceIds": [
      "alstom"
     ]
    }
   ],
   "designSpeedSourceIds": [
    "hsp"
   ],
   "operatingSpeedSourceIds": [
    "hsp"
   ],
   "nameSourceIds": [
    "alstom"
   ],
   "before": {
    "lineSpeedKmh": {
     "value": 120,
     "note": "upper end of the quoted range; Warsaw–Gdańsk line",
     "sourceIds": [
      "b33_en_warsaw_gdansk"
     ]
    },
    "tracks": {
     "value": 2,
     "note": "Warsaw–Gdańsk line",
     "sourceIds": [
      "b33_en_warsaw_gdansk"
     ]
    }
   }
  },
  {
   "id": "vde8_erfurt_leipzig_halle",
   "name": "VDE 8.2 Erfurt–Leipzig/Halle",
   "localName": "VDE 8.2 Neubaustrecke Erfurt–Leipzig/Halle",
   "countries": [
    "DE"
   ],
   "corridors": [
    "munich-berlin"
   ],
   "section": {
    "from": "Erfurt",
    "to": "Leipzig/Halle",
    "fromLatLon": [
     50.97,
     11.04
    ],
    "toLatLon": [
     51.35,
     12.38
    ],
    "km": 121,
    "kmSourceIds": [
     "w-el"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": 300,
   "operatingSpeedKmh": 300,
   "milestones": [
    {
     "kind": "construction_start",
     "date": "1996-10-02",
     "sourceIds": [
      "w-el"
     ]
    },
    {
     "kind": "opened",
     "date": "2015-12-09",
     "sourceIds": [
      "w-el"
     ]
    },
    {
     "kind": "full_opening",
     "date": "2015-12-13",
     "sourceIds": [
      "w-el"
     ]
    }
   ],
   "plannedOpenings": [
    {
     "announced": "1993",
     "target": "2000",
     "sourceIds": [
      "w-el"
     ]
    },
    {
     "announced": "2003",
     "target": "2015",
     "sourceIds": [
      "w-el"
     ]
    }
   ],
   "slipYears": 15,
   "journeyEffect": [
    {
     "pair": "Erfurt–Leipzig",
     "before": "1:10",
     "after": "0:43",
     "sourceIds": [
      "w-el"
     ]
    },
    {
     "pair": "Erfurt–Halle",
     "before": "1:15",
     "after": "0:34",
     "sourceIds": [
      "w-el"
     ]
    }
   ],
   "summary": "About 121 km line built for 300 km/h; work started 1996, halted 1999, resumed 2002 and 2008; opened with the December 2015 timetable.",
   "sources": [
    {
     "id": "w-el",
     "title": "Erfurt–Leipzig/Halle high-speed railway",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Erfurt%E2%80%93Leipzig/Halle_high-speed_railway",
     "accessed": "2026-12-08"
    },
    {
     "id": "db_vde8_etcs",
     "title": "VDE 8: Leit- und Sicherungstechnik und Signalgebung (ESTW und ETCS) brochure",
     "publisher": "Deutsche Bahn",
     "url": "https://www.deutschebahn.com/resource/blob/266112/b9202b36ea8599af981edfdbc4a6df77/VDE8_Broschuere_ETCS-data.pdf",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "New 300 km/h line Erfurt–Leipzig/Halle, Germany's first in continuous ETCS Level 2 without lineside signals; Dresden–Frankfurt 1 h faster.",
    "sourceIds": [
     "db_vde8_etcs"
    ]
   },
   "after": {
    "lineSpeedKmh": {
     "value": 300,
     "sourceIds": [
      "db_vde8_etcs"
     ]
    },
    "signalling": {
     "value": "ETCS Level 2 without signals (L2oS)",
     "sourceIds": [
      "db_vde8_etcs"
     ],
     "note": "first continuous use in Germany, Dec 2015"
    }
   },
   "engFacts": [
    {
     "text": "Four ETCS radio block centres and 15 new or upgraded GSM-R base stations; balises at least every 1,000 m.",
     "sourceIds": [
      "db_vde8_etcs"
     ]
    },
    {
     "text": "Opening cut the Dresden–Frankfurt journey by one hour.",
     "sourceIds": [
      "db_vde8_etcs"
     ]
    },
    {
     "text": "Test runs reached 330 km/h with an ICE-S between the Bibra and Finne tunnels.",
     "sourceIds": [
      "db_vde8_etcs"
     ]
    }
   ],
   "designSpeedSourceIds": [
    "w-el"
   ],
   "operatingSpeedSourceIds": [
    "w-el"
   ],
   "nameSourceIds": [
    "w-el"
   ],
   "localNameSourceIds": [
    "w-el",
    "db_vde8_etcs"
   ]
  },
  {
   "id": "hallandsas_tunnel",
   "name": "Hallandsås Tunnel",
   "countries": [
    "SE"
   ],
   "corridors": [
    "copenhagen-gothenburg"
   ],
   "section": {
    "from": "Förslöv",
    "to": "Båstad",
    "fromLatLon": [
     56.36,
     12.99
    ],
    "toLatLon": [
     56.43,
     12.85
    ],
    "km": 8.7,
    "kmSourceIds": [
     "wh"
    ]
   },
   "type": "tunnel",
   "designSpeedKmh": null,
   "operatingSpeedKmh": null,
   "milestones": [
    {
     "kind": "construction_start",
     "date": "1992",
     "sourceIds": [
      "wh"
     ]
    },
    {
     "kind": "opened",
     "date": "2015-12-13",
     "sourceIds": [
      "wh"
     ]
    }
   ],
   "plannedOpenings": [
    {
     "announced": "1992",
     "target": "1995",
     "sourceIds": [
      "wh"
     ]
    }
   ],
   "slipYears": 20,
   "summary": "Twin-bore rail tunnel on the West Coast Line through the Hallandsås ridge; started 1992 with a 1995 target, opened to traffic Dec 2015 after repeated setbacks.",
   "sources": [
    {
     "id": "wh",
     "title": "Hallandsås Tunnel",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Hallands%C3%A5s_Tunnel",
     "accessed": "2026-12-08"
    },
    {
     "id": "ha_tv",
     "title": "Tio år av lärdomar – och en viktig del av framtidens järnväg",
     "publisher": "Trafikverket",
     "url": "https://www.trafikverket.se/om-oss/nyheter/lansnyheter/skane/2025/december/tio-ar-av-lardomar--och-en-viktig-del-av-framtidens-jarnvag/",
     "accessed": "2026-12-09"
    },
    {
     "id": "b33_sv_hallandsastunneln",
     "title": "Hallandsåstunneln",
     "publisher": "Wikipedia (sv)",
     "url": "https://sv.wikipedia.org/wiki/Hallands%C3%A5stunneln",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "Two parallel 8.7 km tunnels under the Hallandsås ridge, Sweden's longest rail tunnel; trains rose from 2 an hour (2006) to 5 (2025)",
    "sourceIds": [
     "ha_tv"
    ]
   },
   "before": {
    "trainsPerHour": {
     "value": 2,
     "sourceIds": [
      "ha_tv"
     ],
     "note": "2006, all trains (35 a day, 7 freight); direction not stated"
    },
    "tracks": {
     "value": 1,
     "note": "old line over the ridge",
     "sourceIds": [
      "b33_sv_hallandsastunneln"
     ]
    }
   },
   "after": {
    "trainsPerHour": {
     "value": 5,
     "sourceIds": [
      "ha_tv"
     ],
     "note": "2025, all trains through tunnel (74 a day); direction not stated"
    },
    "tracks": {
     "value": 2,
     "sourceIds": [
      "b33_sv_hallandsastunneln"
     ]
    }
   },
   "engFacts": [
    {
     "text": "Two parallel 8.7 km tubes linked by 19 cross tunnels for evacuation and railway equipment",
     "sourceIds": [
      "ha_tv"
     ]
    },
    {
     "text": "Building it ran into hard geology, strict environmental requirements, crises and long delays",
     "sourceIds": [
      "ha_tv"
     ]
    }
   ]
  },
  {
   "id": "gotthard_base_tunnel",
   "name": "Gotthard Base Tunnel",
   "localName": "Gotthard-Basistunnel",
   "countries": [
    "CH"
   ],
   "corridors": [
    "zurich-milan"
   ],
   "section": {
    "from": "Erstfeld",
    "to": "Bodio",
    "fromLatLon": [
     46.82,
     8.65
    ],
    "toLatLon": [
     46.4,
     8.91
    ],
    "km": 57,
    "kmSourceIds": [
     "sbbbook"
    ]
   },
   "type": "tunnel",
   "designSpeedKmh": 250,
   "operatingSpeedKmh": 200,
   "milestones": [
    {
     "kind": "construction_start",
     "date": "1999",
     "sourceIds": [
      "wiki"
     ]
    },
    {
     "kind": "opened",
     "date": "2016-06-01",
     "sourceIds": [
      "sbbbook",
      "wiki"
     ]
    },
    {
     "kind": "full_opening",
     "date": "2016-12-11",
     "sourceIds": [
      "nad",
      "sbbbook"
     ]
    }
   ],
   "plannedOpenings": [
    {
     "announced": "2000",
     "target": "2011",
     "sourceIds": [
      "nad10"
     ]
    },
    {
     "announced": "2007",
     "target": "2017",
     "sourceIds": [
      "nad10"
     ]
    },
    {
     "announced": "2010",
     "target": "2016",
     "sourceIds": [
      "nad10"
     ]
    }
   ],
   "slipYears": 5,
   "summary": "57 km twin-tube base tunnel; 2000 handover target 2011 slid to end-2017 by 2007, pulled back to Dec 2016; opened 1 Jun 2016, service 11 Dec 2016.",
   "sources": [
    {
     "id": "wiki",
     "title": "Gotthard Base Tunnel",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Gotthard_Base_Tunnel",
     "accessed": "2026-12-08"
    },
    {
     "id": "sbbbook",
     "title": "Gottardo 2016 booklet",
     "publisher": "AlpTransit Gotthard / SBB",
     "url": "https://www.alptransit-portal.ch/Storages/User/Meilensteine/Pin_051/Dokumente_051/Gottardo_2016_Booklet_RZ_GzD_0505_ENG_WEB.pdf",
     "accessed": "2026-12-08"
    },
    {
     "id": "adm",
     "title": "Opening of the Gotthard base tunnel",
     "publisher": "Swiss Federal Administration",
     "url": "https://www.admin.ch/gov/en/start/documentation/media-releases.msg-id-61956.html",
     "accessed": "2026-12-08"
    },
    {
     "id": "nad",
     "title": "NAD report on NEAT, Apr 2016",
     "publisher": "Swiss Parliament, NEAT oversight delegation",
     "url": "https://www.parlament.ch/centers/documents/de/bericht-nad-16-005-2016-04-29-d.pdf",
     "accessed": "2026-12-08"
    },
    {
     "id": "nad10",
     "title": "NAD annual report 2010",
     "publisher": "Swiss Parliament, NEAT oversight delegation",
     "url": "https://www.parlament.ch/centers/documents/de/jahresbericht-nad-2010-d.pdf",
     "accessed": "2026-12-08"
    },
    {
     "id": "b33_gotthard_railway",
     "title": "Gotthard railway",
     "publisher": "Wikipedia (en)",
     "url": "https://en.wikipedia.org/wiki/Gotthard_railway",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "high",
   "whatChanged": {
    "text": "57 km twin-tube flat base tunnel Erstfeld–Bodio replaced the climb over the Gotthard summit line for through trains",
    "sourceIds": [
     "sbbbook"
    ]
   },
   "before": {
    "route": {
     "value": "traditional Gotthard mountain route",
     "sourceIds": [
      "sbbbook"
     ]
    },
    "tracks": {
     "value": 2,
     "note": "old summit line",
     "sourceIds": [
      "b33_gotthard_railway"
     ]
    },
    "electrification": {
     "value": "15 kV 16.7 Hz AC",
     "sourceIds": [
      "b33_gotthard_railway"
     ]
    }
   },
   "after": {
    "lineSpeedKmh": {
     "value": 250,
     "sourceIds": [
      "sbbbook"
     ],
     "note": "max for passenger trains; timetabled up to 200 km/h"
    },
    "tracks": {
     "value": 2,
     "sourceIds": [
      "sbbbook"
     ],
     "note": "two single-track tubes"
    },
    "signalling": {
     "value": "ETCS Level 2",
     "sourceIds": [
      "sbbbook"
     ]
    },
    "route": {
     "value": "Gotthard Base Tunnel, Erstfeld–Bodio",
     "sourceIds": [
      "sbbbook"
     ]
    },
    "electrification": {
     "value": "15 kV 16.7 Hz AC",
     "note": "infobox entry",
     "sourceIds": [
      "wiki"
     ]
    }
   },
   "engFacts": [
    {
     "text": "Rock overburden up to 2,300 m, the deepest rail tunnel in the world; 152 km of tunnels in total",
     "sourceIds": [
      "sbbbook"
     ]
    },
    {
     "text": "80% bored by TBMs, 20% blasted; 28.2 million tonnes excavated; cross cuts every 325 m",
     "sourceIds": [
      "sbbbook"
     ]
    },
    {
     "text": "Cost CHF 9.7bn at 1998 prices (CHF 12.2bn effective); capacity up to 260 freight and 65 passenger trains a day",
     "sourceIds": [
      "sbbbook"
     ]
    }
   ],
   "designSpeedSourceIds": [
    "sbbbook"
   ],
   "operatingSpeedSourceIds": [
    "sbbbook"
   ]
  },
  {
   "id": "lgv_est_phase_2",
   "name": "LGV Est européenne, phase 2 (Baudrecourt–Vendenheim)",
   "localName": "LGV Est européenne 2e phase",
   "countries": [
    "FR"
   ],
   "corridors": [
    "paris-strasbourg"
   ],
   "section": {
    "from": "Baudrecourt",
    "to": "Vendenheim (Strasbourg)",
    "fromLatLon": [
     48.97,
     6.53
    ],
    "toLatLon": [
     48.66,
     7.7
    ],
    "km": 106,
    "kmSourceIds": [
     "w"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": 350,
   "operatingSpeedKmh": 320,
   "milestones": [
    {
     "kind": "construction_start",
     "date": "2010-08",
     "sourceIds": [
      "v_frwiki",
      "w"
     ]
    },
    {
     "kind": "opened",
     "date": "2016-07-03",
     "sourceIds": [
      "w"
     ]
    }
   ],
   "journeyEffect": [
    {
     "pair": "Paris–Strasbourg",
     "before": "2:20",
     "after": "1:45",
     "sourceIds": [
      "w"
     ]
    }
   ],
   "summary": "106 km completing Paris–Strasbourg; planned 3 April 2016, opened 3 July 2016 after a test-train derailment on 14 Nov 2015.",
   "sources": [
    {
     "id": "w",
     "title": "LGV Est",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/LGV_Est",
     "accessed": "2026-12-08"
    },
    {
     "id": "v_frwiki",
     "title": "LGV Est européenne",
     "publisher": "Wikipedia (fr)",
     "url": "https://fr.wikipedia.org/wiki/LGV_Est_europ%C3%A9enne",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "before": {
    "lineSpeedKmh": {
     "value": 160,
     "sourceIds": [
      "w"
     ],
     "note": "normal max speed of the Metz–Strasbourg line used by TGVs before phase 2"
    }
   },
   "summarySourceIds": [
    "w"
   ],
   "designSpeedSourceIds": [
    "v_frwiki"
   ],
   "operatingSpeedSourceIds": [
    "w"
   ],
   "nameSourceIds": [
    "w"
   ],
   "localNameSourceIds": [
    "v_frwiki"
   ],
   "after": {
    "lineSpeedKmh": {
     "value": 320,
     "note": "whole line including phase two",
     "sourceIds": [
      "v_frwiki"
     ]
    }
   }
  },
  {
   "id": "naples_bari_av_first_sections",
   "name": "Naples–Bari AV/AC: sections opened to date",
   "localName": "Linea AV/AC Napoli–Bari (tratte attivate)",
   "countries": [
    "IT"
   ],
   "corridors": [
    "naples-bari"
   ],
   "section": {
    "from": "Naples",
    "to": "Bovino",
    "fromLatLon": [
     40.85,
     14.27
    ],
    "toLatLon": [
     41.25,
     15.34
    ],
    "km": 55,
    "kmSourceIds": [
     "nb_fsnews_2026_07"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": null,
   "operatingSpeedKmh": null,
   "milestones": [
    {
     "kind": "partial_opening",
     "date": "2017-06-28",
     "sourceIds": [
      "rfi17"
     ]
    },
    {
     "kind": "partial_opening",
     "date": "2026-02-15",
     "sourceIds": [
      "rfi26"
     ]
    },
    {
     "kind": "partial_opening",
     "date": "2026-07-01",
     "sourceIds": [
      "nb_fsnews_2026_07",
      "wv"
     ]
    }
   ],
   "plannedOpenings": [
    {
     "announced": "2026-02",
     "target": "2026",
     "sourceIds": [
      "rfi26"
     ]
    },
    {
     "announced": "2026-02",
     "target": "2026-06",
     "sourceIds": [
      "rfi26"
     ]
    }
   ],
   "slipYears": 0,
   "journeyEffect": [
    {
     "pair": "Naples–Bari",
     "before": "4:00",
     "after": "3:30",
     "sourceIds": [
      "wv"
     ]
    }
   ],
   "summary": "Cervaro–Bovino (2017), Cancello–Dugenta (15 Feb 2026) and Napoli–Cancello (15.6 km, 1 Jul 2026) open; about 55 km of new line in service.",
   "sources": [
    {
     "id": "rfi26",
     "title": "Naples–Bari: Cancello–Frasso Telesino–Dugenta activated (lists next sections)",
     "publisher": "RFI",
     "url": "https://www.rfi.it/it/news-e-media/comunicati-stampa-e-news/2026/2/15/fs-cantieri-parlanti--linea-av-ac-napoli---bari--attivata-la-nuo.html",
     "accessed": "2026-12-08"
    },
    {
     "id": "wv",
     "title": "Alta velocità Napoli-Bari: il primo viaggio",
     "publisher": "Webuild Value",
     "url": "https://www.webuildvalue.com/it/opere-e-progetti/napoli-cancello.html",
     "accessed": "2026-12-08"
    },
    {
     "id": "rfi17",
     "title": "Inaugurazione Cervaro–Bovino (28 Jun 2017)",
     "publisher": "FS Italiane",
     "url": "https://fsitaliane.it/content/dam/fsitaliane/Documents/old-media-ed-eventi/eventi/2017/mese-giugno/2017_06_28_CS_Inaugurazione_Cervaro_Bovino.pdf",
     "accessed": "2026-12-08"
    },
    {
     "id": "nb_rfi_2026_05",
     "title": "Linea AV/AC Napoli-Bari: lavori per l'attivazione della nuova tratta Napoli-Cancello (11 May 2026)",
     "publisher": "RFI",
     "url": "https://www.rfi.it/it/news-e-media/comunicati-stampa-e-news/2026/5/11/rfi---linea-av-ac-napoli-bari--lavori-di-potenziamento-tecnologi.html",
     "accessed": "2026-12-09"
    },
    {
     "id": "nb_rfi_2026_01",
     "title": "Lavori di potenziamento sulla linea Napoli-Cancello-Caserta-Foggia (15 Jan 2026)",
     "publisher": "RFI",
     "url": "https://www.rfi.it/it/news-e-media/comunicati-stampa-e-news/2026/1/15/rfi---lavori-di-potenziamento-sulla-linea-napoli-cancello-casert.html",
     "accessed": "2026-12-09"
    },
    {
     "id": "nb_rfi_2026_07",
     "title": "Linea AV/AC Napoli-Bari: lavori per la nuova stazione di Casalnuovo (24 Jul 2026)",
     "publisher": "RFI",
     "url": "https://www.rfi.it/it/news-e-media/comunicati-stampa-e-news/2026/7/24/rfi---linea-av-ac-napoli-bari--lavori-di-potenziamento-infrastru.html",
     "accessed": "2026-12-09"
    },
    {
     "id": "nb_fsnews_2026_07",
     "title": "Alta Velocità Napoli-Bari, al via il Frecciarossa Lecce-Bari-Napoli (1 Jul 2026)",
     "publisher": "FS News (FS Italiane)",
     "url": "https://www.fsnews.it/it/focus-on/servizi/2026/7/1/av-frecciarossa-lecce-bari-napoli.html",
     "accessed": "2026-12-09"
    },
    {
     "id": "nb_fs_2026_05",
     "title": "FS Cantieri Parlanti: linea AV/AC Napoli-Bari, ultimato lo scavo della galleria Rocchetta (5 May 2026)",
     "publisher": "FS Italiane",
     "url": "https://www.fsitaliane.it/content/dam/fsitaliane/Documents/media/comunicati-stampa/2026/maggio/2026_05_05_CS_FS_Cantieri_Parlanti_Linea_AV-AC_Napoli-Bari_scavo_Galleria_Rocchetta.pdf",
     "accessed": "2026-12-09"
    },
    {
     "id": "nb_fs_proj",
     "title": "Strategic projects: Napoli - Bari (lot status and activation years)",
     "publisher": "FS Italiane",
     "url": "https://www.fsitaliane.it/en/strategic-projects/napoli-bari-.html",
     "accessed": "2026-12-09"
    },
    {
     "id": "nb_fs_2025_11",
     "title": "FS, linea AV/AC Napoli-Bari: avanzamento lavori Apice-Hirpinia (11 Nov 2025)",
     "publisher": "FS Italiane",
     "url": "https://www.fsitaliane.it/it/media/comunicati-stampa/2025/11/11/fs-linea-napoli-bari-avanzamento-lavori.html",
     "accessed": "2026-12-09"
    },
    {
     "id": "nb_camera_2026",
     "title": "PNRR monitoring sheet, high-speed rail measures (lot lengths Napoli-Bari), 30 Jun 2026",
     "publisher": "Camera dei deputati",
     "url": "https://www.camera.it/temiap/allegati/2026/06/30/OCD177-9094.pdf",
     "accessed": "2026-12-09"
    },
    {
     "id": "nb_webuild_2021",
     "title": "Webuild Group best bidder for Orsara-Hirpinia section of Naples-Bari high-speed railway (21 Jun 2021)",
     "publisher": "Webuild",
     "url": "https://www.webuildgroup.com/en/media/press-releases/sustainable-mobility-in-southern-italy-webuild-group-best-bidder-for-orsara-hirpinia-section-of-naples-bari-high-speed-railway/",
     "accessed": "2026-12-09"
    },
    {
     "id": "nb_tuttotreno_2026",
     "title": "RFI: attivata la Variante Cancello della AV/AC Foggia-Napoli (30 Jun 2026)",
     "publisher": "tuttoTRENO",
     "url": "https://blog.tuttotreno.it/55783-rfi-attivata-la-napoli-cancello-tratta-finale-del-avav-foggia-napoli/",
     "accessed": "2026-12-09"
    },
    {
     "id": "nb_mite_apice",
     "title": "Itinerario Napoli-Bari, raddoppio Apice-Orsara, I lotto Apice-Hirpinia: relazione tecnica di esercizio (progetto definitivo)",
     "publisher": "RFI / Italferr (via MASE VIA portal)",
     "url": "https://va.mite.gov.it/File/Documento/211224",
     "accessed": "2026-12-09"
    },
    {
     "id": "nb_wiki_cancello",
     "title": "Stazione di Cancello (coordinates only)",
     "publisher": "Wikipedia",
     "url": "https://it.wikipedia.org/wiki/Stazione_di_Cancello",
     "accessed": "2026-12-09"
    },
    {
     "id": "nb_wiki_frasso",
     "title": "Stazione di Frasso Telesino-Dugenta (coordinates only)",
     "publisher": "Wikipedia",
     "url": "https://it.wikipedia.org/wiki/Stazione_di_Frasso_Telesino-Dugenta",
     "accessed": "2026-12-09"
    },
    {
     "id": "nb_wiki_telese",
     "title": "Stazione di Telese-Cerreto (coordinates only)",
     "publisher": "Wikipedia",
     "url": "https://it.wikipedia.org/wiki/Stazione_di_Telese-Cerreto",
     "accessed": "2026-12-09"
    },
    {
     "id": "nb_wiki_orsara",
     "title": "Stazione di Orsara di Puglia (coordinates only)",
     "publisher": "Wikipedia",
     "url": "https://it.wikipedia.org/wiki/Stazione_di_Orsara_di_Puglia",
     "accessed": "2026-12-09"
    },
    {
     "id": "nb_wiki_cervaro",
     "title": "Stazione di Cervaro (coordinates only)",
     "publisher": "Wikipedia",
     "url": "https://it.wikipedia.org/wiki/Stazione_di_Cervaro",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "Three new double-track AV/AC sections (about 55 km) replace parts of the old Naples–Foggia line; direct Naples–Bari now about 3h30.",
    "sourceIds": [
     "nb_fsnews_2026_07",
     "nb_rfi_2026_05",
     "wv",
     "rfi26"
    ]
   },
   "before": {
    "lineSpeedKmh": {
     "value": 150,
     "sourceIds": [
      "rfi17"
     ],
     "note": "Cervaro–Bovino stretch before the 2017 doubling",
     "stretch": "Cervaro–Bovino"
    },
    "tracks": {
     "value": 1,
     "sourceIds": [
      "nb_mite_apice"
     ],
     "note": "Apice–Ariano Irpino stretch of the old line",
     "stretch": "Apice–Ariano Irpino"
    },
    "electrification": {
     "value": "3 kV DC",
     "sourceIds": [
      "nb_mite_apice"
     ],
     "note": "Apice–Ariano Irpino stretch"
    },
    "route": {
     "value": "old line Napoli–Cancello–Caserta–Foggia",
     "sourceIds": [
      "nb_rfi_2026_01",
      "rfi17"
     ],
     "note": "RFI line name; trains also ran via Benevento (rfi17)",
     "sourceIdsBy": {
      "note": [
       "nb_rfi_2026_01",
       "rfi17"
      ]
     }
    }
   },
   "after": {
    "lineSpeedKmh": {
     "value": 200,
     "sourceIds": [
      "rfi17",
      "nb_fs_2025_11"
     ],
     "note": "Cervaro–Bovino from Sept 2017; full line max 250 (nb_fs_2025_11)",
     "sourceIdsBy": {
      "value": [
       "rfi17"
      ],
      "note": [
       "rfi17",
       "nb_fs_2025_11"
      ]
     },
     "stretch": "Cervaro–Bovino"
    },
    "tracks": {
     "value": 2,
     "sourceIds": [
      "rfi26",
      "nb_fsnews_2026_07"
     ],
     "note": "new sections are double track",
     "stretch": "new sections"
    },
    "signalling": {
     "value": "ACC-M multi-station interlocking with SCMT",
     "sourceIds": [
      "rfi26",
      "rfi17"
     ]
    },
    "route": {
     "value": "new AV/AC line Napoli–Cancello–Dugenta and Cervaro–Bovino",
     "sourceIds": [
      "nb_fs_proj",
      "wv"
     ],
     "note": "final target Naples–Bari about 2h (nb_fs_proj, wv)"
    }
   },
   "sections": [
    {
     "from": "Napoli",
     "to": "Cancello",
     "fromLatLon": [
      40.85,
      14.27
     ],
     "toLatLon": [
      40.99,
      14.42
     ],
     "km": 15.6,
     "opened": "2026-07-01",
     "note": "activated 30 Jun 2026 (Tuttotreno); first service 1 Jul 2026 (FS News)",
     "sourceIds": [
      "nb_fs_2026_05",
      "nb_fsnews_2026_07",
      "wv",
      "nb_tuttotreno_2026"
     ],
     "sourceIdsBy": {
      "km": [
       "nb_fs_2026_05",
       "wv"
      ],
      "opened": [
       "nb_fsnews_2026_07",
       "nb_tuttotreno_2026"
      ],
      "note": [
       "nb_fsnews_2026_07",
       "nb_tuttotreno_2026"
      ]
     }
    },
    {
     "from": "Cancello",
     "to": "Frasso Telesino-Dugenta",
     "fromLatLon": [
      40.99,
      14.42
     ],
     "toLatLon": [
      41.14,
      14.46
     ],
     "km": 16.5,
     "opened": "2026-02-15",
     "note": "RFI gives about 18 km (rfi26)",
     "sourceIds": [
      "rfi26",
      "nb_fs_2026_05",
      "nb_wiki_frasso"
     ],
     "sourceIdsBy": {
      "km": [
       "rfi26",
       "nb_fs_2026_05"
      ],
      "opened": [
       "rfi26",
       "nb_fs_2026_05",
       "nb_wiki_frasso"
      ],
      "note": [
       "rfi26"
      ]
     }
    },
    {
     "from": "Frasso Telesino-Dugenta",
     "to": "Telese",
     "fromLatLon": [
      41.14,
      14.46
     ],
     "toLatLon": [
      41.21,
      14.53
     ],
     "km": 11,
     "status": "under_construction",
     "expected": "2028",
     "sourceIds": [
      "nb_fs_proj",
      "nb_camera_2026",
      "rfi26"
     ],
     "note": "RFI targeted Dec 2026 (rfi26, Feb 2026); the FS project page gives 2028",
     "sourceIdsBy": {
      "km": [
       "nb_camera_2026"
      ],
      "expected": [
       "nb_fs_proj",
       "rfi26"
      ],
      "note": [
       "nb_fs_proj",
       "rfi26"
      ]
     }
    },
    {
     "from": "Telese",
     "to": "Vitulano",
     "km": 19,
     "status": "under_construction",
     "expected": "2028",
     "note": "via San Lorenzo Maggiore; from 2028 in phases; 3 km opened Feb 2026",
     "sourceIds": [
      "nb_fs_proj",
      "nb_camera_2026",
      "rfi26"
     ],
     "sourceIdsBy": {
      "km": [
       "nb_camera_2026"
      ],
      "expected": [
       "nb_fs_proj"
      ],
      "note": [
       "nb_fs_proj",
       "rfi26"
      ]
     }
    },
    {
     "from": "Apice",
     "to": "Hirpinia",
     "km": 19,
     "status": "under_construction",
     "expected": "2030",
     "note": "Camera sheet also gives 12 km (PNRR share)",
     "sourceIds": [
      "nb_fs_proj",
      "nb_camera_2026"
     ],
     "sourceIdsBy": {
      "km": [
       "nb_camera_2026"
      ],
      "expected": [
       "nb_fs_proj"
      ],
      "note": [
       "nb_camera_2026"
      ]
     }
    },
    {
     "from": "Hirpinia",
     "to": "Orsara",
     "km": 28,
     "status": "under_construction",
     "expected": "2030",
     "note": "about 28 km, 27 km in the Hirpinia tunnel",
     "sourceIds": [
      "nb_fs_proj",
      "nb_webuild_2021"
     ],
     "sourceIdsBy": {
      "km": [
       "nb_webuild_2021"
      ],
      "expected": [
       "nb_fs_proj"
      ],
      "note": [
       "nb_webuild_2021"
      ]
     }
    },
    {
     "from": "Orsara",
     "to": "Bovino",
     "fromLatLon": [
      41.24,
      15.28
     ],
     "toLatLon": [
      41.25,
      15.34
     ],
     "km": 11.8,
     "status": "under_construction",
     "expected": "2028",
     "sourceIds": [
      "nb_fs_proj",
      "nb_webuild_2021"
     ],
     "sourceIdsBy": {
      "km": [
       "nb_webuild_2021"
      ],
      "expected": [
       "nb_fs_proj"
      ]
     }
    },
    {
     "from": "Bovino",
     "to": "Cervaro",
     "fromLatLon": [
      41.25,
      15.34
     ],
     "toLatLon": [
      41.4,
      15.6
     ],
     "km": 23,
     "opened": "2017-06-28",
     "sourceIds": [
      "rfi17"
     ]
    }
   ],
   "engFacts": [
    {
     "text": "Hirpinia tunnel: about 27 km of the 28 km Hirpinia–Orsara lot runs underground.",
     "sourceIds": [
      "nb_webuild_2021"
     ]
    },
    {
     "text": "Rocchetta tunnel (6.5 km, Apice–Hirpinia) bored by TBM Futura in 18 months, 16 m/day average, peaks over 29 m.",
     "sourceIds": [
      "nb_fs_2026_05"
     ]
    },
    {
     "text": "Cancello–Dugenta section includes the ~4 km Monte Aglio tunnel and eight viaducts; 13 level crossings removed.",
     "sourceIds": [
      "rfi26"
     ]
    }
   ],
   "conflicts": [
    {
     "fields": [
      "sections.1.km"
     ],
     "text": "nb_fs_2026_05: about 16.5 km (May 2026); rfi26: about 18 km (Feb 2026)",
     "sourceIds": [
      "rfi26",
      "nb_fs_2026_05"
     ]
    },
    {
     "fields": [
      "sections.2.expected"
     ],
     "text": "nb_fs_proj: 2028 (page updated after Jun 2026); rfi26: Dec 2026 (Feb 2026 release)",
     "sourceIds": [
      "nb_fs_proj",
      "rfi26"
     ]
    }
   ]
  },
  {
   "id": "lgv_sud_europe_atlantique",
   "name": "LGV Sud Europe Atlantique (Tours–Bordeaux)",
   "localName": "LGV Sud Europe Atlantique",
   "countries": [
    "FR"
   ],
   "corridors": [
    "paris-bordeaux"
   ],
   "section": {
    "from": "Tours (Saint-Avertin)",
    "to": "Bordeaux",
    "fromLatLon": [
     47.37,
     0.74
    ],
    "toLatLon": [
     44.83,
     -0.56
    ],
    "km": 302,
    "kmSourceIds": [
     "w"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": null,
   "operatingSpeedKmh": 320,
   "milestones": [
    {
     "kind": "approved",
     "date": "2011-06-16",
     "sourceIds": [
      "w"
     ]
    },
    {
     "kind": "construction_start",
     "date": "2012",
     "sourceIds": [
      "w"
     ]
    },
    {
     "kind": "opened",
     "date": "2017-07-02",
     "sourceIds": [
      "w",
      "an"
     ]
    }
   ],
   "plannedOpenings": [
    {
     "announced": "2011-06",
     "target": "2017",
     "sourceIds": [
      "w"
     ]
    },
    {
     "announced": "2015-07",
     "target": "2017-07",
     "sourceIds": [
      "w"
     ]
    }
   ],
   "slipYears": 0,
   "journeyEffect": [
    {
     "pair": "Paris–Bordeaux",
     "before": "3:00",
     "after": "2:04",
     "sourceIds": [
      "w",
      "an"
     ],
     "sourceIdsBy": {
      "before": [
       "w"
      ],
      "after": [
       "w",
       "an"
      ]
     }
    }
   ],
   "summary": "302 km new line Tours–Bordeaux under a 50-year concession (June 2011); commercial service began 2 July 2017, close to the contractual date.",
   "sources": [
    {
     "id": "w",
     "title": "LGV Sud Europe Atlantique",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/LGV_Sud_Europe_Atlantique",
     "accessed": "2026-12-08"
    },
    {
     "id": "an",
     "title": "Question 91994 (Assemblée nationale; line entering service 2 July 2017, Paris–Bordeaux 2h04)",
     "publisher": "Assemblée nationale",
     "url": "https://questions.assemblee-nationale.fr/dyn/14/questions/QANR5L14QE91994.pdf",
     "accessed": "2026-12-08"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "302 km new high-speed line Tours–Bordeaux built by concession; Paris–Bordeaux cut from 3h14 to 2h04",
    "sourceIds": [
     "an"
    ]
   },
   "engFacts": [
    {
     "text": "Investment €7.8bn excluding connections to the classic line; €3.8bn from the private partner",
     "sourceIds": [
      "an"
     ]
    },
    {
     "text": "Opened 2 July 2017, almost a month ahead of the contractual date",
     "sourceIds": [
      "an"
     ]
    },
    {
     "text": "Opening plan: 18.5 fastest TGV return trips a day Paris–Bordeaux, 33.5 with Île-de-France in total",
     "sourceIds": [
      "an"
     ]
    }
   ],
   "before": {
    "lineSpeedKmh": {
     "value": 220,
     "sourceIds": [
      "w"
     ],
     "note": "max TGV speed on the existing Tours–Bordeaux line"
    }
   },
   "after": {
    "lineSpeedKmh": {
     "value": 320,
     "sourceIds": [
      "w"
     ],
     "note": "max operating speed on the new line"
    }
   },
   "operatingSpeedSourceIds": [
    "w"
   ],
   "conflicts": [
    {
     "fields": [
      "journeyEffect.0.before"
     ],
     "text": "w: Paris–Bordeaux 3h00 (2007 table); an: 3h14 \"aujourd'hui\" (2016, before opening)",
     "sourceIds": [
      "w",
      "an"
     ]
    }
   ]
  },
  {
   "id": "stockholm_citybanan",
   "name": "Stockholm City Line (Citybanan)",
   "countries": [
    "SE"
   ],
   "corridors": [
    "copenhagen-stockholm",
    "oslo-stockholm"
   ],
   "section": {
    "from": "Tomteboda (Solna)",
    "to": "Stockholm Södra",
    "fromLatLon": [
     59.35,
     18.01
    ],
    "toLatLon": [
     59.31,
     18.06
    ],
    "km": 6,
    "kmSourceIds": [
     "tvc"
    ]
   },
   "type": "city_link",
   "designSpeedKmh": null,
   "operatingSpeedKmh": null,
   "milestones": [
    {
     "kind": "construction_start",
     "date": "2009-01-24",
     "sourceIds": [
      "wp-sv-cb"
     ]
    },
    {
     "kind": "opened",
     "date": "2017-07-10",
     "sourceIds": [
      "wsc"
     ]
    }
   ],
   "summary": "Twin-track commuter rail tunnel under central Stockholm with Stockholm City and Odenplan stations; revenue service began 10 July 2017.",
   "sources": [
    {
     "id": "wsc",
     "title": "Stockholm City Line",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Stockholm_City_Line",
     "accessed": "2026-12-08"
    },
    {
     "id": "tvc",
     "title": "Citybanan",
     "publisher": "Trafikverket",
     "url": "https://www.trafikverket.se/resa-och-trafik/jarnvag/sveriges-jarnvagsnat/citybanan/",
     "accessed": "2026-12-09"
    },
    {
     "id": "wp-sv-cb",
     "title": "Citybanan",
     "publisher": "Wikipedia (sv)",
     "url": "https://sv.wikipedia.org/wiki/Citybanan",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "A 6 km double-track commuter tunnel gave Stockholm's commuter trains their own tracks off the two-track Wasp's Waist",
    "sourceIds": [
     "tvc",
     "wsc"
    ]
   },
   "after": {
    "tracks": {
     "value": 2,
     "sourceIds": [
      "tvc"
     ],
     "note": "Citybanan tunnel, commuter trains only"
    },
    "route": {
     "value": "Citybanan tunnel via Odenplan and Stockholm City",
     "sourceIds": [
      "tvc"
     ]
    }
   },
   "engFacts": [
    {
     "text": "6 km tunnel from Tomteboda to Stockholm Södra with two new underground stations",
     "sourceIds": [
      "tvc"
     ]
    }
   ]
  },
  {
   "id": "nimes_montpellier_bypass",
   "name": "Nîmes–Montpellier bypass (CNM)",
   "localName": "Contournement Nîmes–Montpellier",
   "countries": [
    "FR"
   ],
   "corridors": [
    "lyon-barcelona",
    "barcelona-marseille"
   ],
   "section": {
    "from": "Manduel (Nîmes)",
    "to": "Lattes (Montpellier)",
    "fromLatLon": [
     43.77,
     4.46
    ],
    "toLatLon": [
     43.57,
     3.9
    ],
    "km": 60,
    "kmSourceIds": [
     "w"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": null,
   "operatingSpeedKmh": 220,
   "milestones": [
    {
     "kind": "partial_opening",
     "date": "2017-12-10",
     "sourceIds": [
      "w"
     ]
    },
    {
     "kind": "opened",
     "date": "2018-07-07",
     "sourceIds": [
      "w"
     ]
    }
   ],
   "plannedOpenings": [
    {
     "announced": "2012",
     "target": "2018-07",
     "sourceIds": [
      "w"
     ]
    }
   ],
   "slipYears": 0,
   "summary": "60 km mixed-traffic line: freight from 10 Dec 2017, passengers to Montpellier Sud de France from 7 July 2018; passenger speed 220 km/h for now.",
   "sources": [
    {
     "id": "w",
     "title": "Nîmes–Montpellier bypass",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/N%C3%AEmes%E2%80%93Montpellier_bypass",
     "accessed": "2026-12-08"
    },
    {
     "id": "an",
     "title": "Question 15 QOSD 902 (Assemblée nationale; commercial operation 10 Dec 2017)",
     "publisher": "Assemblée nationale",
     "url": "https://questions.assemblee-nationale.fr/dyn/15/questions/QANR5L15QOSD902.pdf",
     "accessed": "2026-12-08"
    },
    {
     "id": "pf",
     "title": "Contournement Nîmes-Montpellier (commissioning planned 2017)",
     "publisher": "Préfecture région Occitanie",
     "url": "https://www.prefectures-regions.gouv.fr/occitanie/Grands-dossiers/Contournement-Nimes-Montpellier",
     "accessed": "2026-12-08"
    },
    {
     "id": "cnm_rff_2012",
     "title": "RFF signe avec Oc'via le contrat de PPP du Contournement de Nîmes et Montpellier (dossier de presse, 28 June 2012)",
     "publisher": "RFF / Oc'via (hosted by EIB)",
     "url": "https://www.eib.org/files/press/dp-rff-ocvia-signature-ppp-cnm-28-06-2012.pdf",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "New 60 km mixed freight/high-speed line bypassing Nîmes and Montpellier, relieving the saturated classic line (230 trains/day)",
    "sourceIds": [
     "cnm_rff_2012"
    ]
   },
   "before": {
    "route": {
     "value": "classic line through Nîmes and Montpellier",
     "sourceIds": [
      "cnm_rff_2012"
     ],
     "note": "230 freight and passenger trains a day, near saturation (2012)"
    }
   },
   "after": {
    "lineSpeedKmh": {
     "value": 220,
     "sourceIds": [
      "cnm_rff_2012"
     ],
     "note": "high-speed trains 220 km/h then 300; freight 100-120 km/h (2012 plan)"
    }
   },
   "engFacts": [
    {
     "text": "80 km of new track: 60 km main line Manduel-Lattes, 10 km link to the Rhône right-bank line, 10 km of connections",
     "sourceIds": [
      "cnm_rff_2012"
     ]
    },
    {
     "text": "145 standard structures, 7 viaducts and a cut-and-cover at Manduel: one structure every 450 m",
     "sourceIds": [
      "cnm_rff_2012"
     ]
    },
    {
     "text": "Gradients kept gentle for freight; track raised at least 1.5 m above flood level",
     "sourceIds": [
      "cnm_rff_2012"
     ]
    }
   ],
   "operatingSpeedSourceIds": [
    "w"
   ]
  },
  {
   "id": "vde8_ebensfeld_erfurt",
   "name": "VDE 8.1 Ebensfeld–Erfurt",
   "localName": "VDE 8.1 Neubaustrecke Ebensfeld–Erfurt",
   "countries": [
    "DE"
   ],
   "corridors": [
    "munich-berlin"
   ],
   "section": {
    "from": "Ebensfeld",
    "to": "Erfurt",
    "fromLatLon": [
     50.08,
     10.99
    ],
    "toLatLon": [
     50.97,
     11.04
    ],
    "km": 107,
    "kmSourceIds": [
     "w-ne"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": 300,
   "operatingSpeedKmh": 300,
   "milestones": [
    {
     "kind": "construction_start",
     "date": "1996-04-16",
     "sourceIds": [
      "w-ne"
     ]
    },
    {
     "kind": "full_opening",
     "date": "2017-12-10",
     "sourceIds": [
      "w-ne"
     ]
    }
   ],
   "plannedOpenings": [
    {
     "announced": "1997-07",
     "target": "2004",
     "sourceIds": [
      "w-ne"
     ]
    },
    {
     "announced": "2000",
     "target": "2007",
     "sourceIds": [
      "w-ne"
     ]
    },
    {
     "announced": "2006-12",
     "target": "2016",
     "sourceIds": [
      "w-ne"
     ]
    },
    {
     "announced": "2008-05",
     "target": "2017",
     "sourceIds": [
      "w-ne"
     ]
    }
   ],
   "slipYears": 13,
   "journeyEffect": [
    {
     "pair": "Erfurt–Nuremberg",
     "before": "2:15",
     "after": "1:20",
     "sourceIds": [
      "w-ne"
     ],
     "sourceIdsBy": {
      "before": [
       "w-ne"
      ],
      "after": [
       "w-ne"
      ]
     }
    },
    {
     "pair": "Berlin–Munich, before the 10 Dec 2017 opening",
     "before": "6:00",
     "after": "3:45",
     "sourceIds": [
      "v_wiki_bm"
     ],
     "sourceIdsBy": {
      "before": [
       "v_wiki_bm"
      ],
      "after": [
       "v_wiki_bm"
      ]
     }
    }
   ],
   "summary": "107 km line with 22 tunnels (~41 km); construction began 1996, paused 1999-2002, opened 10 Dec 2017 completing the Berlin–Munich VDE 8.",
   "sources": [
    {
     "id": "w-ne",
     "title": "Nuremberg–Erfurt high-speed railway",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Nuremberg%E2%80%93Erfurt_high-speed_railway",
     "accessed": "2026-12-08"
    },
    {
     "id": "bt-spr",
     "title": "Ab Dezember: In vier Stunden mit der Bahn von München nach Berlin",
     "publisher": "Business Traveller",
     "url": "https://www.businesstraveller.com/mobil/zug/ab-dezember-in-vier-stunden-mit-der-bahn-von-muenchen-nach-berlin/",
     "accessed": "2026-12-08"
    },
    {
     "id": "db_vde8_etcs",
     "title": "VDE 8: Leit- und Sicherungstechnik und Signalgebung (ESTW und ETCS) brochure",
     "publisher": "Deutsche Bahn",
     "url": "https://www.deutschebahn.com/resource/blob/266112/b9202b36ea8599af981edfdbc4a6df77/VDE8_Broschuere_ETCS-data.pdf",
     "accessed": "2026-12-09"
    },
    {
     "id": "v_wiki_bm",
     "title": "Berlin–Munich high-speed railway",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Berlin%E2%80%93Munich_high-speed_railway",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "New 107 km line Ebensfeld–Erfurt through the Thuringian Forest, completing VDE 8 and cutting Munich–Berlin to about 4 hours.",
    "sourceIds": [
     "db_vde8_etcs",
     "w-ne"
    ]
   },
   "after": {
    "lineSpeedKmh": {
     "value": 300,
     "sourceIds": [
      "db_vde8_etcs"
     ],
     "note": "VDE 8 maximum"
    },
    "signalling": {
     "value": "ETCS Level 2 without signals (L2oS)",
     "sourceIds": [
      "db_vde8_etcs"
     ]
    }
   },
   "engFacts": [
    {
     "text": "22 tunnels totalling 41 km and 29 viaducts totalling about 12 km; longest bridge the 1,681 m Ilm Viaduct.",
     "sourceIds": [
      "w-ne"
     ]
    },
    {
     "text": "Whole VDE 8 Nuremberg–Erfurt–Leipzig/Halle–Berlin programme: about 500 km, investment almost EUR 10 billion.",
     "sourceIds": [
      "db_vde8_etcs"
     ]
    }
   ],
   "designSpeedSourceIds": [
    "w-ne"
   ],
   "operatingSpeedSourceIds": [
    "w-ne"
   ],
   "nameSourceIds": [
    "db_vde8_etcs"
   ],
   "localNameSourceIds": [
    "db_vde8_etcs"
   ],
   "conflicts": [
    {
     "fields": [
      "journeyEffect.0.before"
     ],
     "text": "w-ne: 2:15 and 3:00 in different passages",
     "sourceIds": [
      "w-ne"
     ]
    }
   ]
  },
  {
   "id": "kallidromo_othrys_tunnels",
   "name": "Tithorea–Domokos new alignment (Kallidromo and Othrys tunnels)",
   "countries": [
    "GR"
   ],
   "corridors": [
    "thessaloniki-athens"
   ],
   "section": {
    "from": "Tithorea",
    "to": "Domokos",
    "fromLatLon": [
     38.32,
     22.68
    ],
    "toLatLon": [
     39.1,
     22.3
    ],
    "km": 9,
    "kmSourceIds": [
     "yp"
    ]
   },
   "type": "tunnel",
   "designSpeedKmh": null,
   "operatingSpeedKmh": null,
   "milestones": [
    {
     "kind": "opened",
     "date": "2018-02",
     "sourceIds": [
      "tornos"
     ]
    }
   ],
   "summary": "New alignment with the ~9 km Kallidromo and ~6.4 km Othrys tunnels, replacing a slow single-track mountain route; opened early 2018.",
   "sources": [
    {
     "id": "yp",
     "title": "Othrys rail tunnel (6.4 km)",
     "publisher": "ypodomes.com",
     "url": "https://ypodomes.com/greece-s-railway-tunnels-equal-to-athens-metro-network-total-length/",
     "accessed": "2026-12-08"
    },
    {
     "id": "tornos",
     "title": "Longest Balkan railway tunnel opens in central Greece",
     "publisher": "Tornos News",
     "url": "https://www.tornosnews.gr/en/transport/30157-longest-balkan-railway-tunnel-opens-in-central-greece-video.html",
     "accessed": "2026-12-09"
    },
    {
     "id": "b33_piraeus_platy",
     "title": "Piraeus–Platy railway",
     "publisher": "Wikipedia (en)",
     "url": "https://en.wikipedia.org/wiki/Piraeus%E2%80%93Platy_railway",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "A new Tithorea–Domokos alignment through the twin-tube Kallidromo (9 km) and Othrys (6.4 km) tunnels",
    "sourceIds": [
     "yp"
    ]
   },
   "engFacts": [
    {
     "text": "Kallidromo is a 9 km twin-tube tunnel; first works began in 1997 and it was fully dug on 22 May 2013",
     "sourceIds": [
      "yp",
      "tornos"
     ]
    },
    {
     "text": "Othrys tunnel on Lianokladi–Domokos is 6.4 km, also twin-tube with one bore per direction",
     "sourceIds": [
      "yp"
     ]
    }
   ],
   "before": {
    "tracks": {
     "value": 1,
     "sourceIds": [
      "b33_piraeus_platy"
     ]
    }
   },
   "after": {
    "tracks": {
     "value": 2,
     "sourceIds": [
      "b33_piraeus_platy"
     ]
    }
   }
  },
  {
   "id": "copenhagen_ringsted",
   "name": "Copenhagen–Ringsted Line",
   "countries": [
    "DK"
   ],
   "corridors": [
    "hamburg-copenhagen"
   ],
   "section": {
    "from": "Ny Ellebjerg (Copenhagen)",
    "to": "Ringsted",
    "fromLatLon": [
     55.65,
     12.54
    ],
    "toLatLon": [
     55.44,
     11.79
    ],
    "km": 60,
    "kmSourceIds": [
     "copenh_wk3"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": 250,
   "operatingSpeedKmh": 200,
   "milestones": [
    {
     "kind": "opened",
     "date": "2019-05-31",
     "sourceIds": [
      "copenh_wk3"
     ]
    }
   ],
   "summary": "60 km double-track line via Køge Nord, inaugurated 31 May 2019; designed for 250 km/h, opened with 180 km/h running speed.",
   "sources": [
    {
     "id": "ts-vvm",
     "title": "Miljøredegørelse hæfte 5: Salbyvej, Ejby–Ringsted Station",
     "publisher": "Trafikstyrelsen / Banedanmark",
     "url": "https://www.banedanmark.dk/Borger/-/media/1DCD74BB40C247FDAB639B58C7DAE8FA.ashx",
     "accessed": "2026-12-09"
    },
    {
     "id": "copenh_wk3",
     "title": "Copenhagen–Ringsted Line",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Copenhagen%E2%80%93Ringsted_Line",
     "accessed": "2026-12-09"
    },
    {
     "id": "b33_wp_cph_fredericia",
     "title": "Copenhagen–Fredericia/Taulov Line",
     "publisher": "Wikipedia (en)",
     "url": "https://en.wikipedia.org/wiki/Copenhagen%E2%80%93Fredericia/Taulov_Line",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "New 60 km double-track line Copenhagen–Køge Nord–Ringsted built for 250 km/h, bypassing the busy Roskilde junction",
    "sourceIds": [
     "ts-vvm",
     "copenh_wk3"
    ]
   },
   "after": {
    "tracks": {
     "value": 2,
     "sourceIds": [
      "ts-vvm"
     ],
     "note": "double track per the planning environmental statement"
    },
    "route": {
     "value": "new line via Køge Nord along the motorways",
     "sourceIds": [
      "ts-vvm"
     ]
    },
    "lineSpeedKmh": {
     "value": 200,
     "sourceIds": [
      "copenh_wk3"
     ],
     "note": "current maximum line speed"
    },
    "electrification": {
     "value": "25 kV 50 Hz AC",
     "note": "infobox",
     "sourceIds": [
      "copenh_wk3"
     ]
    }
   },
   "engFacts": [
    {
     "text": "Route follows the Holbæk, Køge Bugt and West motorways out of Copenhagen to Fjællebro",
     "sourceIds": [
      "ts-vvm"
     ]
    }
   ],
   "designSpeedSourceIds": [
    "copenh_wk3"
   ],
   "operatingSpeedSourceIds": [
    "copenh_wk3"
   ],
   "before": {
    "electrification": {
     "value": "25 kV 50 Hz AC",
     "note": "old main line via Roskilde; infobox also gives AC system",
     "derived": true,
     "sourceIds": [
      "b33_wp_cph_fredericia"
     ]
    }
   }
  },
  {
   "id": "ceneri_base_tunnel",
   "name": "Ceneri Base Tunnel",
   "localName": "Ceneri-Basistunnel",
   "countries": [
    "CH"
   ],
   "corridors": [
    "zurich-milan"
   ],
   "section": {
    "from": "Vigana (Camorino)",
    "to": "Vezia",
    "fromLatLon": [
     46.16,
     9.0
    ],
    "toLatLon": [
     46.03,
     8.93
    ],
    "km": 15.4,
    "kmSourceIds": [
     "ceneri_wk6"
    ]
   },
   "type": "tunnel",
   "designSpeedKmh": 250,
   "operatingSpeedKmh": 200,
   "milestones": [
    {
     "kind": "opened",
     "date": "2020-09-04",
     "sourceIds": [
      "swissinfo"
     ]
    },
    {
     "kind": "full_opening",
     "date": "2020-12",
     "sourceIds": [
      "ceneri_wk6"
     ]
    }
   ],
   "plannedOpenings": [
    {
     "announced": "2010",
     "target": "2019-12",
     "sourceIds": [
      "nad10"
     ]
    },
    {
     "announced": "2015",
     "target": "2020-12",
     "sourceIds": [
      "moneycab",
      "nad17"
     ]
    }
   ],
   "slipYears": 1,
   "summary": "15.4 km twin-tube tunnel south of Bellinzona; start-up moved from Dec 2019 to Dec 2020 after contract-award appeals; inaugurated Sep 2020.",
   "sources": [
    {
     "id": "swissinfo",
     "title": "Ceneri Base Tunnel will be inaugurated in September 2020",
     "publisher": "swissinfo.ch",
     "url": "https://www.swissinfo.ch/eng/crossing-the-alps-_ceneri-base-tunnel-will-be-inaugurated-in-september-2020/45193004",
     "accessed": "2026-12-08"
    },
    {
     "id": "moneycab",
     "title": "Ceneri-Basistunnel wird erst im Dezember 2020 eroeffnet",
     "publisher": "Moneycab",
     "url": "https://www.moneycab.com/schweiz/ceneri-basistunnel-wird-erst-im-dezember-2020-eroeffnet/amp/",
     "accessed": "2026-12-08"
    },
    {
     "id": "nad17",
     "title": "NAD report, Apr 2017",
     "publisher": "Swiss Parliament, NEAT oversight delegation",
     "url": "https://www.parlament.ch/centers/documents/de/bericht-nad-2017-04-26-d.pdf",
     "accessed": "2026-12-08"
    },
    {
     "id": "nad10",
     "title": "NAD annual report 2010 (cites BAV NEAT-Standbericht 2010/II)",
     "publisher": "Swiss Parliament, NEAT oversight delegation",
     "url": "https://www.parlament.ch/centers/documents/de/jahresbericht-nad-2010-d.pdf",
     "accessed": "2026-12-08"
    },
    {
     "id": "cbt_factsheet",
     "title": "Projektkennzahlen Rohbau / Bahntechnik Ceneri-Basistunnel (Ceneri 2020 Faktenblatt, Aug 2019)",
     "publisher": "Swiss Federal Administration (admin.ch news service)",
     "url": "https://www.newsd.admin.ch/newsd/message/attachments/58201.pdf",
     "accessed": "2026-12-09"
    },
    {
     "id": "cbt_uvek_2020",
     "title": "Der Ceneri-Basistunnel ist eröffnet",
     "publisher": "UVEK (Swiss Federal Department of Transport)",
     "url": "https://www.uvek.admin.ch/de/der-ceneri-basistunnel-ist-eroeffnet",
     "accessed": "2026-12-09"
    },
    {
     "id": "ceneri_wk6",
     "title": "Ceneri Base Tunnel",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Ceneri_Base_Tunnel",
     "accessed": "2026-12-09"
    },
    {
     "id": "b33_wp_gotthard_railway",
     "title": "Gotthard railway",
     "publisher": "Wikipedia (en)",
     "url": "https://en.wikipedia.org/wiki/Gotthard_railway",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "15.4 km flat twin-tube base tunnel Camorino–Vezia under Monte Ceneri, completing the Gotthard flat route (NEAT)",
    "sourceIds": [
     "cbt_factsheet",
     "cbt_uvek_2020",
     "ceneri_wk6"
    ]
   },
   "after": {
    "tracks": {
     "value": 2,
     "sourceIds": [
      "cbt_factsheet",
      "ceneri_wk6"
     ],
     "note": "two single-track tubes (east 15.452 km, west 15.289 km)",
     "sourceIdsBy": {
      "value": [
       "ceneri_wk6"
      ],
      "note": [
       "cbt_factsheet",
       "ceneri_wk6"
      ]
     }
    },
    "signalling": {
     "value": "ETCS with Radio Block Centre",
     "sourceIds": [
      "cbt_factsheet"
     ],
     "note": "fact sheet lists ETCS stop markers and one RBC shared with Giubiasco"
    },
    "lineSpeedKmh": {
     "value": 200,
     "sourceIds": [
      "ceneri_wk6"
     ],
     "note": "passenger operating speed (technical 250, authorised 230)"
    },
    "electrification": {
     "value": "15 kV 16.7 Hz AC",
     "note": "infobox",
     "sourceIds": [
      "ceneri_wk6"
     ]
    }
   },
   "engFacts": [
    {
     "text": "48 cross-passages at 325 m spacing link two tubes normally 40 m apart; max rock cover 1,040 m",
     "sourceIds": [
      "cbt_factsheet"
     ]
    },
    {
     "text": "Mostly drill and blast: 37.49 km excavated by blasting vs 2.32 km by TBM; 7.9 Mt of rock removed",
     "sourceIds": [
      "cbt_factsheet"
     ]
    },
    {
     "text": "Max gradient in the tunnel 6.8 per mille; south portal Vezia 112.5 m higher than north portal Camorino",
     "sourceIds": [
      "cbt_factsheet"
     ]
    }
   ],
   "designSpeedSourceIds": [
    "ceneri_wk6"
   ],
   "operatingSpeedSourceIds": [
    "ceneri_wk6"
   ],
   "journeyEffect": [
    {
     "pair": "Locarno–Lugano",
     "before": "0:50",
     "after": "0:22",
     "sourceIds": [
      "ceneri_wk6"
     ],
     "sourceIdsBy": {
      "before": [
       "ceneri_wk6"
      ],
      "after": [
       "ceneri_wk6"
      ]
     }
    }
   ],
   "before": {
    "electrification": {
     "value": "15 kV 16.7 Hz AC",
     "note": "old Gotthard line over Monte Ceneri",
     "sourceIds": [
      "b33_wp_gotthard_railway"
     ]
    }
   }
  },
  {
   "id": "munich_lindau_electrification",
   "name": "Munich-Lindau electrification (Geltendorf-Lindau)",
   "localName": "Elektrifizierung Muenchen-Lindau",
   "countries": [
    "DE"
   ],
   "corridors": [
    "zurich-munich"
   ],
   "section": {
    "from": "Munich",
    "to": "Lindau",
    "fromLatLon": [
     48.14,
     11.56
    ],
    "toLatLon": [
     47.55,
     9.69
    ],
    "km": 197,
    "kmSourceIds": [
     "munich_wk6"
    ]
   },
   "type": "electrification",
   "designSpeedKmh": null,
   "operatingSpeedKmh": null,
   "milestones": [
    {
     "kind": "opened",
     "date": "2020-12-13",
     "sourceIds": [
      "rcn",
      "munich_wk5"
     ]
    }
   ],
   "journeyEffect": [
    {
     "pair": "Zürich–München",
     "before": "4:45",
     "after": "4:00",
     "sourceIds": [
      "sbbfact"
     ]
    }
   ],
   "summary": "Electrification of the Allgaeu line enabling electric ECE service Zurich-Munich from the 13 Dec 2020 timetable, operated with tilting ETR 610 trains.",
   "sources": [
    {
     "id": "bg",
     "title": "Munich-Zurich rail journey more attractive to business travellers",
     "publisher": "Business Traveller",
     "url": "https://www.businesstraveller.com/business-travel/2020/07/08/munich-zurich-rail-journey-more-attractive-to-business-travellers/",
     "accessed": "2026-12-08"
    },
    {
     "id": "rcn",
     "title": "Munich-Lindau line electric test program started",
     "publisher": "Railcolor News",
     "url": "https://railcolornews.com/2020/10/13/de-the-end-of-diesel-munich-lindau-line-electric-test-program-started/",
     "accessed": "2026-12-08"
    },
    {
     "id": "sbb",
     "title": "Astoro",
     "publisher": "SBB",
     "url": "https://www.sbb.ch/en/travel-information/services-on-train/our-trains/astoro.html",
     "accessed": "2026-12-08"
    },
    {
     "id": "sbbfact",
     "title": "Faktenblatt Zuerich Fahrplanwechsel 12/2020",
     "publisher": "SBB",
     "url": "https://www.bahnonline.ch/wp-content/uploads/2020/08/Faktenblatt-Zuerich-Fahrplanwechsel-12-2020_SBB-CFF-FFS_26-8-20.pdf",
     "accessed": "2026-12-08"
    },
    {
     "id": "munich_wk5",
     "title": "Munich–Lindau railway",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Munich%E2%80%93Lindau_railway",
     "accessed": "2026-12-09"
    },
    {
     "id": "munich_wk6",
     "title": "Ausbaustrecke München–Lindau",
     "publisher": "Wikipedia",
     "url": "https://de.wikipedia.org/wiki/Ausbaustrecke_M%C3%BCnchen%E2%80%93Lindau",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "before": {
    "lineSpeedKmh": {
     "value": 160,
     "sourceIds": [
      "munich_wk5"
     ],
     "note": "max speed on upgraded Buchloe–Lindau sections for tilting trains, from 2011",
     "stretch": "upgraded Buchloe–Lindau sections"
    },
    "electrification": {
     "value": "not electrified",
     "stretch": "Geltendorf–Lindau",
     "sourceIds": [
      "munich_wk5"
     ]
    }
   },
   "after": {
    "lineSpeedKmh": {
     "value": 160,
     "sourceIds": [
      "munich_wk6"
     ],
     "note": "max speed of ETR 610 tilting trains on the upgraded line",
     "stretch": "upgraded line"
    },
    "electrification": {
     "value": "15 kV 16.7 Hz AC",
     "note": "infobox Stromsystem",
     "sourceIds": [
      "munich_wk6"
     ]
    }
   },
   "summarySourceIds": [
    "munich_wk5",
    "munich_wk6"
   ]
  },
  {
   "id": "belgrade_novi_sad_hsr",
   "name": "Belgrade–Novi Sad high-speed railway",
   "countries": [
    "RS"
   ],
   "corridors": [
    "budapest-belgrade"
   ],
   "section": {
    "from": "Belgrade (Centre)",
    "to": "Novi Sad",
    "fromLatLon": [
     44.8,
     20.46
    ],
    "toLatLon": [
     45.26,
     19.84
    ],
    "km": 75,
    "kmSourceIds": [
     "wbb"
    ]
   },
   "type": "upgrade",
   "designSpeedKmh": 200,
   "operatingSpeedKmh": 200,
   "milestones": [
    {
     "kind": "opened",
     "date": "2022-03-19",
     "sourceIds": [
      "gs",
      "wbb"
     ]
    }
   ],
   "summary": "About 80 km, 200 km/h line, first part of the Serbia–Hungary railway; opened to traffic in March 2022 (19 March per one source).",
   "sources": [
    {
     "id": "gs",
     "title": "Belgrade–Novi Sad high-speed railway open to traffic",
     "publisher": "Government of Serbia",
     "url": "https://www.srbija.gov.rs/vest/en/186610/belgrade-novi-sad-high-speed-railway-open-to-traffic.php",
     "accessed": "2026-12-08"
    },
    {
     "id": "wbb",
     "title": "Budapest–Belgrade railway",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Budapest%E2%80%93Belgrade_railway",
     "accessed": "2026-12-08"
    },
    {
     "id": "sn",
     "title": "Serbia launches Belgrade–Novi Sad railway line after overhaul",
     "publisher": "SeeNews",
     "url": "https://seenews.com/news/serbia-launches-belgrade-novi-sad-railway-line-after-overhaul-777736",
     "accessed": "2026-12-08"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "The Belgrade–Novi Sad line was rebuilt for 200 km/h; the trip now takes 33 minutes",
    "sourceIds": [
     "gs",
     "wbb"
    ]
   },
   "after": {
    "lineSpeedKmh": {
     "value": 200,
     "sourceIds": [
      "wbb"
     ],
     "note": "design speed 'up to 200 km/h'"
    }
   },
   "engFacts": [
    {
     "text": "Belgrade–Stara Pazova (34.5 km) cost $350.1m, funded by a China Exim Bank loan",
     "sourceIds": [
      "wbb"
     ]
    },
    {
     "text": "Includes the new Čortanovci tunnel, construction started September 2017",
     "sourceIds": [
      "wbb"
     ]
    }
   ],
   "designSpeedSourceIds": [
    "wbb"
   ],
   "operatingSpeedSourceIds": [
    "wbb"
   ],
   "journeyEffect": [
    {
     "pair": "Belgrade–Novi Sad",
     "after": "0:33",
     "sourceIds": [
      "gs"
     ],
     "sourceIdsBy": {
      "after": [
       "gs"
      ]
     }
    }
   ]
  },
  {
   "id": "venta_banos_burgos_hsl",
   "name": "Venta de Baños–Burgos high-speed line",
   "countries": [
    "ES"
   ],
   "corridors": [
    "madrid-bilbao"
   ],
   "section": {
    "from": "Venta de Baños",
    "to": "Burgos Rosa de Lima",
    "fromLatLon": [
     41.93,
     -4.49
    ],
    "toLatLon": [
     42.34,
     -3.66
    ],
    "km": 86.5,
    "kmSourceIds": [
     "moncloa-bur"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": 350,
   "operatingSpeedKmh": null,
   "milestones": [
    {
     "kind": "opened",
     "date": "2022-07",
     "sourceIds": [
      "moncloa-bur",
      "v_wphsr"
     ]
    }
   ],
   "summary": "New standard-gauge section to Burgos, passenger services from 22 July 2022; design speed 350 km/h; operating speed not sourced.",
   "sources": [
    {
     "id": "moncloa-bur",
     "title": "Dossier LAV Venta de Baños–Burgos",
     "publisher": "La Moncloa",
     "url": "https://www.lamoncloa.gob.es/presidente/actividades/Documents/2022/210722_Dossier_LAV_Venta-Banos_Burgos.pdf",
     "accessed": "2026-12-08"
    },
    {
     "id": "v_wphsr",
     "title": "High-speed rail in Spain",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/High-speed_rail_in_Spain",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "86.5 km single-track standard-gauge high-speed line brought AVE trains to Burgos; Madrid-Burgos 1h33 with one stop",
    "sourceIds": [
     "moncloa-bur"
    ]
   },
   "after": {
    "tracks": {
     "value": 1,
     "sourceIds": [
      "moncloa-bur"
     ],
     "note": "single track, standard gauge"
    },
    "signalling": {
     "value": "ERTMS Level 2",
     "sourceIds": [
      "moncloa-bur"
     ]
    },
    "electrification": {
     "value": "electrified (voltage not stated)",
     "sourceIds": [
      "moncloa-bur"
     ]
    }
   },
   "engFacts": [
    {
     "text": "Twelve viaducts totalling 4.6 km; the longest, 1.3 km, crosses the Pisuerga river and the A-62 motorway",
     "sourceIds": [
      "moncloa-bur"
     ]
    },
    {
     "text": "Two tunnels totalling 1.3 km, the longest the 818 m Almendro tunnel; investment EUR 759m",
     "sourceIds": [
      "moncloa-bur"
     ]
    },
    {
     "text": "A gauge changer at Burgos station lets variable-gauge trains continue to the Basque Country on the classic line",
     "sourceIds": [
      "moncloa-bur"
     ]
    }
   ],
   "designSpeedSourceIds": [
    "moncloa-bur"
   ]
  },
  {
   "id": "wendlingen_ulm_nbs",
   "name": "Wendlingen–Ulm high-speed line",
   "localName": "Neubaustrecke Wendlingen–Ulm",
   "countries": [
    "DE"
   ],
   "corridors": [
    "stuttgart-munich"
   ],
   "section": {
    "from": "Wendlingen",
    "to": "Ulm",
    "fromLatLon": [
     48.67,
     9.37
    ],
    "toLatLon": [
     48.4,
     9.98
    ],
    "km": 59.6,
    "kmSourceIds": [
     "w-wu"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": null,
   "operatingSpeedKmh": 250,
   "milestones": [
    {
     "kind": "construction_start",
     "date": "2012-05-07",
     "sourceIds": [
      "w-wu"
     ]
    },
    {
     "kind": "full_opening",
     "date": "2022-12-09",
     "sourceIds": [
      "w-wu"
     ]
    }
   ],
   "journeyEffect": [
    {
     "pair": "Stuttgart–Ulm",
     "before": "0:54",
     "after": "0:28",
     "sourceIds": [
      "w-wu"
     ]
    }
   ],
   "summary": "About 60 km line for 250 km/h with 27 km of tunnels; max gradient 3.1% on open line; groundbreaking May 2012, opened 9 Dec 2022.",
   "sources": [
    {
     "id": "w-wu",
     "title": "Wendlingen–Ulm high-speed railway",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Wendlingen%E2%80%93Ulm_high-speed_railway",
     "accessed": "2026-12-08"
    },
    {
     "id": "wu_db_fs",
     "title": "Faktenblatt Neubaustrecke Wendlingen–Ulm: Schneller ans Ziel (Stand 12/2022)",
     "publisher": "Deutsche Bahn",
     "url": "https://www1.deutschebahn.com/resource/blob/9912054/5388f09c80a0a3249159057034ff099e/Faktenblatt_Neubaustrecke_Wendlingen-Ulm-data.pdf",
     "accessed": "2026-12-09"
    },
    {
     "id": "b33_wp_fils_valley",
     "title": "Fils Valley Railway",
     "publisher": "Wikipedia (en)",
     "url": "https://en.wikipedia.org/wiki/Fils_Valley_Railway",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "high",
   "whatChanged": {
    "text": "New 60 km 250 km/h line over the Swabian Jura, largely beside the A8; cuts Stuttgart–Ulm by about 15 minutes.",
    "sourceIds": [
     "wu_db_fs"
    ]
   },
   "after": {
    "lineSpeedKmh": {
     "value": 250,
     "sourceIds": [
      "wu_db_fs"
     ]
    },
    "electrification": {
     "value": "15 kV 16.7 Hz AC",
     "note": "infobox",
     "sourceIds": [
      "w-wu"
     ]
    }
   },
   "engFacts": [
    {
     "text": "12 tunnels with 61 km of tunnel tubes and 37 bridges; longest the 8,806 m Boßler Tunnel.",
     "sourceIds": [
      "wu_db_fs"
     ]
    },
    {
     "text": "Filstal Bridge: 485 m long and 85 m high, Germany's third-highest railway bridge, twin parallel decks over the A8.",
     "sourceIds": [
      "wu_db_fs"
     ]
    },
    {
     "text": "Climbs from 271 m at the Neckar bridge near Wendlingen to 746 m on the Alb plateau.",
     "sourceIds": [
      "wu_db_fs"
     ]
    }
   ],
   "operatingSpeedSourceIds": [
    "w-wu"
   ],
   "before": {
    "electrification": {
     "value": "15 kV 16.7 Hz AC",
     "note": "infobox of the old Fils Valley line",
     "sourceIds": [
      "b33_wp_fils_valley"
     ]
    }
   }
  },
  {
   "id": "follo_line",
   "name": "Follo Line (Oslo–Ski)",
   "countries": [
    "NO"
   ],
   "corridors": [
    "gothenburg-oslo"
   ],
   "section": {
    "from": "Oslo S",
    "to": "Ski",
    "fromLatLon": [
     59.91,
     10.75
    ],
    "toLatLon": [
     59.72,
     10.84
    ],
    "km": 22,
    "kmSourceIds": [
     "wfl"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": 250,
   "operatingSpeedKmh": null,
   "milestones": [
    {
     "kind": "opened",
     "date": "2022-12-11",
     "sourceIds": [
      "wfl"
     ]
    }
   ],
   "summary": "New double-track line with a 19 km tunnel from Oslo to Ski; opened 11 Dec 2022, about a year after the Dec 2021 target.",
   "sources": [
    {
     "id": "wfl",
     "title": "Follo Line",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Follo_Line",
     "accessed": "2026-12-08"
    },
    {
     "id": "fl_acc",
     "title": "Follo Line railway tunnels",
     "publisher": "Acciona",
     "url": "https://www.acciona.com/projects/follo-line-railway-tunnels",
     "accessed": "2026-12-09"
    },
    {
     "id": "fl_acc22",
     "title": "King of Norway inaugurates Follo Line project",
     "publisher": "Acciona",
     "url": "https://acciona.com/updates/articles/king-norway-inaugurates-follo-line-project-travelling-first-train-cover-route",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "An Oslo–Ski line built for 250 km/h, mostly in a twin-tube tunnel, that halved the journey from 22 to 11 minutes",
    "sourceIds": [
     "wfl",
     "fl_acc"
    ]
   },
   "after": {
    "lineSpeedKmh": {
     "value": 200,
     "sourceIds": [
      "wfl"
     ],
     "note": "permitted line speed Oslo–Ski"
    },
    "tracks": {
     "value": 2,
     "sourceIds": [
      "wfl"
     ]
    },
    "electrification": {
     "value": "15 kV 16.7 Hz AC",
     "sourceIds": [
      "wfl"
     ]
    }
   },
   "engFacts": [
    {
     "text": "Four double-shield TBMs, each 150 m long and 2,400 t, bored two separate 18.5 km tubes of 8.75 m inner diameter",
     "sourceIds": [
      "fl_acc"
     ]
    },
    {
     "text": "Tunnel boring was completed in February 2019",
     "sourceIds": [
      "fl_acc"
     ]
    }
   ],
   "designSpeedSourceIds": [
    "wfl"
   ],
   "journeyEffect": [
    {
     "pair": "Oslo–Ski",
     "before": "0:22",
     "after": "0:11",
     "sourceIds": [
      "wfl"
     ],
     "sourceIdsBy": {
      "before": [
       "wfl"
      ],
      "after": [
       "wfl"
      ]
     }
    }
   ],
   "before": {
    "tracks": {
     "value": 2,
     "note": "old Østfold Line",
     "sourceIds": [
      "wfl"
     ]
    },
    "electrification": {
     "value": "electrified",
     "note": "old Østfold Line; system not stated",
     "sourceIds": [
      "wfl"
     ]
    }
   }
  },
  {
   "id": "koralm",
   "name": "Koralm Railway incl. Koralm Tunnel",
   "localName": "Koralmbahn / Koralmtunnel",
   "countries": [
    "AT"
   ],
   "corridors": [
    "graz-venice"
   ],
   "section": {
    "from": "Graz",
    "to": "Klagenfurt",
    "fromLatLon": [
     47.07,
     15.42
    ],
    "toLatLon": [
     46.62,
     14.31
    ],
    "km": 130,
    "kmSourceIds": [
     "oebb"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": 250,
   "operatingSpeedKmh": 250,
   "milestones": [
    {
     "kind": "construction_start",
     "date": "2008",
     "sourceIds": [
      "v_wkr",
      "wikitun"
     ]
    },
    {
     "kind": "partial_opening",
     "date": "2023-12",
     "sourceIds": [
      "wko",
      "bka"
     ]
    },
    {
     "kind": "opened",
     "date": "2025-12-12",
     "sourceIds": [
      "wikitun"
     ]
    },
    {
     "kind": "full_opening",
     "date": "2025-12-14",
     "sourceIds": [
      "wikitun"
     ]
    }
   ],
   "plannedOpenings": [
    {
     "announced": "2004",
     "target": "2018",
     "sourceIds": [
      "rh25"
     ]
    },
    {
     "announced": "2012-03",
     "target": "2023-12",
     "sourceIds": [
      "rh25"
     ]
    },
    {
     "announced": "2018-04",
     "target": "2025-12",
     "sourceIds": [
      "rh25"
     ]
    },
    {
     "announced": "2023-04",
     "target": "2025-12",
     "sourceIds": [
      "rh25"
     ]
    }
   ],
   "slipYears": 7,
   "journeyEffect": [
    {
     "pair": "Graz–Klagenfurt",
     "before": "3:00",
     "after": "0:41",
     "sourceIds": [
      "v_wkr"
     ]
    },
    {
     "pair": "Wien–Klagenfurt",
     "before": "3:55",
     "after": "3:10",
     "sourceIds": [
      "v_wkr"
     ]
    }
   ],
   "summary": "130 km double-track line with 33 km Koralm Tunnel; 2004 contract target 2018, then 2023, then Dec 2025; Carinthian part Dec 2023, full line 12-14 Dec 2025.",
   "sources": [
    {
     "id": "wikitun",
     "title": "Koralm Tunnel",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Koralm_Tunnel",
     "accessed": "2026-12-08"
    },
    {
     "id": "wko",
     "title": "Koralmbahn: Wirtschaft begruesst Eroeffnung des Kaerntner Teils",
     "publisher": "WKO Kaernten",
     "url": "https://www.wko.at/ktn/news/koralmbahn-wirtschaft-begruesst-eroeffnung-des-kaerntner-teils",
     "accessed": "2026-12-08"
    },
    {
     "id": "bka",
     "title": "Teilstrecke der Koralmbahn in Kaernten eroeffnet",
     "publisher": "Bundeskanzleramt",
     "url": "https://www.bundeskanzleramt.gv.at/eu-aufbauplan/aktuelles/eu-aufbauplan-auf-schiene-teilstrecke-der-koralmbahn-in-kaernten-eroeffnet.html",
     "accessed": "2026-12-08"
    },
    {
     "id": "orf",
     "title": "Koralmtunnel oeffnet",
     "publisher": "ORF",
     "url": "https://orf.at/stories/3414206/",
     "accessed": "2026-12-08"
    },
    {
     "id": "oebb",
     "title": "The Koralm Railway",
     "publisher": "OeBB Infrastruktur",
     "url": "https://infrastruktur.oebb.at/en/projects-for-austria/railway-lines/southern-line-vienna-villach/koralm-railway",
     "accessed": "2026-12-08"
    },
    {
     "id": "oebbtt",
     "title": "Railjet auf der Koralmbahn / Fahrplanwechsel",
     "publisher": "OeBB",
     "url": "https://www.oebb.at/de/neuigkeiten/fahrplanwechsel",
     "accessed": "2026-12-08"
    },
    {
     "id": "rh25",
     "title": "Projekt Koralmbahn (Reihe Bund 2025/14), Table 1 and TZ 5; total cost forecast EUR 6.139bn",
     "publisher": "Austrian Court of Audit",
     "url": "https://rechnungshof.gv.at/rh/home/home/2025_14_Koralmbahn.pdf",
     "accessed": "2026-12-08"
    },
    {
     "id": "v_wkr",
     "title": "Koralm Railway",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Koralm_Railway",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "New double-track electrified high-speed line Graz–Klagenfurt with 32.9 km Koralm Tunnel; cuts fastest trip from about 3 h to 45 min",
    "sourceIds": [
     "rh25",
     "oebb"
    ]
   },
   "after": {
    "lineSpeedKmh": {
     "value": 250,
     "sourceIds": [
      "rh25"
     ]
    },
    "tracks": {
     "value": 2,
     "sourceIds": [
      "rh25"
     ]
    },
    "route": {
     "value": "Koralmbahn via Koralm Tunnel",
     "sourceIds": [
      "rh25"
     ]
    }
   },
   "engFacts": [
    {
     "text": "Koralm Tunnel: 32.9 km, two single-track tubes with cross passages every 500 m and a mid-tunnel emergency stop",
     "sourceIds": [
      "rh25"
     ]
    },
    {
     "text": "About 50 km of the line in tunnels, over 100 bridges",
     "sourceIds": [
      "oebb"
     ]
    },
    {
     "text": "Total cost forecast EUR 6.139bn; the tunnel alone EUR 2.783bn (45%)",
     "sourceIds": [
      "rh25"
     ]
    }
   ],
   "designSpeedSourceIds": [
    "rh25"
   ],
   "operatingSpeedSourceIds": [
    "v_wkr"
   ]
  },
  {
   "id": "gradistea_bridge",
   "name": "Grădiștea railway bridge (Bucharest–Giurgiu line)",
   "countries": [
    "RO"
   ],
   "corridors": [
    "bucharest-sofia"
   ],
   "section": {
    "from": "Bucharest Progresu",
    "to": "Giurgiu Nord",
    "fromLatLon": [
     44.39,
     26.1
    ],
    "toLatLon": [
     43.9,
     25.97
    ],
    "km": 12.02,
    "kmSourceIds": [
     "cfr"
    ]
   },
   "type": "bridge",
   "designSpeedKmh": null,
   "operatingSpeedKmh": 120,
   "milestones": [
    {
     "kind": "opened",
     "date": "2024-06-01",
     "sourceIds": [
      "pt",
      "agp"
     ]
    }
   ],
   "summary": "Rebuilt Argeș river bridge at Grădiștea, lost in the August 2005 flood; direct Bucharest–Giurgiu trains resumed on 1 June 2024.",
   "sources": [
    {
     "id": "pt",
     "title": "Noul pod feroviar de la Grădiștea, redeschis circulației pe 1 iunie 2024",
     "publisher": "Puterea",
     "url": "https://www.puterea.ro/noul-pod-feroviar-de-la-gradistea-redeschis-circulatiei-pe-1-iunie-2024-cat-dureaza-o-cursa-bucuresti-giurgiu/",
     "accessed": "2026-12-08"
    },
    {
     "id": "cfr",
     "title": "Press release: Grădiștea bridge event",
     "publisher": "CFR",
     "url": "https://cfr.ro/wp-content/uploads/2024/06/CP-event-Pod-Giurgiu_en.pdf",
     "accessed": "2026-12-08"
    },
    {
     "id": "agp",
     "title": "Reportaj: după 19 ani de la prăbușirea podului de la Grădiștea a fost reluată călătoria cu trenul",
     "publisher": "Agerpres",
     "url": "https://agerpres.ro/2024/06/01/reportaj-dupa-19-ani-de-la-prabusirea-podului-de-la-gradistea-a-fost-reluata-calatoria-cu-trenul-pe---1304931",
     "accessed": "2026-12-08"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "New Argeș bridge and 12 km rebuilt line Vidra–Comana, restoring the direct Bucharest–Giurgiu route instead of a detour via Videle",
    "sourceIds": [
     "cfr",
     "pt"
    ]
   },
   "before": {
    "route": {
     "value": "detour via Videle (~120 km instead of 70 km)",
     "sourceIds": [
      "pt"
     ]
    }
   },
   "after": {
    "route": {
     "value": "direct line via Vidra, Grădiștea and Comana",
     "sourceIds": [
      "cfr",
      "pt"
     ]
    },
    "lineSpeedKmh": {
     "value": 120,
     "sourceIds": [
      "pt"
     ],
     "note": "on the rehabilitated Vidra–Comana section; 100 km/h elsewhere"
    }
   },
   "engFacts": [
    {
     "text": "Main Argeș bridge with two access viaducts totals 1,362.10 m; new bridges also over the Sabar (two) and Neajlov",
     "sourceIds": [
      "cfr"
     ]
    },
    {
     "text": "EUR 120.07m action, 85% of eligible cost (EUR 102.06m) from the EU Connecting Europe Facility via the Cohesion Fund",
     "sourceIds": [
      "cfr"
     ]
    },
    {
     "text": "Ten further bridges and structures built to protect wildlife in Comana Natural Park; new Comana and Grădiștea stations",
     "sourceIds": [
      "cfr"
     ]
    }
   ],
   "operatingSpeedSourceIds": [
    "pt"
   ]
  },
  {
   "id": "riedbahn_generalsanierung",
   "name": "Riedbahn general renovation",
   "countries": [
    "DE"
   ],
   "corridors": [
    "frankfurt-basel"
   ],
   "section": {
    "from": "Frankfurt",
    "to": "Mannheim",
    "fromLatLon": [
     50.11,
     8.66
    ],
    "toLatLon": [
     49.48,
     8.47
    ],
    "km": 70,
    "kmSourceIds": [
     "db-ried"
    ]
   },
   "type": "upgrade",
   "designSpeedKmh": null,
   "operatingSpeedKmh": null,
   "milestones": [
    {
     "kind": "full_opening",
     "date": "2024-12-14",
     "sourceIds": [
      "db-ried"
     ]
    }
   ],
   "summary": "Five-month full closure of Frankfurt–Mannheim (about 111 track-km, 152 switches renewed); officially reopened 14 Dec 2024.",
   "sources": [
    {
     "id": "db-ried",
     "title": "Nach fünf Monaten Generalsanierung: DB nimmt Riedbahn zwischen Frankfurt/Main und Mannheim wieder in Betrieb",
     "publisher": "Deutsche Bahn",
     "url": "https://www.deutschebahn.com/de/presse/pressestart_zentrales_uebersicht/Nach-fuenf-Monaten-Generalsanierung-DB-nimmt-Riedbahn-zwischen-Frankfurt-Main-und-Mannheim-wieder-in-Betrieb--13195996",
     "accessed": "2026-12-08"
    },
    {
     "id": "riedba_wk1",
     "title": "Mannheim–Frankfurt railway",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Mannheim%E2%80%93Frankfurt_railway",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "high",
   "whatChanged": {
    "text": "Five-month full closure renewed track, switches, signals, catenary and 20 stations on the Frankfurt–Mannheim Riedbahn",
    "sourceIds": [
     "db-ried"
    ]
   },
   "after": {
    "signalling": {
     "value": "new interlockings; ETCS in stages",
     "sourceIds": [
      "db-ried"
     ],
     "note": "Mannheim-Waldhof–Biblis first; rest Q2 2025"
    },
    "lineSpeedKmh": {
     "value": 200,
     "note": "line maximum after the renovation, infobox",
     "sourceIds": [
      "riedba_wk1"
     ]
    }
   },
   "engFacts": [
    {
     "text": "Renewed 111 km of track, 152 switches, 619 signals and about 130 km of contact wire in five months",
     "sourceIds": [
      "db-ried"
     ]
    },
    {
     "text": "About 20,000 long-distance trains ran on diversion routes between 15 July and 8 Dec 2024",
     "sourceIds": [
      "db-ried"
     ]
    },
    {
     "text": "DB expects operational disruptions on the line to fall by up to 80%",
     "sourceIds": [
      "db-ried"
     ]
    }
   ],
   "before": {
    "lineSpeedKmh": {
     "value": 200,
     "sourceIds": [
      "riedba_wk1"
     ],
     "note": "max speed on a 15 km southern section (since 1998), before the 2024 renovation"
    }
   }
  },
  {
   "id": "varberg_tunnel",
   "name": "Varberg Tunnel and double track Varberg–Hamra",
   "countries": [
    "SE"
   ],
   "corridors": [
    "copenhagen-gothenburg"
   ],
   "section": {
    "from": "Varberg",
    "to": "Hamra",
    "fromLatLon": [
     57.11,
     12.25
    ],
    "toLatLon": [
     57.05,
     12.3
    ],
    "km": 9,
    "kmSourceIds": [
     "tvb"
    ]
   },
   "type": "tunnel",
   "designSpeedKmh": null,
   "operatingSpeedKmh": null,
   "milestones": [
    {
     "kind": "construction_start",
     "date": "2019",
     "sourceIds": [
      "tvb"
     ]
    },
    {
     "kind": "opened",
     "date": "2025-07-14",
     "sourceIds": [
      "tvn"
     ]
    }
   ],
   "plannedOpenings": [
    {
     "announced": "2025-02",
     "target": "2025-07",
     "sourceIds": [
      "tvs"
     ]
    }
   ],
   "slipYears": 0,
   "summary": "About 9 km of new double track with a rock and concrete tunnel under Varberg; trains started using it on 14 July 2025 after a delay from a December 2024 target.",
   "sources": [
    {
     "id": "tvb",
     "title": "The Varberg tunnel",
     "publisher": "Trafikverket",
     "url": "https://bransch.trafikverket.se/en/startpage/projects/Railway-construction-projects/The-Varberg-tunnel/",
     "accessed": "2026-12-08"
    },
    {
     "id": "tvn",
     "title": "Invigning av Varbergstunneln 13 juli",
     "publisher": "Trafikverket",
     "url": "https://www.trafikverket.se/vara-projekt/projekt-i-hallands-lan/varbergstunneln/nyheter-for-projekt-varbergstunneln/2025/invigning-av-varbergstunneln-13-juli/",
     "accessed": "2026-12-08"
    },
    {
     "id": "tvs",
     "title": "Ett tågstopp innan Varbergstunneln kan öppna",
     "publisher": "Trafikverket",
     "url": "https://www.trafikverket.se/vara-projekt/projekt-i-hallands-lan/varbergstunneln/nyheter-for-projekt-varbergstunneln/2025/ett-tagstopp-innan-varbergstunneln-kan-oppna/",
     "accessed": "2026-12-08"
    },
    {
     "id": "svt",
     "title": "Öppningen av Varbergstunneln försenas mer än ett halvår (Dec 2024 target, via search summary)",
     "publisher": "SVT",
     "url": "https://www.svt.se/nyheter/lokalt/halland/oppningen-av-varbergstunneln-forsenas-mer-an-ett-halva",
     "accessed": "2026-12-08"
    },
    {
     "id": "tvp",
     "title": "Varbergstunneln (project page)",
     "publisher": "Trafikverket",
     "url": "https://www.trafikverket.se/vara-projekt/projekt-i-hallands-lan/varbergstunneln/",
     "accessed": "2026-12-09"
    },
    {
     "id": "varb_info",
     "title": "Varbergstunneln informationsblad",
     "publisher": "Trafikverket",
     "url": "https://bransch.trafikverket.se/contentassets/a6d328b1b6b44c23a2861e760bd98c38/infomaterial/infoblad_a4_varbergstunneln_webb.pdf",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "Double track in a tunnel under central Varberg replaced the last single-track stretch of the West Coast Line in Halland",
    "sourceIds": [
     "varb_info",
     "tvp"
    ]
   },
   "before": {
    "tracks": {
     "value": 1,
     "sourceIds": [
      "varb_info"
     ],
     "note": "Varberg–Hamra the only single-track stretch left in Halland"
    },
    "route": {
     "value": "old surface line through central Varberg",
     "sourceIds": [
      "tvp"
     ]
    }
   },
   "after": {
    "tracks": {
     "value": 2,
     "sourceIds": [
      "tvb",
      "tvp"
     ]
    },
    "route": {
     "value": "tunnel under central Varberg, new station",
     "sourceIds": [
      "tvb",
      "tvp"
     ]
    }
   },
   "engFacts": [
    {
     "text": "About 2.8 km rock tunnel, plus about 300 m concrete tunnel and about 900 m open concrete trough",
     "sourceIds": [
      "tvb"
     ]
    },
    {
     "text": "Cost SEK 8.6 billion (2021 prices); ten level crossings replaced by bridges or underpasses",
     "sourceIds": [
      "tvp"
     ]
    },
    {
     "text": "Capacity through Varberg rises from six to up to ten trains per hour per direction",
     "sourceIds": [
      "tvp"
     ]
    }
   ]
  },
  {
   "id": "novi_sad_subotica_hsr",
   "name": "Novi Sad–Subotica high-speed railway",
   "countries": [
    "RS"
   ],
   "corridors": [
    "budapest-belgrade"
   ],
   "section": {
    "from": "Novi Sad",
    "to": "Subotica",
    "fromLatLon": [
     45.26,
     19.84
    ],
    "toLatLon": [
     46.1,
     19.67
    ],
    "km": 108.1,
    "kmSourceIds": [
     "ns_mgsi_2025"
    ]
   },
   "type": "upgrade",
   "designSpeedKmh": 200,
   "operatingSpeedKmh": 200,
   "milestones": [
    {
     "kind": "opened",
     "date": "2025-10-03",
     "sourceIds": [
      "tj"
     ]
    }
   ],
   "plannedOpenings": [
    {
     "announced": "2024-05",
     "target": "2024-07",
     "sourceIds": [
      "srb"
     ]
    }
   ],
   "slipYears": 1,
   "summary": "About 108.7 km section; in May 2024 the minister gave a 30 July 2024 completion date. Inaugurated 3 Oct 2025, regular service days later.",
   "sources": [
    {
     "id": "tj",
     "title": "Vučić: Belgrade–Budapest high-speed line to open to passenger traffic by early March",
     "publisher": "Tanjug",
     "url": "https://www.tanjug.rs/english/economy/196770/vucic-belgrade-budapest-high-speed-rail-line-to-be-opened-to-passenger-traffic-by-early-march/vest",
     "accessed": "2026-12-08"
    },
    {
     "id": "pd",
     "title": "Serbia launches regular train service on Chinese-built railway",
     "publisher": "People's Daily",
     "url": "https://en.people.cn/n3/2025/1009/c90000-20374426.html",
     "accessed": "2026-12-08"
    },
    {
     "id": "srb",
     "title": "Construction of fast railway Belgrade–Budapest essentially changing Serbia's appearance",
     "publisher": "Government of the Republic of Serbia",
     "url": "https://www.srbija.gov.rs/vest/en/224041/construction-of-fast-railway-belgrade-budapest-essentially-changing-serbias-appearance.php",
     "accessed": "2026-12-08"
    },
    {
     "id": "ns_mgsi_2025",
     "title": "Hungarian-Serbian railways project: Belgrade-Novi Sad-Subotica-Kelebija",
     "publisher": "Ministry of Construction, Transport and Infrastructure (Serbia)",
     "url": "https://mgsi.gov.rs/en/node/29240",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "Old single-track Novi Sad-Subotica line rebuilt and doubled for mixed traffic at up to 200 km/h",
    "sourceIds": [
     "ns_mgsi_2025"
    ]
   },
   "before": {
    "tracks": {
     "value": 1,
     "sourceIds": [
      "ns_mgsi_2025"
     ]
    }
   },
   "after": {
    "tracks": {
     "value": 2,
     "sourceIds": [
      "ns_mgsi_2025"
     ]
    },
    "lineSpeedKmh": {
     "value": 200,
     "sourceIds": [
      "ns_mgsi_2025"
     ],
     "note": "stated for the whole Belgrade-Kelebija route"
    }
   },
   "engFacts": [
    {
     "text": "Novi Sad-Subotica-border section 108.1 km; works began 1 Jul 2022; built by JV CRIC-CCCC",
     "sourceIds": [
      "ns_mgsi_2025"
     ]
    },
    {
     "text": "Cost USD 1.16bn, 85% loaned by China Exim Bank; supervision by DB Engineering & Consulting",
     "sourceIds": [
      "ns_mgsi_2025"
     ]
    }
   ],
   "designSpeedSourceIds": [
    "ns_mgsi_2025"
   ],
   "operatingSpeedSourceIds": [
    "tj"
   ],
   "journeyEffect": [
    {
     "pair": "Belgrade–Subotica",
     "after": "1:19",
     "sourceIds": [
      "pd"
     ],
     "sourceIdsBy": {
      "after": [
       "pd"
      ]
     }
    }
   ]
  },
  {
   "id": "marchegg_line_electrification",
   "name": "Marchegg line electrification and double-track (Stadlau-Marchegg)",
   "localName": "Ausbau Marchegger Ostbahn",
   "countries": [
    "AT",
    "SK"
   ],
   "corridors": [
    "vienna-bratislava"
   ],
   "section": {
    "from": "Wien Stadlau",
    "to": "Marchegg",
    "fromLatLon": [
     48.22,
     16.46
    ],
    "toLatLon": [
     48.28,
     16.91
    ],
    "km": 36,
    "kmSourceIds": [
     "v_dewiki_mo"
    ]
   },
   "type": "electrification",
   "designSpeedKmh": null,
   "operatingSpeedKmh": null,
   "milestones": [
    {
     "kind": "opened",
     "date": "2025-10-11",
     "sourceIds": [
      "v_dewiki_mo"
     ]
    }
   ],
   "summary": "Austrian 37 km section electrified and double-tracked; electric Vienna-Bratislava services resumed 11 Oct 2025 after the Slovak side was finished.",
   "sources": [
    {
     "id": "oebb",
     "title": "Ausbau Marchegger Ostbahn",
     "publisher": "OeBB Infrastruktur",
     "url": "https://infrastruktur.oebb.at/en/projects-for-austria/railway-lines/greater-vienna/ausbau-marchegger-ostbahn",
     "accessed": "2026-12-08"
    },
    {
     "id": "mo_noe",
     "title": "NÖ Bahnhistorie seit den 1990er Jahren",
     "publisher": "Land Niederösterreich",
     "url": "https://www.noe.gv.at/noe/Bahninfrastruktur/Bahnhistorie.html",
     "accessed": "2026-12-09"
    },
    {
     "id": "v_dewiki_mo",
     "title": "Marchegger Ostbahn",
     "publisher": "Wikipedia (de)",
     "url": "https://de.wikipedia.org/wiki/Marchegger_Ostbahn",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "About 36 km Wien Stadlau–Marchegg line double-tracked and electrified; nine modern stations, no level crossings in Lower Austria.",
    "sourceIds": [
     "oebb",
     "mo_noe",
     "v_dewiki_mo"
    ]
   },
   "after": {
    "tracks": {
     "value": 2,
     "sourceIds": [
      "mo_noe"
     ],
     "note": "Stadlau–Marchegg double-track throughout since 2025"
    },
    "electrification": {
     "value": "electrified (system not stated)",
     "sourceIds": [
      "oebb",
      "mo_noe"
     ],
     "note": "incl. Marchegg–Devínska Nová Ves border section"
    }
   },
   "engFacts": [
    {
     "text": "All level crossings on the Lower Austrian section replaced by underpasses and bridges.",
     "sourceIds": [
      "oebb"
     ]
    }
   ],
   "before": {
    "tracks": {
     "value": 1,
     "note": "line reduced to single track before the upgrade",
     "sourceIds": [
      "v_dewiki_mo"
     ]
    },
    "electrification": {
     "value": "not electrified",
     "note": "implied by the electrification date and diesel units replaced",
     "derived": true,
     "sourceIds": [
      "v_dewiki_mo"
     ]
    }
   }
  },
  {
   "id": "dresdner_bahn_berlin_blankenfelde",
   "name": "Dresdner Bahn Berlin Südkreuz–Blankenfelde",
   "countries": [
    "DE"
   ],
   "corridors": [
    "berlin-dresden"
   ],
   "section": {
    "from": "Berlin Südkreuz",
    "to": "Blankenfelde",
    "fromLatLon": [
     52.48,
     13.37
    ],
    "toLatLon": [
     52.32,
     13.4
    ],
    "km": 16,
    "kmSourceIds": [
     "db-dre"
    ]
   },
   "type": "upgrade",
   "designSpeedKmh": 200,
   "operatingSpeedKmh": 200,
   "milestones": [
    {
     "kind": "full_opening",
     "date": "2025-12-14",
     "sourceIds": [
      "db-dre"
     ]
    }
   ],
   "journeyEffect": [
    {
     "pair": "Berlin Hbf–BER Airport (FEX)",
     "before": "0:39",
     "after": "0:23",
     "sourceIds": [
      "db-dre"
     ]
    }
   ],
   "summary": "16 km of two new electrified long-distance tracks opened 14 Dec 2025; 160 km/h in Berlin, 200 km/h beyond the city boundary; rest of line not yet upgraded.",
   "sources": [
    {
     "id": "db-dre",
     "title": "DB eröffnet modernisierte Dresdner Bahn pünktlich zum Fahrplanwechsel",
     "publisher": "Deutsche Bahn",
     "url": "https://www.deutschebahn.com/de/presse/pressestart_zentrales_uebersicht/DB-eroeffnet-modernisierte-Dresdner-Bahn-13697312",
     "accessed": "2026-12-08"
    }
   ],
   "confidence": "high",
   "after": {
    "tracks": {
     "value": 2,
     "sourceIds": [
      "db-dre"
     ],
     "note": "new long-distance tracks, beside the existing S-Bahn"
    },
    "lineSpeedKmh": {
     "value": 200,
     "sourceIds": [
      "db-dre"
     ],
     "note": "160 km/h in Berlin; 200 km/h from the state border"
    },
    "signalling": {
     "value": "electronic interlocking",
     "sourceIds": [
      "db-dre"
     ]
    }
   },
   "engFacts": [
    {
     "text": "All nine level crossings were replaced by rail or road overpasses",
     "sourceIds": [
      "db-dre"
     ]
    },
    {
     "text": "Cost about €1.1bn; construction officially began 5 Feb 2019 on a line first opened in 1875",
     "sourceIds": [
      "db-dre"
     ]
    }
   ],
   "summarySourceIds": [
    "db-dre"
   ],
   "designSpeedSourceIds": [
    "db-dre"
   ],
   "operatingSpeedSourceIds": [
    "db-dre"
   ],
   "conflicts": [
    {
     "fields": [
      "journeyEffect.0.before"
     ],
     "text": "db-dre: 0:39 and 0:38 in different passages",
     "sourceIds": [
      "db-dre"
     ]
    }
   ]
  },
  {
   "id": "hamburg_berlin_generalsanierung",
   "name": "Hamburg–Berlin general renovation",
   "countries": [
    "DE"
   ],
   "corridors": [
    "hamburg-berlin"
   ],
   "section": {
    "from": "Hamburg",
    "to": "Berlin",
    "fromLatLon": [
     53.55,
     10.01
    ],
    "toLatLon": [
     52.52,
     13.37
    ],
    "km": 287,
    "kmSourceIds": [
     "hambur_wk4"
    ]
   },
   "type": "upgrade",
   "designSpeedKmh": null,
   "operatingSpeedKmh": null,
   "milestones": [
    {
     "kind": "construction_start",
     "date": "2025-08-01",
     "sourceIds": [
      "zdf-hh"
     ]
    },
    {
     "kind": "partial_opening",
     "date": "2026-05-15",
     "sourceIds": [
      "w-bh"
     ]
    },
    {
     "kind": "full_opening",
     "date": "2026-06-14",
     "sourceIds": [
      "zdf-hh"
     ]
    }
   ],
   "summary": "Full closure from 1 Aug 2025; Hamburg–Hagenow reopened 15 May 2026, whole line 14 June 2026, six weeks after the original 30 Apr 2026 target.",
   "sources": [
    {
     "id": "zdf-hh",
     "title": "Bahnstrecke Berlin-Hamburg wieder freigegeben",
     "publisher": "ZDFheute",
     "url": "https://www.zdfheute.de/wirtschaft/bahnstrecke-berlin-hamburg-freigegeben-100.html",
     "accessed": "2026-12-08"
    },
    {
     "id": "w-bh",
     "title": "Berlin–Hamburg line",
     "publisher": "Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Berlin-Hamburg_line",
     "accessed": "2026-12-08"
    },
    {
     "id": "db-hb26",
     "title": "Bahnstrecke Hamburg – Berlin nach Korridorsanierung wieder in Betrieb",
     "publisher": "Deutsche Bahn",
     "url": "https://www.deutschebahn.com/de/presse/pressestart_zentrales_uebersicht/Bahnstrecke-Hamburg-Berlin-nach-Korridorsanierung-wieder-in-Betrieb-13949376",
     "accessed": "2026-12-09"
    },
    {
     "id": "db-hb26n",
     "title": "Nach Korridorsanierung: DB nimmt Nordabschnitt der Strecke Hamburg – Berlin wieder in Betrieb",
     "publisher": "Deutsche Bahn",
     "url": "https://www.deutschebahn.com/de/presse/pressestart_zentrales_uebersicht/Nach-Korridorsanierung-DB-nimmt-Nordabschnitt-der-Strecke-Hamburg-Berlin-wieder-in-Betrieb-13880542",
     "accessed": "2026-12-09"
    },
    {
     "id": "hambur_wk4",
     "title": "Bahnstrecke Berlin–Hamburg",
     "publisher": "Wikipedia",
     "url": "https://de.wikipedia.org/wiki/Bahnstrecke_Berlin%E2%80%93Hamburg",
     "accessed": "2026-12-09"
    }
   ],
   "confidence": "high",
   "whatChanged": {
    "text": "Full-closure corridor renewal of the 278 km Hamburg–Berlin line: 165 km new track, 249 switches, 28 stations, ETCS-ready",
    "sourceIds": [
     "db-hb26"
    ]
   },
   "after": {
    "signalling": {
     "value": "interlockings prepared for ETCS (not yet fitted)",
     "sourceIds": [
      "db-hb26"
     ]
    }
   },
   "engFacts": [
    {
     "text": "165 km of new track and 249 new switches laid during the closure",
     "sourceIds": [
      "db-hb26"
     ]
    },
    {
     "text": "Line carries about 470 long-distance, regional and freight train runs a day",
     "sourceIds": [
      "db-hb26"
     ]
    }
   ],
   "before": {
    "lineSpeedKmh": {
     "value": 230,
     "sourceIds": [
      "hambur_wk4"
     ],
     "note": "max speed before the general renovation"
    }
   },
   "journeyEffect": [
    {
     "pair": "Hamburg–Berlin (before derived: 1:47 − 0:02)",
     "before": "1:45",
     "after": "1:47",
     "sourceIds": [
      "hambur_wk4"
     ],
     "sourceIdsBy": {
      "after": [
       "hambur_wk4"
      ],
      "before": [
       "hambur_wk4"
      ]
     },
     "note": "shortest scheduled time; after value minus the quoted lengthening"
    }
   ]
  },
  {
   "id": "halkali_kapikule_cerkezkoy_kapikule",
   "name": "Halkalı–Kapıkule railway: Çerkezköy–Kapıkule section",
   "countries": [
    "TR"
   ],
   "corridors": [
    "sofia-istanbul"
   ],
   "section": {
    "from": "Çerkezköy",
    "to": "Kapıkule",
    "fromLatLon": [
     41.29,
     28.0
    ],
    "toLatLon": [
     41.72,
     26.36
    ],
    "km": 153,
    "kmSourceIds": [
     "ts"
    ]
   },
   "type": "new_hsl",
   "designSpeedKmh": 200,
   "operatingSpeedKmh": null,
   "milestones": [
    {
     "kind": "construction_start",
     "date": "2019-09-25",
     "sourceIds": [
      "dsb",
      "rgh"
     ]
    },
    {
     "kind": "partial_opening",
     "date": "2026-10-09",
     "sourceIds": [
      "ts"
     ]
    }
   ],
   "plannedOpenings": [
    {
     "announced": "2020-08",
     "target": "2022",
     "sourceIds": [
      "rgh"
     ]
    },
    {
     "announced": "2024-02",
     "target": "2025",
     "sourceIds": [
      "ipa"
     ]
    }
   ],
   "slipYears": 4,
   "summary": "153 km double-track 200 km/h section opened 9 Oct 2026; Halkalı–Çerkezköy part still under construction. Targets of 2024 and 2025 were missed.",
   "sources": [
    {
     "id": "bta",
     "title": "President Erdogan inaugurates new Bulgaria-bound railway section",
     "publisher": "BTA",
     "url": "https://www.bta.bg/en/news/balkans/1221624-president-erdogan-inaugurates-new-bulgaria-bound-railway-section",
     "accessed": "2026-12-08"
    },
    {
     "id": "ts",
     "title": "Türkiye opens Çerkezköy–Kapıkule high-speed rail line",
     "publisher": "Türkiye Today",
     "url": "https://www.turkiyetoday.com/lifestyle/turkiye-opens-cerkezkoy-kapikule-high-speed-rail-line-linking-europe-3229981",
     "accessed": "2026-12-08"
    },
    {
     "id": "rgh",
     "title": "Halkalı–Kapıkule railway line project",
     "publisher": "Railway Technology",
     "url": "https://www.railway-technology.com/projects/halkali-kapikule-railway-line-project/",
     "accessed": "2026-12-08"
    },
    {
     "id": "ipa",
     "title": "Halkalı–Kapıkule Çerkezköy–Kapıkule construction project",
     "publisher": "Turkish Ministry (IPA)",
     "url": "https://ipa.uab.gov.tr/en/halkali-kapikule-demiryolu-hatti-cerkezkoy-kapikule-kesimi-insasi-projesi",
     "accessed": "2026-12-08"
    },
    {
     "id": "dsb",
     "title": "Halkalı–Kapıkule railway line project symbolizes Turkey's connection with EU",
     "publisher": "Daily Sabah",
     "url": "https://www.dailysabah.com/business/2019/09/26/halkali-kapikule-railway-line-project-symbolizes-turkeys-connection-with-eu/amp",
     "accessed": "2026-12-08"
    }
   ],
   "confidence": "medium",
   "whatChanged": {
    "text": "New 153 km double-track electrified 200 km/h line Çerkezköy–Kapıkule to the Bulgarian border; Istanbul–border ~4h to ~1.5h",
    "sourceIds": [
     "ts"
    ]
   },
   "after": {
    "lineSpeedKmh": {
     "value": 200,
     "sourceIds": [
      "ts"
     ],
     "note": "design speed"
    },
    "tracks": {
     "value": 2,
     "sourceIds": [
      "ts"
     ]
    },
    "electrification": {
     "value": "electrified (voltage not stated)",
     "sourceIds": [
      "ts"
     ]
    },
    "signalling": {
     "value": "Level 1",
     "sourceIds": [
      "ts"
     ],
     "note": "source says 'Level 1' without naming the system"
    }
   },
   "sections": [
    {
     "from": "Çerkezköy",
     "to": "Kapıkule",
     "fromLatLon": [
      41.29,
      28.0
     ],
     "toLatLon": [
      41.72,
      26.36
     ],
     "km": 153,
     "opened": "2026-10-09",
     "sourceIds": [
      "ts"
     ]
    }
   ],
   "engFacts": [
    {
     "text": "EU contributed EUR 275m: the largest project to date under Türkiye–EU financial cooperation",
     "sourceIds": [
      "ts"
     ]
    },
    {
     "text": "Kapıkule border station enlarged from 253,000 to 660,000 m2 and from 23 to 42 tracks",
     "sourceIds": [
      "ts"
     ]
    }
   ],
   "designSpeedSourceIds": [
    "dsb"
   ]
  },
  {
   "id": "rastatt_tunnel",
   "name": "Rastatt Tunnel",
   "countries": [
    "DE"
   ],
   "corridors": [
    "frankfurt-basel"
   ],
   "section": {
    "from": "Karlsruhe",
    "to": "Rastatt-Süd",
    "fromLatLon": [
     49.01,
     8.4
    ],
    "toLatLon": [
     48.84,
     8.21
    ],
    "km": 16,
    "kmSourceIds": [
     "db-ras"
    ]
   },
   "type": "tunnel",
   "designSpeedKmh": 250,
   "operatingSpeedKmh": 250,
   "milestones": [
    {
     "kind": "construction_start",
     "date": "2016",
     "sourceIds": [
      "db-ras"
     ]
    },
    {
     "kind": "opened",
     "date": "2026-12-04",
     "sourceIds": [
      "db-ras"
     ]
    }
   ],
   "summary": "4.27 km twin-tube tunnel in a ~16 km new section; an Aug 2017 collapse added about four years; opened 4 Dec 2026, trains scheduled from 13 Dec.",
   "sources": [
    {
     "id": "db-ras",
     "title": "Mit 250 km/h unter der Erde: Ab dem 13. Dezember rollen Züge durch den neuen Tunnel Rastatt",
     "publisher": "Deutsche Bahn",
     "url": "https://www.deutschebahn.com/de/presse/pressestart_zentrales_uebersicht/Mit-250-km-h-unter-der-Erde-Ab-dem-13-Dezember-rollen-Zuege-durch-den-neuen-Tunnel-Rastatt-14108448",
     "accessed": "2026-12-08"
    }
   ],
   "confidence": "high",
   "whatChanged": {
    "text": "4.27 km twin-tube tunnel in a 16 km new section; Karlsruhe–Offenburg now four-track, with room above for regional trains",
    "sourceIds": [
     "db-ras"
    ]
   },
   "after": {
    "lineSpeedKmh": {
     "value": 250,
     "sourceIds": [
      "db-ras"
     ]
    },
    "tracks": {
     "value": 4,
     "sourceIds": [
      "db-ras"
     ],
     "note": "Karlsruhe–Offenburg continuously four-track"
    },
    "signalling": {
     "value": "ETCS",
     "sourceIds": [
      "db-ras"
     ]
    }
   },
   "engFacts": [
    {
     "text": "Tunnel is 4,270 m long, in two single-track tubes",
     "sourceIds": [
      "db-ras"
     ]
    },
    {
     "text": "A collapse at the east tube on 12 Aug 2017 added about four years; originally due end of 2022",
     "sourceIds": [
      "db-ras"
     ]
    }
   ],
   "designSpeedSourceIds": [
    "db-ras"
   ],
   "operatingSpeedSourceIds": [
    "db-ras"
   ]
  }
 ]
};
