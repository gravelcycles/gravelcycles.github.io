// Hubs line write-ups (owner, 23 Dec 2026): "Why it’s slow" (slowWhy) and "Projects to make it faster" (fasterWhy)
// for each corridor that has a sourced paragraph, each { text, refs: [source ids] } ("[n]" in the text cites
// refs[n-1]); fasterWhy may name projects (ids with an effect on the corridor). Corridors without a paragraph are
// absent. Loaded by hubs-app.js only when a line panel first opens. Source ids resolve in PROJECT_FACT_SOURCES,
// then CORRIDOR_FACT_SOURCES (hubs-data.js), then WRITEUP_SOURCES (sources only write-ups cite, no id shared with
// hubs-data.js). Written by the fact-check tools (docs/hubs/research/factcheck-2026-12-23/tools).
export const WRITEUPS = {
 "rome-naples": {
  "slowWhy": {
   "text": "The Rome–Naples high-speed line was designed for 300 km/h, with a minimum curve radius of 5,450 m and a maximum gradient of 21 per mille [1]. It runs under ERTMS/ETCS Level 2 on 2x25 kV AC, but just after Napoli Afragola trains return to 3,000 V DC and conventional cab signalling for the run into Napoli Centrale [1]. At the Rome end the high-speed alignment begins near Roma Prenestina, about 4.5 km from Roma Termini, and the change to 25 kV AC is a few kilometres further out at Salone [1]. The three interconnections with the Rome–Cassino–Naples line can be used at 160 km/h [1].",
   "refs": [
    "c1-it-roma-napoli-av"
   ]
  }
 },
 "florence-rome": {
  "slowWhy": {
   "text": "The line's minimum curve radius of 3,000 m allows an operating speed of 250 km/h [1]. It is electrified at 3 kV DC [2]; re-electrification at 25 kV AC was proposed in the past but has been abandoned [1]. A planned increase to 275 km/h on the Arezzo–Rovezzano section was not carried out, and trials aimed at 275 km/h did not give satisfactory results [2]. The line and the old Florence–Rome line form one four-track system with ten interconnections, whose switches can be taken on the diverging route at up to 100 km/h [2].",
   "refs": [
    "c1-en-florence-rome-hsr",
    "fc4-it-firenze-roma-dd"
   ]
  },
  "fasterWhy": {
   "text": "ETCS Level 2 signalling, the first phase of the plan to bring the line to high-speed/high-capacity standards, was brought into service in stages, and the last section, from Orvieto south to Settebagni, was completed on 12 April 2026 [1][2]. Raising the maximum speed from 250 km/h to 270 or 280 km/h has been proposed [1]. In Florence, a new tunnel of about 7 km is being built from the Castello and Rifredi area to near Campo di Marte, with a new underground through station at Belfiore, to take long-distance fast trains off the city's surface lines [3]. Works on the tunnel and station started on 15 May 2023 [3].",
   "refs": [
    "c1-en-florence-rome-hsr",
    "fc4-it-firenze-roma-dd",
    "fc4-it-firenze-belfiore"
   ],
   "projects": []
  }
 },
 "bologna-florence": {
  "slowWhy": {
   "text": "The line is electrified at 25 kV AC only between Bologna San Ruffillo and Firenze Castello; the terminal approach sections and the interconnections are fed at 3 kV DC [1]. Its southern end is at Firenze Santa Maria Novella [2], a terminus where the tracks end at the station building [3]. The high-speed through tunnel under Florence is still under construction [1].",
   "refs": [
    "c1-it-bologna-firenze-av",
    "c1-en-bologna-florence-hsr",
    "fc4-it-firenze-smn"
   ]
  },
  "fasterWhy": {
   "text": "A new high-speed line of about 7 km is being built under Florence in two parallel tunnels, on average about 20 m deep, running from between Firenze Castello and Firenze Rifredi in the north to near Firenze Campo di Marte in the south [1]. It includes Firenze Belfiore, a new underground through station, and is meant to take long-distance fast trains off the city's surface lines [1]. Works started on 15 May 2023, and the two tunnel boring machines reached the Belfiore station cavern on 3 July 2026 [1].",
   "refs": [
    "fc4-it-firenze-belfiore"
   ],
   "projects": []
  }
 },
 "milan-bologna": {
  "slowWhy": {
   "text": "The line is electrified at 25 kV AC except between Milano Centrale and Melegnano (about 23 km) and between Castelfranco Est and Bologna Centrale (about 18 km), which are fed at 3 kV DC [1]. From Milano Centrale, trains for Bologna use the Milan belt railway or sometimes the Genoa line to Lambrate and Rogoredo, where the high-speed line leaves the conventional line [2]. Around Modena, urban planning constraints forced a tighter minimum curve radius of 3,450 m, which limited the maximum speed there, given as 240 km/h [2] and as between 240 and 260 km/h [1]. Shortly before Santa Viola, near Bologna, the ERTMS signalling changes to the traditional Italian system [2].",
   "refs": [
    "fc4-it-milano-bologna-av",
    "c1-en-milan-bologna-hsr"
   ]
  },
  "fasterWhy": {
   "text": "A project to raise the outer rails on the Modena curves, so that trains can take them at higher speed, is under study [1]. In 2017, high-speed type overhead line supports were installed on the Reggio Emilia–Modena section, allowing the speed on the Modena section to be raised from 250 to 270 km/h [1].",
   "refs": [
    "fc4-it-milano-bologna-av"
   ],
   "projects": []
  }
 },
 "turin-milan": {
  "slowWhy": {
   "text": "The high-speed alignment covers 127 km between the former Stura junction, in Settimo Torinese, and Milano Certosa [1]. Between Torino Porta Nuova and Torino Stura, and between Milano Certosa and Milano Centrale, trains share the double track of the old line [1]. The high-speed section is fed at 2×25 kV AC from the former Stura junction to Rho Fiera, and the remaining sections at 3 kV DC [1].",
   "refs": [
    "fc4-it-torino-milano-av"
   ]
  }
 },
 "milan-genoa": {
  "slowWhy": {
   "text": "Between Tortona and Genoa trains cross the Apennines on the Succursale dei Giovi, which still climbs at 17‰ with 600 m curve radii; the original, more tortuous Giovi line climbs at 35‰ [1]. Freight also uses the Succursale, with limits on train speed, length and type [1]. The Milan–Genoa line carries heavy freight, commuter and tourist traffic, especially in its northern part [2], and its Voghera–Tortona section is shared with the Alessandria–Piacenza line [2].",
   "refs": [
    "c1-it-succursale-giovi",
    "c1-it-milano-genova"
   ]
  },
  "fasterWhy": {
   "text": "The Terzo Valico is a new 53 km line between Tortona and Genoa, given as having 37 km [1] and 36 km [2] in tunnel. Its main work is the Valico tunnel of about 27 km, which will become Italy's longest rail tunnel [1]. Trains are planned to reach 250 km/h [1], and the Genoa–Milan journey is given as one hour [1] and as 50 minutes [2]. A first 8.5 km section, between Tortona and the junction for Pozzolo Formigaro and Novi Ligure, opened on 12 January 2024 [1].",
   "refs": [
    "c1-it-terzo-valico",
    "fc4-en-tortona-genoa-hsr"
   ],
   "projects": [
    "terzo_valico"
   ]
  }
 },
 "milan-verona": {
  "slowWhy": {
   "text": "The high-speed line is open only between Milano Lambrate and Brescia, and the rest to Verona Porta Nuova is under construction [1]; high-speed trains use the new line as far as Brescia and then the conventional line [2]. Between Milano Lambrate and Melzo the new tracks run beside the old line [1]. The line is fed at 2×25 kV AC only between Bivio Casirate and PM Brescia Ovest, and at 3 kV DC on the other sections and on the interconnections [1].",
   "refs": [
    "c1-it-milano-verona-av",
    "c1-en-milan-verona-hsr"
   ]
  },
  "fasterWhy": {
   "text": "The Brescia–Verona high-speed section is being built alongside the A4 motorway and the conventional line [1]. Its length is given as about 48 km, including 2.2 km for the Verona Merci interconnection to the Brenner line [1], and as 60 km [2]. Works began in autumn 2019, and the official start ceremony was held on 5 October 2020 when excavation of the Lonato tunnel began [2]. Test runs on the high-speed section between Bivio Mazzano and Bivio Lugagnano began in June 2026 [2].",
   "refs": [
    "c1-en-milan-verona-hsr",
    "c1-it-milano-verona-av"
   ],
   "projects": [
    "brescia_venice"
   ]
  }
 },
 "verona-venice": {
  "slowWhy": {
   "text": "Between Brescia and Padua high-speed trains still have to use the conventional line [1]. Frecciarossa and Italo services run on almost all of the Milan–Venice line, except Milan–Brescia and Padua–Venezia Mestre, which they cover on dedicated high-speed lines [2]. The conventional line is used by passenger trains and by the freight trains of numerous railway companies [2]. The Padua–Mestre high-speed section has a line speed of 220 km/h [1].",
   "refs": [
    "fc4-en-hsr-italy",
    "c1-it-milano-venezia"
   ]
  },
  "fasterWhy": {
   "text": "The new high-speed line from Brescia to Padua is built for a speed of 250 km/h [1]. Its Verona–Padua part is valued at about €4.8 billion and is given as 76.5 km long [2] and as 80 km [3]. The first lot, from Verona to the junction at Vicenza, runs for 44.2 km across 13 municipalities, quadrupling the existing railway [2]. The section between Vicenza and Padua is in design [3].",
   "refs": [
    "fc4-en-hsr-italy",
    "fc4-en-milan-verona-hsr",
    "fc4-it-verona-venezia-av"
   ],
   "projects": [
    "brescia_venice"
   ]
  }
 },
 "naples-bari": {
  "slowWhy": {
   "text": "The Naples–Foggia line crosses the Apennines at the saddle of Ariano through a series of tunnels [1], among them the Ariano tunnel (3205 m) and the Starza tunnel (2600 m) [1]. It is single track except for the Naples–Frasso Telesino, Vitulano–Benevento–Apice and Bovino–Foggia sections [1]. From Foggia the route continues on the Adriatic line, where the San Severo–Bari Torre a Mare section allows maximum speeds between 135 and 180 km/h [2].",
   "refs": [
    "fc4-en-naples-foggia",
    "c4-it-adriatica"
   ]
  },
  "fasterWhy": {
   "text": "The line is being developed with features of high-speed rail, doubling its single-track sections and raising line speeds to between 180 and 200 km/h, so that Naples–Bari takes two hours and Rome–Bari three hours [1]. The works include a double-track deviation from the closed Apice station via a new Hirpinia station and an approximately 25 km tunnel under the Apennine watershed, rejoining the current line near Orsara di Puglia, and a new double-track line between Orsara di Puglia and Bovino [1]. On 15 September 2025 the single track via Caserta was replaced by a new double-track Cancello–Frasso Telesino section, ending the reversal at Caserta; its second track was activated on 15 February 2026 [1]. Construction of the line began in 2015, and the whole project totals €6.2 billion [2].",
   "refs": [
    "fc4-en-naples-foggia",
    "fc4-en-hsr-italy"
   ],
   "projects": [
    "naples_bari"
   ]
  }
 },
 "naples-reggio": {
  "slowWhy": {
   "text": "The 29 km Naples–Salerno high-speed line via Monte Vesuvio has a line speed of 250 km/h [1]. South of Battipaglia, the Tirrenica Meridionale was built as a single-track line, then doubled on its main sections over the years and electrified at 3000 V DC [2]. It runs almost entirely along the coast with long stretches in tunnel; where the coast is too steep, long tunnels and high viaducts were built, and in places the two tracks run apart in single-bore tunnels and on separate bridges [2]. Between Rosarno and San Lucido it is also used as a freight route from the port of Gioia Tauro [2].",
   "refs": [
    "fc4-en-hsr-italy",
    "c1-it-tirrenica-meridionale"
   ]
  },
  "fasterWhy": {
   "text": "The Salerno–Reggio Calabria high-speed line is to be a new 445 km line costing €22.8 billion, and is to reduce Rome–Reggio Calabria travel time to three hours and forty minutes [1]. Construction began with the first TBM launched in February 2025 on a tunnel section between Battipaglia and Romagnano [1], a lot of 33 km [2]. RFI gave the design speed as between 250 and 300 km/h, slowing to 160 km/h near Praja [2]. Of the further lots, Romagnano–Buonabitacolo and Buonabitacolo–Praja are in the authorisation phase, a new design is under way for Praja–Paola, and Cosenza–Lamezia Terme is not defined [2].",
   "refs": [
    "fc4-en-hsr-italy",
    "c1-it-tirrenica-meridionale"
   ],
   "projects": [
    "salerno_reggio"
   ]
  }
 },
 "zurich-milan": {
  "slowWhy": {
   "text": "The Gotthard Base Tunnel is built as two single-track tubes between Erstfeld and Giornico [1]. Because the tunnel also carries freight, passenger trains are restricted to 200 km/h, with up to 230 km/h allowed when a train is delayed, although the technical maximum is 250 km/h [1]. Freight trains run through it at 100 km/h [1].",
   "refs": [
    "c1-en-gotthard-base-tunnel"
   ]
  },
  "fasterWhy": {
   "text": "The first phase of the Zimmerberg Base Tunnel, about 10 km long, opened in April 2003 and links Zürich with Thalwil [1]. If built as originally planned, a second phase would bring the tunnel to about 20 km and link Zürich with Zug [1]. Until then, capacity and speeds remain heavily constrained by the older routes [1]. Further work was reported in 2010 to be on hold indefinitely, and the Swiss federal parliament has voted to include it in its long-term expansion plan for 2030–2035 [1].",
   "refs": [
    "fc7-en-zimmerberg-base-tunnel"
   ],
   "projects": []
  }
 },
 "basel-zurich": {
  "slowWhy": {
   "text": "Most express trains between Basel and Zurich run via the Hauenstein line; on the Bözberg line only the Interregio services of this route run, and the line is used mainly by freight [1]. Between Basel and Pratteln the Bözberg line shares its alignment with the Hauenstein express line [1]. The maximum grade on the Bözberg ramps is given as 14 per mille and as 12.0 per mille [1]. Freight trains that also use the Gotthard line run on it every day [1].",
   "refs": [
    "c1-de-boezbergstrecke"
   ]
  }
 },
 "zurich-munich": {
  "slowWhy": {
   "text": "The Munich–Lindau line was electrified and upgraded for tilting trains and has a line speed of 160 km/h [1]. Between Memmingen and Hergatz several speed restrictions remain because of curve radii of 296 to 555 metres [1]. The line is mostly single track, which limits frequency and punctuality, and the EuroCity-Express trains have to cross at Memmingen and Bregenz [1]. In the 2021 timetable year the trains had to stop at St. Margrethen to switch train protection systems, which prevented the planned cut of the Munich–Zurich journey to three and a half hours [1].",
   "refs": [
    "c1-de-abs-muenchen-lindau"
   ]
  }
 },
 "zurich-stuttgart": {
  "slowWhy": {
   "text": "Between Horb and Tuttlingen the line is single track, and because of the topography and the missing second track trains on this section are still comparatively slow [1]. A second track that had been laid only a few years earlier was dismantled in 1946 [1]. The single track also carries Intercity, Regional-Express and freight trains, and since 2003 the Ringzug between Rottweil and Immendingen, which causes many train crossings [1]. The line has a 140 km/h line speed and a minimum curve radius of 222 m [1].",
   "refs": [
    "fc4-de-plochingen-immendingen"
   ]
  },
  "fasterWhy": {
   "text": "The second track between Horb and Neckarhausen has been in service since the end of October 2024 [1]. A further 17 km of double track is planned between Sulz and Epfendorf [1]. At Stuttgart, the Stuttgart 21 project routes long-distance and regional trains from the main station through the Fildertunnel to the airport station and on through the Pfaffensteigtunnel to the existing line, instead of over the Panoramabahn; in an interim phase before that tunnel opens, trains from Horb are to end at Stuttgart-Vaihingen [2].",
   "refs": [
    "fc4-de-plochingen-immendingen",
    "c1-de-stuttgart-horb"
   ],
   "projects": []
  }
 },
 "munich-innsbruck": {
  "slowWhy": {
   "text": "Between Munich and Rosenheim trains use the line opened in 1871, which has a line speed of 160 km/h [1]. The double-track line from Rosenheim to the border near Kufstein opened in 1858 as part of the Maximilian railway and has a line speed of 140 km/h [2]. Deutsche Bahn's project office describes the existing route as already heavily used and the Rosenheim junction as heavily loaded [3]. In Austria the new Kundl–Baumkirchen line has carried Railjets at up to 220 km/h since the 2013/14 timetable, while planning for the next 19 km section, from Schaftenau to Radfeld, began in 2016 [4].",
   "refs": [
    "fu1-de-muenchen-rosenheim",
    "c1-de-rosenheim-kufstein",
    "fc4-db-brenner-nordzulauf-projektueberblick",
    "c1-de-brenner-nordzulauf"
   ]
  },
  "fasterWhy": {
   "text": "The Brenner Northern Approach adds two new tracks between Grafing and Kiefersfelden, part of a 70 km new line from Grafing to Schaftenau in Tyrol built for freight and fast long-distance trains, which relieves the Rosenheim junction and bypasses the city to the east [1]. The new line north of Radfeld is designed for 230 km/h [2][3]. In Austria, the 19 km Schaftenau–Radfeld section runs largely in tunnels along the A 12 motorway and joins the Kundl line at Radfeld [2]. The project office expects the new line to free capacity on the existing tracks for more and more punctual trains [1].",
   "refs": [
    "fc4-db-brenner-nordzulauf-projektueberblick",
    "c1-de-brenner-nordzulauf",
    "p3-enwiki-bbt"
   ],
   "projects": [
    "brenner_north_de"
   ]
  }
 },
 "innsbruck-verona": {
  "slowWhy": {
   "text": "The Brenner railway between Innsbruck and Bolzano was built between 1860 and 1867 [1]. It climbs to its summit at 1,371 m in Brenner station on gradients of up to 25‰ on the northern ramp and 22.5‰ on the southern ramp, with curves as tight as 264 m and loop tunnels [2]. Freight trains need up to three locomotives [1], and speeds in the Brenner area barely exceed 70 km/h [3]. The Austrian and Italian electrification systems meet in Brenner station, with the dividing point roughly mid-platform [2].",
   "refs": [
    "c1-de-brennerbasistunnel",
    "c1-de-brennerbahn",
    "p3-enwiki-bbt"
   ]
  },
  "fasterWhy": {
   "text": "The Brenner Base Tunnel will run 55 km from the Innsbruck portal to Fortezza, or 64 km including the Innsbruck bypass, replacing part of the current Brenner railway [1]. With a maximum gradient of 0.4–0.7%, a locomotive will be able to haul more than double the weight, and passenger trains are to run at 250 km/h [1]. The English article states that Innsbruck–Bolzano travel time will fall from 2 hours to 50 minutes [1]. On the southern access, the 22.5 km Fortezza–Ponte Gardena section with the 15.4 km Schalderer and 6.3 km Grödner tunnels is a roughly €1.05 billion RFI investment, with tunnel work under way since 2024 [2].",
   "refs": [
    "p3-enwiki-bbt",
    "c1-de-brennerbasistunnel"
   ],
   "projects": [
    "brenner_tunnel",
    "brenner_south_p1"
   ]
  }
 },
 "vienna-graz": {
  "slowWhy": {
   "text": "Between Gloggnitz and Mürzzuschlag trains cross the Semmering railway, opened in 1854 and a UNESCO World Heritage Site since 1998 [1]. On almost 60% of its 42 km the gradient is at least 20‰, reaching 28‰, and half the line runs in curves, 16% of it at the tightest radius of 190 m [1]. Speed limits of 60 to 80 km/h apply on most of the Semmering railway [2]. Because of the steep gradients, heavy freight trains need extra locomotives or must be split into several parts [3].",
   "refs": [
    "c1-de-semmeringbahn",
    "p1-enwiki-sbt",
    "c1-de-semmering-basistunnel"
   ]
  },
  "fasterWhy": {
   "text": "The 27.3 km Semmering Base Tunnel between Gloggnitz and Mürzzuschlag will replace the Semmering railway as the main route on this section, with trains running at up to 230 km/h [1]. Its gradient of 0.84% was chosen so that heavy freight trains can run with a single locomotive [1]. The German article states that fast trains will need about 15 minutes between Gloggnitz and Mürzzuschlag instead of 45 [2]. ÖBB says the tunnel makes Vienna–Graz possible in less than two hours [3]; the English article gives 1 hour 50 minutes, but cites savings of up to 30 minutes in one place and 45 minutes in another [1]. Excavation was completed on 29 November 2024 [2].",
   "refs": [
    "p1-enwiki-sbt",
    "c1-de-semmering-basistunnel",
    "p1-oebb-sbt"
   ],
   "projects": [
    "semmering"
   ]
  }
 },
 "graz-venice": {
  "slowWhy": {
   "text": "The Koralm Railway, a 127 km new line designed for 250 km/h, covers only the Graz–Klagenfurt part of this corridor [1]. In Italy, the Tarvisio–Udine line was rebuilt between 1985 and 2000 as a double-track line with better curves and has an operating speed of 180 km/h, but a short initial section is still single track [2]. The Venice–Udine line has a maximum line speed of 150 km/h [3]. The Italian lines are electrified at 3,000 V DC, while the Koralm Railway uses 15 kV 16.7 Hz [2][3][1].",
   "refs": [
    "c1-de-koralmbahn",
    "fc4-en-tarvisio-udine",
    "fc4-en-venice-udine"
   ]
  }
 },
 "london-paris": {
  "slowWhy": {
   "text": "Trains are limited to 160 km/h in the 50.46 km Channel Tunnel for safety reasons, although it was designed for 200 km/h [1]. On High Speed 1 the speed limit within Ashford is 270 km/h, and the 39.4 km section from Ebbsfleet into London St Pancras, which ends in two long tunnels, has a line speed of 225 km/h [2]. In France the LGV Nord begins at Arnouville, on the Paris–Lille line out of Paris Gare du Nord [3]. Passports are checked before boarding by officials of both countries, and passengers pass airport-style security screening [1].",
   "refs": [
    "c1-en-channel-tunnel",
    "c1-en-high-speed-1",
    "c1-fr-lgv-nord"
   ]
  }
 },
 "london-brussels": {
  "slowWhy": {
   "text": "Trains are limited to 160 km/h in the 50.46 km Channel Tunnel for safety reasons, although it was designed for 200 km/h [1]. On High Speed 1 the speed limit within Ashford is 270 km/h, and the 39.4 km section from Ebbsfleet into London St Pancras has a line speed of 225 km/h [2]. The Belgian high-speed line ends at Lembeek, where trains join line 96N into Brussels; that line was built for a future 220 km/h, and its speed for high-speed trains is given as 160 km/h [3] and as 200 km/h for the 17 km from Lembeek to Brussels [4]. Passports are checked before boarding by officials of both countries, and passengers pass airport-style security screening [1].",
   "refs": [
    "c1-en-channel-tunnel",
    "c1-en-high-speed-1",
    "c1-nl-hsl-1",
    "fc4-en-eurostar"
   ]
  }
 },
 "london-birmingham": {
  "slowWhy": {
   "text": "Trains run on the West Coast Main Line, one of the busiest mixed-traffic railway routes in Europe, carrying inter-city, regional, commuter and freight traffic [1]. Its operating speed is 110 or 125 mph (177 or 201 km/h), with 125 mph for Class 390 Pendolino tilting trains only [1]. The route was laid out to avoid large estates and hilly areas, which gives it lower maximum speeds than the East Coast Main Line, and tilting technology was required to allow faster speeds on the curving route [1].",
   "refs": [
    "c1-en-west-coast-main-line"
   ]
  },
  "fasterWhy": {
   "text": "HS2 is a high-speed railway, under construction in England since 2020, planned between Handsacre in southern Staffordshire and London with a branch to Birmingham [1]. Its Class 895 trains are expected to reach 320 km/h (200 mph) on HS2 track; the maximum operating speed was reduced from 360 km/h to 320 km/h [1]. On opening, trains will reach Birmingham from London in 49 minutes and Birmingham Interchange in 38 minutes [1]. The new line is envisaged to free space on existing lines by removing a number of express services, allowing additional local train services [1].",
   "refs": [
    "c5-en-hs2"
   ],
   "projects": [
    "hs2"
   ]
  }
 },
 "paris-brussels": {
  "slowWhy": {
   "text": "The LGV Nord begins at Arnouville, on the Paris–Lille line out of Paris Gare du Nord, so trains leave Paris on the existing line [1]. At the Belgian end the high-speed line joins the conventional network at Lembeek, south of Brussels [1], and trains continue on line 96N, which was built for a future 220 km/h; its speed for high-speed trains is given as 160 km/h [2] and as 200 km/h for the 17 km from Lembeek to Brussels [3].",
   "refs": [
    "c1-fr-lgv-nord",
    "c1-nl-hsl-1",
    "fc4-en-eurostar"
   ]
  }
 },
 "brussels-amsterdam": {
  "slowWhy": {
   "text": "Between Amsterdam and Schiphol and around Rotterdam, high-speed trains use the existing line, and short sections near Rotterdam and Antwerp require trains to slow down because of conventional infrastructure [1]. At the Belgian border HSL-Zuid joins HSL 4 to Antwerp, and an existing line continues from Antwerp to Brussels [1]. After cracks were found on the Zuidweg viaduct near Rijpwetering in October 2022, a 160 km/h restriction was placed on ten viaducts on the northern part of the line [1]. It was lowered to 120 km/h in January 2024 and to 80 km/h on five viaducts in July 2024, and returned to 120 km/h on 15 December 2024 [1].",
   "refs": [
    "c2-en-hsl-zuid"
   ]
  },
  "fasterWhy": {
   "text": "The ten weakened viaducts on the northern part of HSL-Zuid will likely need to be replaced, with ProRail suggesting the work would be completed by 2026 at the earliest [1]. In February 2025 ProRail reported that the repairs would take a number of years, with issues unique to each viaduct, and that work on the Zuidweg viaduct near Rijpwetering would start later that year [1].",
   "refs": [
    "c2-en-hsl-zuid"
   ],
   "projects": []
  }
 },
 "brussels-cologne": {
  "slowWhy": {
   "text": "Between Schaarbeek and Leuven the outer tracks allow 160 km/h, and ETCS-equipped trains may run at 200 km/h; trains pass Leuven station at 160 km/h, and between Ans and Liège-Guillemins they run at 70 km/h downhill [1]. Leaving Liège, speeds rise only to 120 km/h on the classic line, the Soumagne Tunnel is limited to 200 km/h, and trains also use line 37 at 140 km/h [2]. In Germany, speeds between Eschweiler and Stolberg are only up to 120 km/h, partly 110 km/h [3]. Aachen is the station where Belgian and German traction power meet [3], and trains switch from left-hand to right-hand running there [2].",
   "refs": [
    "c2-en-hsl2",
    "c2-en-hsl3",
    "c2-de-koeln-aachen"
   ]
  },
  "fasterWhy": {
   "text": "Between Cologne and Düren the long-distance tracks are designed for 250 km/h [1]. A second construction stage is to upgrade Düren–Langerwehe for up to 200 km/h, with Düren station passable at 200 km/h, and the section via Eschweiler to Aachen for 140 km/h; in the final state almost 50 km between Cologne and Langerwehe could be run at 200 km/h or more [1]. Work began in 2018 at Eschweiler Hauptbahnhof, where two passing tracks were lengthened to 750 m [1]. Work to extend a third track by about 1,700 m was stopped in November 2023 for lack of funds, and the remaining work is to be done in a planned general renovation of the line [1].",
   "refs": [
    "c2-de-koeln-aachen"
   ],
   "projects": []
  }
 },
 "amsterdam-cologne": {
  "slowWhy": {
   "text": "At Emmerich the power supply changes between the German 15 kV 16.7 Hz AC and the Dutch 1.5 kV DC systems, and together with the different train protection systems this forces electric locomotives to be changed there; the ICE services use multi-system units that no longer need to stop at Emmerich [1]. The Oberhausen–Arnhem line carries a very high volume of freight as well as passenger traffic, and the Betuweroute freight line from Rotterdam joins it at Zevenaar [1]. Between Cologne and Duisburg 200 km/h was allowed on a section of almost 46 km, with about seven kilometres around Duisburg station and towards Köln-Mülheim excluded [2].",
   "refs": [
    "fc4-en-oberhausen-arnhem",
    "c2-de-koeln-duisburg"
   ]
  },
  "fasterWhy": {
   "text": "A €1.5bn funding agreement signed in July 2013 covers upgrading the 73 km Emmerich–Oberhausen segment with a third track to remove bottlenecks, removal of level crossings, renewed electrical equipment, ETCS and noise walls [1]. Between Cologne and Duisburg the line is being expanded in 11 sections to add capacity for the Rhein-Ruhr-Express, so that from Düsseldorf-Benrath to Duisburg Hauptbahnhof it will have six tracks throughout [2].",
   "refs": [
    "fc4-en-oberhausen-arnhem",
    "c2-de-koeln-duisburg"
   ],
   "projects": []
  }
 },
 "paris-strasbourg": {
  "slowWhy": {
   "text": "The LGV Est runs from Vaires-sur-Marne, east of Paris, to Vendenheim near Strasbourg [1]. Between Paris and Vaires-sur-Marne, TGVs run at 220 km/h on existing lines that were rebuilt at Chelles-Gournay to separate them from suburban traffic [1]. Vendenheim lies 11 km north of Strasbourg station, and the high-speed line joins the end of the Vendenheim–Wissembourg line there [1]. The last 8 km of the line are approved for 300 km/h, against 320 km/h before an accident on the line [1].",
   "refs": [
    "c2-fr-lgv-est"
   ]
  }
 },
 "paris-lyon": {
  "slowWhy": {
   "text": "The high-speed line does not reach the centres of Paris and Lyon: trains use the existing network on the way out of both cities, so no new line had to be built through dense urban areas [1]. The line was designed for 300 km/h, but seven curves have radii below the 4,000 m standard, down to 3,200 m, and some sections are limited to 270 km/h [1]. Since the 2000s SNCF has been concerned about saturation of the line as traffic keeps rising; the number of trains is limited by train spacing, slowing and acceleration, the connections with conventional lines, and platform space at Paris-Gare-de-Lyon and Lyon-Part-Dieu [1].",
   "refs": [
    "c2-fr-lgv-sud-est"
   ]
  },
  "fasterWhy": {
   "text": "European Train Control System level 2 is being installed on the line as part of the European corridors; it is to allow three more trains per hour and, in time, better connections with the conventional lines [1]. Installation began in 2019, and the line was closed from 9 to 12 November 2024 for the system's technical commissioning [1]. A second line, the LGV Paris Orléans Clermont-Ferrand Lyon, was proposed to relieve the existing line, but the project has been suspended since 2018 as not cost-effective [1].",
   "refs": [
    "c2-fr-lgv-sud-est"
   ],
   "projects": []
  }
 },
 "lyon-marseille": {
  "slowWhy": {
   "text": "The high-speed line bypasses Lyon to the east, so trains from central Lyon first run on the conventional Paris–Marseille line and join the high-speed line through connecting tracks at Saint-Quentin-Fallavier [1]. The Lyon rail node saturated rapidly, and the Rhône valley's terrain limits the performance of the conventional line [1]. The LGV Méditerranée was designed for 350 km/h but has been run in service at a maximum of 300 km/h, with one zone between Avignon and Aix-en-Provence TGV authorised at 320 km/h [2]. At Marseille the line joins the conventional network at the city entrance in Saint-Louis, and the Marseille rail node is saturated [2].",
   "refs": [
    "fc4-fr-lgv-rhone-alpes",
    "c2-fr-lgv-med"
   ]
  }
 },
 "marseille-nice": {
  "slowWhy": {
   "text": "The difficult Côte d'Azur relief makes curves tight and keeps speeds fairly low for a line of this importance [1]. Speeds of about 160 km/h are allowed only on an eight-kilometre stretch near Ollioules and Sanary-sur-Mer; elsewhere limits range from 95 to 150 km/h [1]. The line carries heavy passenger traffic, including regional TER and TGV services, which together with freight brings it close to saturation [1]. Gradients reach 8‰ [1].",
   "refs": [
    "c2-fr-marseille-vintimille"
   ]
  },
  "fasterWhy": {
   "text": "The Ligne nouvelle Provence Côte d'Azur (LNPCA) first aims to relieve the rail hubs of Marseille, Toulon and the Côte d'Azur [1]. Phases 1 and 2 come first, with new line sections left to phases 3 and 4; phase 2 centres on a tunnel crossing of Marseille [1]. Phases 1 and 2 aim to raise daily train numbers by about 66%, and journey times for trains crossing Marseille are given as cut by 15 minutes and by 15 to 20 minutes [1]. Phases 3 and 4 consist of a high-speed bypass from Cannes towards Nice and a Marseille–Toulon–Cannes high-speed line [1].",
   "refs": [
    "c2-fr-lnpca"
   ],
   "projects": []
  }
 },
 "lyon-geneva": {
  "slowWhy": {
   "text": "From Lyon to Ambérieu-en-Bugey the line stays on the plain, but from there to Geneva it becomes winding, with several tunnels through broken terrain [1]. It carries very mixed traffic: TGVs to Geneva and Évian, Geneva–southern France trains, TER Auvergne-Rhône-Alpes, Léman Express and freight [1]. Electrification changes from 1500 V DC between Lyon and Bellegarde to 25 kV 50 Hz from Bellegarde to Geneva [1]. Saturation of the route via Ambérieu has been cited as the reason for a poorly suited path for a Brussels–Geneva TGV [2].",
   "refs": [
    "c2-fr-lyon-geneve",
    "c2-fr-haut-bugey"
   ]
  }
 },
 "lyon-turin": {
  "slowWhy": {
   "text": "The Fréjus line, whose summit tunnel was inaugurated in 1871, climbs at up to 30‰ for about 1 km near the tunnel and at 26‰ over about 20 km above Bussoleno [1]. Its highest point is given as 1,295 m inside the Fréjus tunnel [1] and as 1,338 m [2]. On the French side it is a mountain line with gradients of up to 30‰ from Saint-Jean-de-Maurienne to Modane [3]. Between Modane and the border the line uses Italian signalling and 3000 V DC electrification, and suitably equipped Italian locomotives can enter Modane station under 1500 V DC only at half power [3].",
   "refs": [
    "c2-it-torino-modane",
    "fc4-en-turin-lyon-hsr",
    "c2-fr-culoz-modane"
   ]
  },
  "fasterWhy": {
   "text": "The core of the project is the 57.5 km Mont d'Ambin base tunnel [1]. The new line has a maximum gradient of 1.25% against 3.0% on the old line, a summit of 580 m and much wider curves, allowing freight trains at 100 km/h and passenger trains at up to 220 km/h [1]. Civil engineering began in 2002, and by April 2026 20.5 of the 115 km of main tunnel tubes had been dug [1]. On the French side a new 78 km high-speed line to Chambéry at 220 km/h is planned [2]. The new link is given as Lyon–Turin in 2 h and Paris–Milan in 4 h 30 without stops [2], and as Milan–Paris in four hours [1].",
   "refs": [
    "fc4-en-turin-lyon-hsr",
    "c2-fr-lyon-turin"
   ],
   "projects": [
    "lyon_turin"
   ]
  }
 },
 "paris-bordeaux": {
  "slowWhy": {
   "text": "The LGV Sud Europe Atlantique runs from Tours to Bordeaux and extends the south-western branch of the LGV Atlantique from Paris-Montparnasse [1]. Its alignment would in theory allow 350 km/h, but the extra energy and maintenance costs compared with the time gained make this not viable, so the maximum commercial speed is 320 km/h [1]. No new station was built between Saint-Pierre-des-Corps and Bordeaux: Poitiers and Angoulême are served at their existing stations through connections from the historic line [1].",
   "refs": [
    "c2-fr-lgv-sea"
   ]
  }
 },
 "bordeaux-toulouse": {
  "slowWhy": {
   "text": "Bordeaux–Toulouse trains use the classic Bordeaux–Sète line along the Garonne valley, opened from 1855 to 1857; the Bordeaux–Montauban section was electrified at 1500 V DC only in 1980, when the line's base speed was raised to 160 km/h [1]. In 2012 the Intercités limits between Bordeaux and Toulouse ranged from 160 km/h down to 130 km/h near Moissac [1]. The line is nearly level, with gradients never above 5 ‰, and it is shared by TGV, Intercités and regional TER trains [1]. North of Toulouse the existing tracks are saturated [2].",
   "refs": [
    "c2-fr-bordeaux-sete",
    "c2-fr-gpso"
   ]
  },
  "fasterWhy": {
   "text": "The LGV Bordeaux–Toulouse is a high-speed line reserved for passenger traffic, given as 222 km long [1] and as about 200 km [2], leaving the existing network at Hourcade south-west of Bordeaux and rejoining it at Saint-Jory north-west of Toulouse [1]. Its line speed is to be 320 km/h [1]. The Bordeaux–Toulouse journey time is given as 59 minutes [1] and as 1 h 05 [3]. As part of the Grand projet ferroviaire du Sud-Ouest, the line from Toulouse-Matabiau to Saint-Jory is to go from two or three tracks to four, and a third track is to be built south of Bordeaux between the Hourcade yard and Saint-Médard-d'Eyrans [3]. Preliminary construction started in 2024 [1].",
   "refs": [
    "fc4-en-lgv-bordeaux-toulouse",
    "c2-fr-bordeaux-sete",
    "c2-fr-gpso"
   ],
   "projects": [
    "lgv_gpso"
   ]
  }
 },
 "lyon-barcelona": {
  "slowWhy": {
   "text": "Between Montpellier and Perpignan there is no new line yet: the planned Montpellier–Perpignan line is the missing link between the Nîmes–Montpellier bypass and the Perpignan–Figueres high-speed line [1]. Trains use the existing line, which the project owner describes as already saturated at peak hours between Montpellier and Béziers [2]. On the classic line, the 2012 TGV limit between Narbonne and Perpignan was 150 km/h, on 1,500 V DC electrification [3]. At the start of the Perpignan–Figueres line, a separation section marks the change from 1.5 kV DC to 25 kV 50 Hz [4].",
   "refs": [
    "fc4-en-lgv-montpellier-perpignan",
    "fc4-lnmp-presentation",
    "fu2-fr-napb",
    "c2-fr-lgv-perpignan-figueras"
   ]
  },
  "fasterWhy": {
   "text": "The Ligne nouvelle Montpellier–Perpignan adds 150 km of new line and 30 km of connections [1]. The Montpellier–Béziers and Rivesaltes–Toulouges sections are to carry mixed passenger and freight traffic, with Béziers–Toulouges for passengers only [2]. Its operational speed is given as 220 km/h and its design speed as 350 km/h [2]. Phase 1, the mixed line from Montpellier to Béziers, was declared of public utility on 16 February 2023 [2].",
   "refs": [
    "fc4-lnmp-presentation",
    "fc4-en-lgv-montpellier-perpignan"
   ],
   "projects": [
    "lnmp_france"
   ]
  }
 },
 "madrid-barcelona": {
  "slowWhy": {
   "text": "The line was designed for 350 km/h, but the highest commercial speed is 300 km/h; 310 km/h was allowed from 2011 to 2016 on a 60 km section between Guadalajara and Calatayud [1]. Above 300 km/h the air moved under the trains lifts stones from the ballast, which strike the trains; the line is laid on ballast rather than concrete slab track [1]. The Calatayud–Ricla section was not designed for the 350 km/h of the rest of the line [1]. Leaving Madrid Atocha, the speed limits step up from 30 km/h to 240 km/h before 300 km/h, and on the approach to Barcelona Sants they step down from 245 km/h to 85 km/h [1].",
   "refs": [
    "c2-es-lav-madrid-barcelona"
   ]
  }
 },
 "madrid-seville": {
  "slowWhy": {
   "text": "The line has been in use since 1992 at speeds of up to 300 km/h, and trains run at 300 km/h on the sections close to Madrid [1]. Through the Sierra Morena they run at 200 km/h, possibly because the S/100 trains are not pressure-sealed in a section with many tunnels, and also because of tight curves there, with radii occasionally as low as 2,300 m [1]. In crossing the Sierra Morena the line climbs to an altitude of 800 metres [1].",
   "refs": [
    "fc4-en-madrid-seville-hsr"
   ]
  }
 },
 "madrid-bilbao": {
  "slowWhy": {
   "text": "High-speed track from Madrid reaches Burgos; the 87 km Venta de Baños–Burgos section opened on 21 July 2022 with a single electrified track, on infrastructure designed for 350 km/h [1]. Trains change gauge at the Burgos gauge changer, just north of the station, and the extension from Burgos to Vitoria is still in various phases of development, with several subsections under construction [1]. Beyond it, Alvia trains in the Basque Country run at very limited speed because of the conventional network's alignment [2]. The Miranda de Ebro–Bilbao section belongs to the Iberian-gauge Casetas–Bilbao line, opened in 1863 and electrified on that section in 1956, which climbs steep grades at the Orduña pass [3].",
   "refs": [
    "fc4-es-lav-venta-burgos-vitoria",
    "fc4-es-y-vasca",
    "c2-es-castejon-bilbao"
   ]
  },
  "fasterWhy": {
   "text": "The Basque Y is a new standard-gauge line linking Bilbao, San Sebastián and Vitoria with each other and with the French border at Irún, continuing the Venta de Baños–Burgos–Vitoria high-speed line towards Madrid [1][2]. Its length is given as 175 km [1] and as 172 km, about 61 % of it in tunnels because of the mountainous relief [2]. Its top passenger speed is given as 220 km/h and as 250 km/h [1], and as 220 km/h to 240 km/h [2]. The projected Bilbao–Madrid journey time is given as 2 h 40 min [1] and as 2 h 15 min [2].",
   "refs": [
    "fc4-es-y-vasca",
    "fc4-en-basque-y"
   ],
   "projects": [
    "basque_y"
   ]
  }
 },
 "bordeaux-bilbao": {
  "slowWhy": {
   "text": "The French line from Bordeaux to Irun is a double-track line electrified at 1.5 kV DC, and its 160 km/h limit is still in use [1]. Between Bordeaux and Dax, limits above 160 km/h were never introduced because the substations would have needed major strengthening and the track spacing widening [1]. Between Hendaye and Irun the Iberian-gauge (1,668 mm) track is electrified at 3,000 V DC [1], and journeys involve a change of train at the border because of the difference in gauge [2]. No direct Bilbao–Bordeaux rail service is listed [3].",
   "refs": [
    "c2-fr-bordeaux-irun",
    "c2-fr-gpso",
    "fc4-es-y-vasca"
   ]
  },
  "fasterWhy": {
   "text": "The Basque Y is a new standard-gauge (1,435 mm) line linking the Basque capitals and connecting to France via Irun [1]. At Irún it is to join the French conventional line, which has the same gauge [2]. Its maximum passenger speed is given as 220 km/h, and up to 250 km/h in the theoretical design figures [2]. In France, the GPSO plans a new line from Bordeaux first to Dax and then from Dax to Spain [3]. Its travel-time table gives Bordeaux–Bilbao as 3 h 15 after the Basque Y, 2 h 55 after the Bordeaux–Dax phase and 1 h 55 after the Dax–border phase [3].",
   "refs": [
    "fc4-en-basque-y",
    "fc4-es-y-vasca",
    "c2-fr-gpso"
   ],
   "projects": [
    "basque_y",
    "lgv_gpso"
   ]
  }
 },
 "madrid-lisbon": {
  "slowWhy": {
   "text": "The Spanish high-speed line is not complete: as of 2021 the Oropesa–Madrid stretch was only in the informative study phase [1]. The opened Plasencia–Badajoz part carries Iberian-gauge track on dual-gauge sleepers, and its accesses to Plasencia (7.2 km), Cáceres (13.0 km) and Badajoz (13.3 km) run on the existing line, where speeds are not raised [2]. It is single track from Badajoz to Mérida [1]. In Portugal, the new Évora line is about 100 km long, 80 km of it newly built, as single electrified track [3], and studies for the Lisbon–Évora section with the Third Tagus Crossing are still under way [4].",
   "refs": [
    "fc4-en-madrid-extremadura-hsr",
    "c2-es-lav-madrid-extremadura",
    "fc4-ip-corredor-internacional-sul",
    "fc4-ip-rede-alta-velocidade"
   ]
  },
  "fasterWhy": {
   "text": "Portugal's new Évora–Elvas line, the project's first phase, is in certification [1]; it is single track with Iberian gauge on dual-gauge sleepers, fit for speeds up to 250 km/h [2]. The second phase covers Lisbon–Évora, including the Third Tagus Crossing on the Chelas–Barreiro axis, rail access to the new Lisbon airport and the Elvas–Caia border link [1]. In Spain, the finished Madrid–Extremadura line is expected to link Badajoz and Madrid in 2 hours 31 minutes [3]. Infraestruturas de Portugal states about one hour from Lisbon to the Elvas/Badajoz border and about three hours between the two capitals [1]; the European Commission's plan also sets an intermediate stage of about five hours [4].",
   "refs": [
    "fc4-ip-rede-alta-velocidade",
    "c2-es-lav-madrid-extremadura",
    "fc4-en-madrid-extremadura-hsr",
    "fc4-ec-madrid-lisbon-2034"
   ],
   "projects": [
    "madrid_lisbon_p1",
    "madrid_lisbon_p2"
   ]
  }
 },
 "lisbon-porto": {
  "slowWhy": {
   "text": "The Linha do Norte, the main Lisbon–Porto line, is 336 km long and double track, apart from 15 km of quadruple track leaving Lisbon [1]. Besides the long-distance trains it carries freight, regional and suburban trains of Lisbon and Porto [1]. Built between 1853 and 1877, it has permitted speeds that vary by section, from 220 km/h between Válega and Aveiro down to 50 km/h at Coimbra and 60 km/h at Pampilhosa [1]. Moving long-distance services to a new line would allow more urban, suburban, regional and freight services on the Linha do Norte [2].",
   "refs": [
    "c2-pt-linha-norte",
    "fc4-ip-rede-alta-velocidade"
   ]
  },
  "fasterWhy": {
   "text": "The Porto–Lisbon high-speed line is a new electrified double-track line reserved for medium- and long-distance passenger services, built to Iberian gauge and connected to the conventional network at several points [1]. It has its own alignment, designed for 300 km/h, with links to the Linha do Norte at Aveiro, Coimbra, Soure and Carregado [2]. The direct Porto–Lisbon journey time is given as 1 h 15 [1]; times of 1 h 59 after phase 1 (Porto–Soure) and 1 h 19 after phase 2 (Soure–Carregado) are also given [2]. Construction of the first section, Porto-Campanhã–Oiã, began in October 2026 [2].",
   "refs": [
    "fc4-ip-rede-alta-velocidade",
    "c2-pt-lav-porto-lisboa"
   ],
   "projects": [
    "porto_lisbon"
   ]
  }
 },
 "porto-vigo": {
  "slowWhy": {
   "text": "Porto–Vigo trains use the Linha do Minho, an Iberian-gauge line opened in stages from 1875 to Nine and reaching Valença in 1882 [1]. It crosses the border on the Valença road-rail bridge over the Minho, opened in 1886, to join the Spanish network in Galicia [1]. Electrification is recent: Nine–Viana do Castelo opened in 2019 and Viana do Castelo–Valença was certified in 2021 [1]. Between Porto-São Bento and Nine the line also carries the Porto–Braga urban services [1], and moving long-distance services to a new line would allow more urban, suburban, regional and freight services on the Linha do Minho [2].",
   "refs": [
    "c2-pt-linha-minho",
    "fc4-ip-rede-alta-velocidade"
   ]
  },
  "fasterWhy": {
   "text": "The Porto–Vigo high-speed line is a new line linking Porto with Vigo via Porto Airport, Braga and Valença, relieving capacity on the Linha do Minho; at Vigo it would join the Atlantic Axis high-speed line [1]. New stations are planned at Francisco Sá Carneiro Airport, Braga, Ponte de Lima and Valença [2]. The new Braga–Valença section via Ponte de Lima, put to public consultation in December 2026, is planned for trains at 250 km/h, with more than 30 km of tunnels, bridges and viaducts [3]. The direct Porto–Vigo journey time is given as 50 minutes [2] and as 55 minutes [4].",
   "refs": [
    "fc4-en-porto-vigo-hsr",
    "fc4-ip-rede-alta-velocidade",
    "c2-pt-lav-porto-vigo",
    "fc4-en-hsr-portugal"
   ],
   "projects": [
    "porto_vigo"
   ]
  }
 },
 "cologne-frankfurt": {
  "slowWhy": {
   "text": "The line is run at 300 km/h between Siegburg and Frankfurt Airport [1]. Between Cologne and Siegburg it is cleared for 200 km/h, and after km 161 the limit falls to 220 km/h and then 200 km/h, with 100 km/h through the Frankfurt Airport long-distance station [1]. In Cologne, the Hohenzollern Bridge can in part only be run at 30 km/h [1]. ICE 3 trains of classes 403 and 406 may run on the line at no more than 230 km/h when their eddy-current brake is switched off [1].",
   "refs": [
    "c2-de-koeln-rhein-main"
   ]
  },
  "fasterWhy": {
   "text": "In the Cologne node, the high-speed tracks are to be taken from the current provisional connection at the Köln Steinstraße junction, passable at 130 km/h, through Köln Messe/Deutz (tief) to Köln-Mülheim [1]. The Federal Transport Infrastructure Plan 2030 provides for shorter block sections between Zeppelinheim and the Frankfurt Airport long-distance station, with an average block length of 2 km [1]. The Deutschlandtakt concept presented in October 2018 puts the journey time between the Cologne and Frankfurt main stations at between 68 minutes for 300 km/h trains without stops and 93 minutes with four intermediate stops [1].",
   "refs": [
    "c2-de-koeln-rhein-main"
   ],
   "projects": []
  }
 },
 "frankfurt-basel": {
  "slowWhy": {
   "text": "The line between Frankfurt and Mannheim is among the connections with the highest traffic volumes in Germany [1]. The Rhine Valley line between Karlsruhe and Basel is more than 170 years old and carries more trains than it can handle [2]. Between Rastatt Süd and Offenburg the line can be run at 250 km/h, but south of Offenburg station a tight curve with a radius of 300 to 400 metres limits speed to 80 km/h [3].",
   "refs": [
    "fc4-db-fm-glance",
    "fc4-db-kab-desc",
    "c2-de-karlsruhe-basel"
   ]
  },
  "fasterWhy": {
   "text": "A new Frankfurt–Mannheim line for speeds of up to 300 km/h is to relieve the existing Riedbahn and Main-Neckar-Bahn and cut the journey time between the Rhine-Main and Rhine-Neckar regions to about 30 minutes [1]. The report on its preliminary planning was submitted to the Bundestag on 3 July 2026 [2]. Between Karlsruhe and Basel, two additional tracks are being built so that passenger and freight trains run separately and long-distance trains can reach up to 250 km/h, cutting the Karlsruhe–Basel journey to about 70 minutes [3]. The long-distance saving is given as about 20 minutes compared with today and almost half an hour compared with before the project [3], and as 31 minutes [4]. The overhead line through the Rastatt tunnel was energised in June 2026 [4].",
   "refs": [
    "fc4-db-fm-glance",
    "fc4-en-frankfurt-mannheim",
    "fc4-db-kab-desc",
    "c2-de-karlsruhe-basel"
   ],
   "projects": [
    "frankfurt_mannheim_nbs",
    "karlsruhe_basel_4t"
   ]
  }
 },
 "frankfurt-stuttgart": {
  "slowWhy": {
   "text": "Between Frankfurt and Mannheim, long-distance trains use the Riedbahn, a double-track line shared by long-distance, local and freight trains; it has been considered overloaded for years, causes regular delays and includes the Biblis curve, limited to 90 km/h [1]. The Mannheim–Stuttgart high-speed line is approved for up to 280 km/h, but ICE 3 trains are usually limited to 250 km/h to avoid overheating their disc brakes [2]. That line was laid out for heavy freight as well, which set its 1.25 percent maximum gradient, and freight trains use it only at night [2]. In Stuttgart, trains still end in a 16-platform terminus [3].",
   "refs": [
    "fc4-en-frankfurt-mannheim-hsr",
    "c2-de-mannheim-stuttgart",
    "fc4-en-stuttgart-21"
   ]
  },
  "fasterWhy": {
   "text": "The planned Frankfurt–Mannheim new line would close the gap between the Cologne–Rhine/Main and Mannheim–Stuttgart high-speed lines and relieve the Riedbahn and the Main-Neckar line [1]. DB states that with speeds of up to 300 km/h it would cut the journey between the Rhine-Main and Rhine-Neckar regions to about 30 minutes [1]. The federal transport ministry submitted the preliminary planning report to the Bundestag on 3 July 2026 [2]. Stuttgart 21 replaces the 16-track terminus with an underground 8-track through station, linked through a new tunnel towards the Wendlingen–Ulm high-speed line [3]. Under a state proposal examined by the federal government, Stuttgart 21 and ETCS would each save two minutes between Mannheim and Stuttgart [4].",
   "refs": [
    "fc4-db-frankfurt-mannheim-overview",
    "fc4-en-frankfurt-mannheim-hsr",
    "fc4-en-stuttgart-21",
    "c2-de-mannheim-stuttgart"
   ],
   "projects": [
    "frankfurt_mannheim_nbs",
    "stuttgart21"
   ]
  }
 },
 "stuttgart-munich": {
  "slowWhy": {
   "text": "Until Stuttgart 21 opens, only limited operation of the Wendlingen–Ulm line is possible: trains use existing lines between Stuttgart Hauptbahnhof and Wendlingen, and the roughly 12 km section between Wendlingen and the Nabern crossover is worked as single track [1]. In Stuttgart, the terminus has 16 platforms that have been shortened, with access impeded by the construction pit [2]. Between Ulm and Augsburg, 200 km/h is permitted only in parts, between Dinkelscherben and Augsburg [3].",
   "refs": [
    "c3-de-sfs-wendlingen-ulm",
    "fc4-en-stuttgart-21",
    "fc4-de-augsburg-ulm"
   ]
  },
  "fasterWhy": {
   "text": "Stuttgart 21 is to replace the 16-track terminus with an underground through station with 8 tracks, which is under construction [1]. A new line through the Filder Tunnel is to link the new main station with a new Filder station serving the airport, and then connect to the Wendlingen–Ulm high-speed line, which opened in late 2022 [1]. With both high-speed lines open, the long-distance journey time from Stuttgart to Ulm is given as falling from 54 minutes to 28 or 31 minutes [2]. Between Ulm and Augsburg, a largely new and upgraded line has been planned since 2019 as part of the Ulm–Augsburg rail project [3].",
   "refs": [
    "fc4-en-stuttgart-21",
    "c3-de-sfs-wendlingen-ulm",
    "fc4-de-augsburg-ulm"
   ],
   "projects": [
    "stuttgart21"
   ]
  }
 },
 "strasbourg-stuttgart": {
  "slowWhy": {
   "text": "Long-distance trains from Strasbourg cross the Rhine at Kehl and take the Appenweier curve onto the main line north towards Baden-Baden [1]. The Appenweier–Strasbourg line has a line speed of 140 km/h, and the changeover between the German 15 kV and French 25 kV power systems is on the Rhine bridge [1]. Since the new double-track Rhine bridge and the rebuilt west end of Kehl station opened in 2010, the bridge can be run at 120 km/h instead of 50 km/h [1]. Between Karlsruhe and the Rollenberg junction, TGV and ICE trains on the Stuttgart–Paris route use the Heidelberg–Karlsruhe line before joining the Mannheim–Stuttgart high-speed line [2].",
   "refs": [
    "fc4-de-appenweier-strasbourg",
    "c3-de-sfs-mannheim-stuttgart"
   ]
  },
  "fasterWhy": {
   "text": "Under the name POS Süd, the Kehl–Appenweier line is being upgraded as a feeder to the LGV Est européenne for up to 160 km/h [1]. A line speed of 200 km/h was originally planned and was reduced to 160 km/h in the 2010 review of the federal requirement plan [1]. The northern connecting curve at Appenweier station is to be upgraded for 180 km/h [1]. The third Deutschlandtakt expert draft assumes a double-track Appenweier curve with an additional freight overtaking track and a grade-separated connection to the Baden Rhine Valley line [1].",
   "refs": [
    "fc4-de-appenweier-strasbourg"
   ],
   "projects": []
  }
 },
 "frankfurt-berlin": {
  "slowWhy": {
   "text": "The corridor runs from Frankfurt via Erfurt and Halle to Berlin [1]. Only a 16 km three-track section between Hanau and Gelnhausen allows up to 200 km/h; the rest of the Kinzig valley line to Fulda is double-track at up to 160 km/h, with curves limited to 130 km/h and to 110 km/h between Bad Soden-Salmünster and Schlüchtern, and the Hailer-Meerholz–Fulda section was declared overloaded in 2008 [2]. Towards Erfurt, the Thuringian line allows 200 km/h only from Wandersleben to Eisenach, with 140 to 160 km/h between Erfurt and Wandersleben [3]. East of Erfurt the high-speed line is designed largely for 300 km/h, but for 160 km/h on the branch to Halle [1]. North of Halle, Bitterfeld–Teltow allows 200 km/h, except 160 km/h around Lutherstadt Wittenberg [4].",
   "refs": [
    "c3-en-sfs-erfurt-leipzig",
    "fc4-de-kinzigtalbahn",
    "fc4-de-thueringer-bahn",
    "fc4-de-berlin-halle"
   ]
  },
  "fasterWhy": {
   "text": "The federal transport infrastructure plan lists an upgraded Hanau–Gelnhausen line and a new Gelnhausen–Fulda line as urgent need, and because the Fulda–Bebra section is largely at capacity, a new line for Fulda–Erfurt is also part of the planning [1]. Hanau–Gelnhausen is to be widened to four tracks [1]. DB's preferred Gelnhausen–Fulda option runs largely in tunnel, including a 10 km tunnel between Schlüchtern and Mittelkalbach, where it would join the Hannover–Würzburg high-speed line [1]. Since mid-2018, route planning has been under way for a relief line linking Fulda directly to the Erfurt line at Gerstungen [1].",
   "refs": [
    "fc4-de-kinzigtalbahn"
   ],
   "projects": []
  }
 },
 "frankfurt-munich": {
  "slowWhy": {
   "text": "On the Fürth–Würzburg line, used by long-distance trains between Munich and the Ruhr area, the 19th-century alignment with a minimum curve radius of about 600 m causes numerous speed reductions down to 100 km/h [1]. As of 2015, the stations of Neustadt (Aisch), Rottendorf and Kitzingen could only be passed at 100 km/h [1]. The line is also used throughout by many trains of the Rhine–Danube freight corridor [1]. The Nuremberg–Ingolstadt new line is designed for 300 km/h, but between Petershausen and Ingolstadt some line improvements were left out, giving a maximum of 160 or 190 km/h instead of 200 km/h throughout [2].",
   "refs": [
    "fc4-de-fuerth-wuerzburg",
    "c3-en-sfs-nuremberg-munich"
   ]
  },
  "fasterWhy": {
   "text": "A general renovation of the Fürth–Würzburg line is expected in 2031 [1]. The line is to be fitted with ETCS, and the speed through the western end of Emskirchen station and the eastern end of Neustadt (Aisch) station is to rise from 110 to 140 km/h [1]. A much larger project, a new Nuremberg–Würzburg line foreseen in the Deutschlandtakt since 2020, was due to start planning in 2024 but has been deferred indefinitely [1].",
   "refs": [
    "fc4-de-fuerth-wuerzburg"
   ],
   "projects": []
  }
 },
 "munich-berlin": {
  "slowWhy": {
   "text": "Between Nuremberg and Bamberg the line runs almost straight through the Regnitz valley and is largely passable at 160 km/h, but tighter curves between Fürth and Erlangen limit the top speed to 140 km/h [1]. The Fürth junction is the main operational constraint, as trains towards Würzburg cross the track used by trains from Bamberg [1]. Planning approval has not yet been issued for the roughly 9 km section through the Bamberg junction [1].",
   "refs": [
    "c3-de-vde8"
   ]
  },
  "fasterWhy": {
   "text": "The 83 km four-track section from Eltersdorf to Ebensfeld is being upgraded for up to 160 km/h between Nuremberg and Erlangen and up to 230 km/h between Erlangen and Ebensfeld [1]. Through Bamberg the existing line is to be widened at ground level, with the two outer tracks designed for 230 km/h and the two inner ones for 160 km/h [1]. The first expert draft of the Deutschlandtakt clock-face timetable set a scheduled Munich–Berlin journey time of 3 hours 49 minutes, and the second draft cut it to 3 hours 40 minutes [1]. Long-distance trains are to run in a new tunnel between Fürth-Bislohe and Nuremberg Hauptbahnhof [1].",
   "refs": [
    "c3-de-vde8"
   ],
   "projects": []
  }
 },
 "hamburg-berlin": {
  "slowWhy": {
   "text": "The line is an upgraded conventional railway: it was raised from 160 to up to 230 km/h over 263 km, making it the first upgraded line in Germany run at more than 200 km/h [1]. A continuous upgrade proved unaffordable, so the 230 km/h line keeps speed dips down to 160 km/h [1]. After 2004 the scheduled journey times were lengthened because DB said the original 90 to 93 minute timings had insufficient reserves and most trains could not keep them [1]. The line was fully closed for a general renovation from 1 August 2025 and reopened throughout on 14 June 2026, but full commissioning of signalling and train control on the Berlin and Hamburg approaches remains open because of delays between Berlin-Spandau and Hagenow Land [1].",
   "refs": [
    "c3-de-berlin-hamburg"
   ]
  },
  "fasterWhy": {
   "text": "The 2018 Deutschlandtakt concept envisaged a partial three- to four-track upgrade for 250 km/h between Neustadt (Dosse) and Berlin-Spandau, with further optimisations [1]. In December 2023 a planning contract was awarded to remove the single-track section in the Hamburg city area [1]. The general renovation was also to include equipping the line with ETCS [1].",
   "refs": [
    "c3-de-berlin-hamburg"
   ],
   "projects": []
  }
 },
 "hamburg-hannover": {
  "slowWhy": {
   "text": "The Uelzen–Stelle section was declared an overloaded line in December 2012 [1]. The line's utilisation is given as 126% in 2011, which means trains must run at very close intervals [1], and as 147% today [2]. Between Celle and Hamburg-Harburg, ICE, Intercity and metronom trains share the tracks with dense freight traffic [1]. One in four freight wagons in Germany starts or ends its journey in Hamburg, and the line serves Maschen, Europe's largest marshalling yard [2]. South of Celle, long-distance trains use the Hannover–Celle line via Langenhagen, which is upgraded for 200 km/h only in parts [1].",
   "refs": [
    "fc4-de-lehrte-harburg",
    "fc4-db-hh-hannover-hamburg"
   ]
  },
  "fasterWhy": {
   "text": "The preferred option adds two new tracks between Hannover and Hamburg as a new line via Soltau and Bergen, with a design speed of 250 km/h [1]. On 8 October 2026 the Bundestag adopted this preferred variant and further core demands, including up to €250 million for capacity measures and noise protection on the existing line [1]. A three-track upgrade between Lüneburg and Uelzen was among the options judged not to meet the project goals [1]. Raising the maximum speed to up to 250 km/h is to save travellers 11 minutes between Hamburg and Hannover [2].",
   "refs": [
    "fc4-db-hh-hannover-hamburg",
    "fc4-db-hh-home"
   ],
   "projects": [
    "hamburg_hannover_nbs"
   ]
  }
 },
 "hannover-frankfurt": {
  "slowWhy": {
   "text": "On the Hannover–Würzburg high-speed line the maximum speed in tunnels is generally limited to 250 km/h, and trains pass Fulda, Kassel-Wilhelmshöhe and Göttingen stations at 100 to 140 km/h [1]. Trains sensitive to side winds, including ICE 3 and ICE T sets, may run at only 200 km/h on some sections [1]. Between Fulda and Frankfurt the route follows the conventional line through the Kinzig valley, which apart from a 16 km three-track section between Hanau and Gelnhausen cleared for 200 km/h is double-track and limited to 160 km/h [2]. The Hailer-Meerholz–Fulda section was declared an overloaded line in 2008 [2].",
   "refs": [
    "c3-en-sfs-hanover-wurzburg",
    "fc4-de-frankfurt-goettingen"
   ]
  },
  "fasterWhy": {
   "text": "Construction of a four-track upgrade between Hanau and Gelnhausen has begun, with the long-distance tracks in the middle and a design speed of 230 km/h [1]. A new line from Gelnhausen towards Fulda is planned; its variant IV would run largely in tunnel, including a 10 km tunnel between Schlüchtern and Mittelkalbach, and join the Hannover–Würzburg line at Mittelkalbach [1]. Fast Fulda–Frankfurt trains would then use the high-speed line between Fulda and the Kalbach tunnel [2]. A general renewal of the Hanau–Fulda section is to equip it with ETCS Level 2, and a further planned project would remove the need for long-distance trains to reverse in the main station [1].",
   "refs": [
    "fc4-de-frankfurt-goettingen",
    "c3-en-sfs-hanover-wurzburg"
   ],
   "projects": []
  }
 },
 "hannover-berlin": {
  "slowWhy": {
   "text": "Only the 148 km new line between Oebisfelde and Staaken is built for 250 km/h; Hannover–Lehrte is upgraded for 160 km/h and Lehrte–Wolfsburg for 200 km/h, and the link from Staaken into Berlin allows 60 to 160 km/h [1]. In the great bustard protection area between the 148 and 166 km marks the maximum speed is 200 km/h [1]. On part of that stretch the overhead line was built lower, and the third track of the parallel Lehrte line was left out, so trains from it run on the new line [1].",
   "refs": [
    "c3-en-sfs-hanover-berlin"
   ]
  }
 },
 "cologne-hannover": {
  "slowWhy": {
   "text": "Between Wunstorf and Minden the line has only two tracks, so freight trains must repeatedly pull into passing loops to let faster passenger trains through [1]. This section has been classed as an overloaded line since 2012, and the line carries dense freight traffic alongside ICE, Intercity, regional and S-Bahn trains [1]. The short section between Haste and Wunstorf is not designed for 200 km/h [1].",
   "refs": [
    "c3-de-hannover-minden"
   ]
  },
  "fasterWhy": {
   "text": "A new high-speed line between Bielefeld and Hannover is planned to link the two cities in 31 minutes and is needed for the Deutschlandtakt clock-face timetable [1]. A draft federal transport plan included new tracks between Porta Westfalica and Letter designed for 230 km/h, with the Porta Westfalica–Löhne section at up to 180 km/h, saving 10 minutes [1]. The federal requirements plan lists the Hannover–Bielefeld project on condition that it achieves the journey-time cut of probably eight minutes required for the Deutschlandtakt [1].",
   "refs": [
    "c3-de-hannover-minden"
   ],
   "projects": []
  }
 },
 "hamburg-copenhagen": {
  "slowWhy": {
   "text": "There is no fixed link across the Fehmarn Belt yet: the crossing between Lolland and Fehmarn is by ferry and takes 45 minutes [1]. On that route, the Puttgarden–Lübeck line runs at 100 to 160 km/h and is still to be electrified [1]. The Jutland line via Flensburg is single-track between Tinglev and Padborg, limited to 160 km/h from Fredericia to Tinglev and 120 km/h from Tinglev to Padborg, and changes from Danish 25 kV to German 15 kV power at Padborg [2]. The Copenhagen–Ringsted high-speed line was built for 250 km/h but opened without ETCS and was limited to 180 km/h; ETCS Level 2 was completed in April 2023 [3].",
   "refs": [
    "p1-enwiki-femern",
    "fu2-de-frfl",
    "fu1-en-copenhagen-ringsted"
   ]
  },
  "fasterWhy": {
   "text": "The Fehmarnbelt tunnel is an immersed road and rail tunnel between Lolland and Fehmarn with an electrified double-track railway for up to 200 km/h [1]. Its length is given as 17.6 km in one source [1] and as 18 km by Femern A/S [2]. Femern A/S states that the train journey between Rødbyhavn and Puttgarden will take 7 minutes [2]. The fixed link is expected to shorten the rail journey from Hamburg to Copenhagen from four hours 40 minutes to two hours 30 minutes [1]. On the German approach, Puttgarden–Lübeck is to be electrified and upgraded to 200 km/h, including a new Fehmarn Sound Tunnel, and Lübeck–Hamburg is to be upgraded to 200 km/h [1].",
   "refs": [
    "p1-enwiki-femern",
    "p1-femern-home"
   ],
   "projects": [
    "fehmarnbelt"
   ]
  }
 },
 "copenhagen-stockholm": {
  "slowWhy": {
   "text": "Södra stambanan, together with Västra stambanan, is one of the most heavily trafficked lines in Sweden, used by freight trains as well as high-speed, regional, commuter and night trains [1]. Its top speed is 200 km/h, its steepest gradient 25 ‰ and its highest point 315 m above sea level [1]. The lines on the route from Stockholm via Katrineholm, Norrköping, Linköping, Nässjö and Alvesta to Malmö were built long ago, which limits the average speed, and track capacity has already reached its limit on some sections [2]. Before the Øresund Bridge's eastern bridgehead at Lernacken trains switch from Swedish 15 kV, 16.7 Hz to Danish 25 kV, 50 Hz, and the signalling changes to the Danish system on Peberholm [3].",
   "refs": [
    "c3-sv-sodra-stambanan",
    "fc4-sv-ostlanken",
    "c3-en-oresund-bridge"
   ]
  },
  "fasterWhy": {
   "text": "Ostlänken is a new double-track railway planned for speeds up to 250 km/h, with stations at Vagnhärad, Norrköping and Linköping and a branch via Nyköping [1]. It was originally planned for up to 320 km/h, but in 2018 the Swedish Transport Administration decided to design it for 250 km/h [2]. Long-distance trains would reach Linköping about 40 minutes faster than by the existing line [2]. Construction began in November 2024 [1]. In autumn 2023 the government also tasked Trafikverket with planning two more tracks between Lund and Hässleholm, a conventional railway for speeds up to 250 km/h [3].",
   "refs": [
    "fc4-sv-ostlanken",
    "fc4-en-east-link-project",
    "c3-sv-sodra-stambanan"
   ],
   "projects": [
    "ostlanken"
   ]
  }
 },
 "tallinn-riga": {
  "slowWhy": {
   "text": "The Baltic networks mainly use the 1,520 mm broad gauge, and Rail Baltica will be the region's first large-scale standard-gauge main line [1]. The Lelle–Pärnu line in Estonia was permanently closed for passenger operations on 9 December 2018, as it required a €17 million refurbishment [1]. Since January 2025 the capitals have been linked by a coordinated connection via Tartu and Valga, with Elron, Vivi and LTG Link operating different sections of the route [2]. Rail Baltica is planned as a shorter, straighter line via Pärnu [1].",
   "refs": [
    "c3-en-rail-baltica",
    "c3-en-rail-latvia"
   ]
  },
  "fasterWhy": {
   "text": "Rail Baltica is a new electrified 1,435 mm standard-gauge railway from Tallinn via Pärnu to Riga and on towards Kaunas and Warsaw [1]. Its maximum design speed for passenger trains is 249 km/h and its maximum operational speed 234 km/h; phase 1 is to be single track, with double track remaining in the project's scope [1]. Rail Baltic Estonia's preliminary timetable gave 1 hour 42 minutes from Tallinn to central Riga [2]. The project states that Rail Baltica will cut regional travel times by up to 50% [3].",
   "refs": [
    "c3-en-rail-baltica",
    "fc4-err-rb-tallinn-riga",
    "fc4-railbaltica-about"
   ],
   "projects": [
    "rail_baltica"
   ]
  }
 },
 "riga-vilnius": {
  "slowWhy": {
   "text": "Latvia's railways are primarily 1,520 mm broad gauge [1], as is most of Lithuania's network, where 1,448 km of line is single track against 459 km of double track [2]. Direct passenger trains between Vilnius and Riga operated until January 2004 [1]. A new direct connection, operated by LTG Link, launched only on 27 December 2023 [1]. The standard-gauge Rail Baltica line between the two capitals' regions is still under construction [3].",
   "refs": [
    "c3-en-rail-latvia",
    "c3-en-rail-lithuania",
    "c3-en-rail-baltica"
   ]
  },
  "fasterWhy": {
   "text": "Rail Baltica's agreed route runs from Riga through Panevėžys to Kaunas, with a Vilnius–Kaunas connection as part of the railway, built to 1,435 mm standard gauge [1]. In Lithuania 392 km of new track is to be built, including reconstruction of the Vilnius–Kaunas railway to support standard gauge [2]. The projected Vilnius–Riga travel time after completion is 1:54 [2]. The line's maximum design speed for passenger trains is 249 km/h, with a maximum operational speed of 234 km/h [1].",
   "refs": [
    "c3-en-rail-baltica",
    "c3-en-rail-lithuania"
   ],
   "projects": [
    "rail_baltica"
   ]
  }
 },
 "vilnius-warsaw": {
  "slowWhy": {
   "text": "There is no through train: because of the change of gauge at the Polish border, passengers transfer from an LTG Link train to PKP Intercity at Mockava [1]. The standard-gauge line from the Polish border to Kaunas, inaugurated on 16 October 2015, is one 119 km track alongside the broad-gauge tracks, used by diesel trains with passenger speeds of up to 120 km/h [2]. Higher speeds there depend on future electrification, a new signal system and more level crossing gates [2]. On the Polish part of the corridor, operating speeds were around 120 km/h before the current modernisation [2].",
   "refs": [
    "c3-en-rail-lithuania",
    "c3-en-rail-baltica"
   ]
  },
  "fasterWhy": {
   "text": "Rail Baltica is to carry standard-gauge trains from Kaunas to Warsaw; a 78.1 km route for the Kaunas–Polish border section was approved in May 2022 [1]. In Poland the line via Białystok and Ełk is being modernised for up to 200 km/h, and 250 km/h on some sections, reducing journey times on that stretch from over 5 h to around 3 h [1]. The Ełk–Lithuanian border section includes new line construction and new 25 kV AC electrification [1]. The projected Vilnius–Warsaw travel time after Rail Baltica's completion is 4:07 [2].",
   "refs": [
    "c3-en-rail-baltica",
    "c3-en-rail-lithuania"
   ],
   "projects": [
    "rail_baltica"
   ]
  }
 },
 "berlin-dresden": {
  "slowWhy": {
   "text": "The upgrade runs in two stages: the first gives 160 km/h with an option for 200 km/h, and 200 km/h is released only once the second stage has removed all 35 level crossings and ETCS is in service [1]. Since 4 December 2020 the section from Neuhof near Zossen to Rückersdorf can be run at 200 km/h [1]. The Gehrener Bogen and Hohenleipisch–Elsterwerda were left out of the 200 km/h plan for economic reasons at 160 km/h, and the Doberlug-Kirchhain area is at 140 km/h until a bridge is replaced [1]. As of 2025 a slow section remained near Zossen because of a large maintenance backlog [1].",
   "refs": [
    "c3-de-berlin-dresden"
   ]
  },
  "fasterWhy": {
   "text": "The Dresdner Bahn, the 14.2 km direct section between Berlin Südkreuz and Blankenfelde, opened on 14 December 2025 and cut long-distance journey times by about ten minutes [1]. The second construction stage, covering Blankenfelde–Wünsdorf-Waldstadt, Doberlug-Kirchhain station and Elsterwerda–Großenhain, was postponed in April 2026 from 2029 to the end of 2033 [1]. Near Dresden the Kottewitz–Weinböhla section is to be straightened and built with a tunnel, opening in the early 2040s [1]. In the long term a journey time of 90 minutes is targeted [1].",
   "refs": [
    "c3-de-berlin-dresden"
   ],
   "projects": []
  }
 },
 "dresden-prague": {
  "slowWhy": {
   "text": "The line follows the Vltava and Elbe valleys on level ground, and line speeds on the Prague–Děčín section range from 100 to 160 km/h [1]. North of Děčín the double-track Elbe valley line runs close to the river through the Elbe Sandstone Mountains, which gives only gentle grades but many curves, with a minimum radius of 300 m and a line speed of 160 km/h [2]. The power supply changes from 3 kV DC to 15 kV AC on the border bridge [2]. The line carries heavy freight: in 2024, 30,000 international freight trains used it [2].",
   "refs": [
    "c3-cs-praha-decin",
    "fu2-de-dedr"
   ]
  },
  "fasterWhy": {
   "text": "A new line between Dresden and Prague with a base tunnel under the Ore Mountains would cut the route from about 200 km to about 150 km and the journey to about one hour, including a stop in Ústí nad Labem [1]. Design speeds are up to 320 km/h on the Czech side and up to 200 km/h on the German side [1]. The Ore Mountains tunnel is given as 26.53 km long [1] and as 23 km, for 200 km/h with passenger and freight use [2]. The Czech high-speed strategy revised in 2026 keeps the Dresden–Prague axis via this tunnel but excludes the Středohorský tunnel [2].",
   "refs": [
    "fc4-de-nbs-dresden-prag",
    "fc4-en-hsr-czech"
   ],
   "projects": [
    "czech_vrt"
   ]
  }
 },
 "prague-vienna": {
  "slowWhy": {
   "text": "The route uses the Prague–Česká Třebová line, the busiest in Czechia, where the Choceň–Ústí nad Orlicí section has a line speed of 70 km/h [1]. The Brno–Česká Třebová and Brno–Břeclav lines have a maximum speed of 160 km/h, and the power supply changes from 3 kV DC to 25 kV AC south of Svitavy [2][3]. In Austria, the double-track Nordbahn has a line speed of 140 km/h and changes from 25 kV 50 Hz to 15 kV 16.7 Hz at the border [4]. Since late 2013 only the Drösing–Stillfried section towards Vienna allows 140 km/h, while 120 km/h applies in the opposite direction [4].",
   "refs": [
    "fu1-cs-praha-ceska-trebova",
    "fu2-cs-brct",
    "c6-cs-breclav-brno",
    "fu2-de-nord"
   ]
  },
  "fasterWhy": {
   "text": "The Czech high-speed plan includes route RS1 from Prague to Brno and route RS2 from Brno via Břeclav towards Vienna, with lines designed for up to 320 km/h [1]. The strategy revised in 2026 covers the Prague–Brno spine and about one-third of the link from Brno to Vienna, ending near Rakvice [1]. In Austria, the Nordbahn between Wien Süßenbrunn and the border has been under renewal since early 2022 for 160 km/h, with 200 km/h planned from Stillfried to the border near Břeclav [2].",
   "refs": [
    "fc4-en-hsr-czech",
    "fu2-de-nord"
   ],
   "projects": [
    "czech_vrt"
   ]
  }
 },
 "berlin-poznan": {
  "slowWhy": {
   "text": "Frankfurt (Oder)–Poznań is a conventional double-track line with a line speed of 160 km/h; after the EU-funded upgrade, most of it, the Poznań Górczyn–Zbąszyń and Szczaniec–Rzepin sections, can be run at 160 km/h [1]. At Oderbrücke station near Frankfurt (Oder), the German 15 kV AC system meets the Polish 3 kV DC system [1]. Between Berlin and Frankfurt (Oder) the upgrade is only for up to 160 km/h, and the raise to 160 km/h is now planned only from Köpenick eastwards [2]. The Berlin–Frankfurt (Oder) section also carries busy freight traffic between Poland and Germany [2].",
   "refs": [
    "c3-de-frankfurt-poznan",
    "fc4-de-berlin-frankfurt-oder"
   ]
  },
  "fasterWhy": {
   "text": "The German upgrade project for Berlin–Frankfurt (Oder) aims to cut the journey on that 85 km section to 36 minutes at up to 160 km/h [1]. ETCS is to be installed between Erkner and Frankfurt (Oder), with Level 1 in Frankfurt and Level 2 on the rest of the section [1].",
   "refs": [
    "fc4-de-berlin-frankfurt-oder"
   ],
   "projects": []
  }
 },
 "warsaw-poznan": {
  "slowWhy": {
   "text": "Line 3 from Warsaw towards Poznań is electrified and mostly double-track; its design speed is 160 km/h, but depending on the section it allows speeds from 60 km/h to 160 km/h [1]. Freight traffic runs mainly on the long Warszawa Gołąbki – Swarzędz section, which is part of Rail Freight Corridor 8 [1]. The line is on the list of lines with no or limited available capacity, and it has regular 4-hour technical breaks at night [1].",
   "refs": [
    "c3-pl-linia-3"
   ]
  },
  "fasterWhy": {
   "text": "The planned high-speed Y line is to link Warsaw, Łódź, Wrocław and Poznań, with a maximum speed of 350 km/h and 25 kV AC power [1]. In the variant chosen in 2020 it passes through Łódź in a tunnel built for this railway, and a contract for the high-speed tunnel under Łódź was signed on 27 June 2025 [1]. The planned Warsaw–Poznań journey time is 1:35 h [1]. On the existing line 3, capacity between Warsaw and Kutno is to be improved, including expansion to four tracks on the approach into Warsaw [2].",
   "refs": [
    "fc4-pl-kdp-y",
    "c3-pl-linia-3"
   ],
   "projects": [
    "poland_y"
   ]
  }
 },
 "warsaw-wroclaw": {
  "slowWhy": {
   "text": "EIP services from Warsaw to Wrocław run via the CMK line, Częstochowa and Opole [1]. An earlier plan for a Y-shaped line from Warsaw via Łódź, splitting into branches to Wrocław and Poznań, with construction planned to begin around 2014, was cancelled in 2011 due to insufficient funding [1]. The CMK itself is used mainly by long-distance trains linking Warsaw with Kraków, Katowice and Wrocław [2].",
   "refs": [
    "c3-en-hsr-poland",
    "c3-pl-cmk"
   ]
  },
  "fasterWhy": {
   "text": "The CPK programme revives the Y line: a new line from Warsaw via the CPK airport to Łódź, with a tunnel under Łódź, and branches from near Sieradz to Wrocław and Poznań [1][2]. The line is planned for a maximum speed of 350 km/h with 25 kV AC power [2]; the new Polish high-speed lines are designed for up to 350 km/h, with operational speeds of up to 250 km/h [1]. The planned Warsaw–Wrocław journey time is 1:40 h [2]. Preparatory works for the Łódź tunnel boring machine chambers were contracted in December 2023 [2].",
   "refs": [
    "c3-en-hsr-poland",
    "fc4-pl-kdp-y"
   ],
   "projects": [
    "poland_y"
   ]
  }
 },
 "warsaw-krakow": {
  "slowWhy": {
   "text": "The Central Rail Line (CMK) was designed in 1970–1971 for 200–250 km/h, with curve radii of 4000 m [1]. Its geometry, track and switches suit 250 km/h, but the power supply suits 220 km/h, and the line is equipped with ETCS Level 1 [1]. The 200 km/h limit applies on parts of the line, and in the first half of 2024 it was temporarily lowered to 160 km/h while ETCS Level 1 was switched off during the change to Level 2 [1].",
   "refs": [
    "c3-pl-cmk"
   ]
  },
  "fasterWhy": {
   "text": "PKP PLK plans to raise the CMK maximum speed from 200 km/h to 250 km/h, no earlier than December 2027, once ETCS Level 2 replaces Level 1 [1]. ETCS Level 2 is to be installed on the 210 km section from Korytów to Zawiercie, controlled from a local control centre in Idzikowice [1]. In April 2026 PKP PLK began fitting the last GSM-R base station on the line, with 35 radio sites built along about 224 km [1].",
   "refs": [
    "c3-pl-cmk"
   ],
   "projects": []
  }
 },
 "krakow-vienna": {
  "slowWhy": {
   "text": "The route changes electrification system more than once: the Austrian Nordbahn uses 15 kV and the short Czech section from the border to Břeclav 25 kV [1], while the Přerov–Břeclav line uses both 3 kV DC and 25 kV AC, with the change point at Říkovice [2]. On the Nordbahn, the Drösing–Stillfried section has allowed 140 km/h towards Vienna since late 2013, while only 120 km/h is allowed in the other direction [1]. The renewal of the roughly 66 km Austrian line is being carried out while trains keep running [1]. Přerov–Bohumín has a top speed of 160 km/h and is one of the busiest lines in the Czech Republic [3].",
   "refs": [
    "c4-de-nordbahn",
    "c4-cs-prerov-breclav",
    "c4-cs-prerov-bohumin"
   ]
  },
  "fasterWhy": {
   "text": "Since early 2022 the Nordbahn between Wien Süßenbrunn and Bernhardsthal at the state border has been undergoing a comprehensive renewal and is being equipped for a top speed of 160 km/h [1]. From Stillfried to the state border near Břeclav the top speed is to be raised to 200 km/h [1]. The works also remove all 18 level crossings on the line [1].",
   "refs": [
    "c4-de-nordbahn"
   ],
   "projects": []
  }
 },
 "vienna-budapest": {
  "slowWhy": {
   "text": "The Austrian Ostbahn, which leaves Austria at Nickelsdorf, is double-track throughout, with a line speed of 140 km/h, 15 kV power and PZB train protection [1]. Border controls at the crossing ended in late 2007 [1]. The Hungarian line from Budapest to Hegyeshalom is electrified at 25 kV 50 Hz and has a top speed of 160 km/h, but several sections are slower, for example 120 km/h from Kelenföld to Budaörs and 140 km/h over the 52 km from Biatorbágy to Tata [2]. The Kelenföld–Tatabánya section was built as a single track on a winding local alignment and had to be rebuilt with a series of alignment corrections [2].",
   "refs": [
    "c4-de-ostbahn",
    "c4-hu-mav1"
   ]
  },
  "fasterWhy": {
   "text": "Modernisation of the Hungarian line continued from 1994; since 1997 trains can reach 160 km/h, which cut the Vienna–Budapest journey to 3 hours for InterCity trains [1]. A high-speed line between Paris and Istanbul is only a distant prospect [1]. On the Austrian side the existing line is being modernised: many stations and stops have been renewed, and a level crossing at Götzendorf an der Leitha has been replaced by an overpass [2]. Götzendorf station is also to get overtaking tracks long enough for freight trains [2].",
   "refs": [
    "c4-hu-mav1",
    "c4-de-ostbahn"
   ],
   "projects": []
  }
 },
 "budapest-belgrade": {
  "slowWhy": {
   "text": "The Hungarian section, from Budapest to the Kelebia border crossing, was closed to all trains from 1 May 2022 for reconstruction [1]. Before the rebuild it was single track for most of its length, and the age of the track limited it to 80 km/h along the whole line [1]. Freight trains returned on 27 February 2026, but passenger restart targets were missed because the train-control system was not yet in use [1]. In Serbia the line reopened only for slower trains on 8 October 2025, and a direct fast train that was due from 13 December 2026 has been deferred again [2].",
   "refs": [
    "c4-hu-kelebia",
    "fc4-seat61-serbia"
   ]
  },
  "fasterWhy": {
   "text": "The Belgrade–Budapest railway upgrade rebuilds the 350 km line for up to 200 km/h on the Serbian section and 160 km/h on the Hungarian section [1]. The Serbian part, the \"Soko\" line from Belgrade via Novi Sad to Subotica, opened on 8 October 2025; the article's infobox gives 3 October 2025 [1]. The Hungarian section is now double track and usable at 160 km/h [2]. Sources give the planned Budapest–Belgrade journey both as 3h 15m and as three and a half hours, down from eight hours, and trains are to stop for 30 minutes at Kelebia for a shared Hungarian-Serbian passport inspection [1].",
   "refs": [
    "c4-en-bud-bgd",
    "c4-hu-kelebia"
   ],
   "projects": [
    "belgrade_budapest"
   ]
  }
 },
 "belgrade-nis": {
  "slowWhy": {
   "text": "The European Investment Bank states that the Belgrade–Niš trip currently takes at least six hours by train, against around three hours by car [1]. Serbia's president, quoted by the bank, said the journey took eight hours when the railway was built in 1884 and takes six and a half hours now [1].",
   "refs": [
    "fc4-eib-belgrade-nis-story"
   ]
  },
  "fasterWhy": {
   "text": "The Belgrade–Niš railway (Corridor X) modernisation upgrades the line of about 230 km, modernising existing track in some parts and building track duplications and sections on new alignment in others [1]. It is backed by a €2.2 billion EU package that includes a €1.1 billion EIB loan, a €550 million EBRD loan and up to €598 million in EU grants [2]. Trains are to reach up to 200 km/h on about 56% of the reconstructed 228 km line, built in three stages: Belgrade–Velika Plana, Velika Plana–Paraćin and Paraćin–Niš [3]. The Stalać–Đunis section is upgraded to 160 km/h with track duplication [4]. The EIB says the trip will take less than two hours [2]; English Wikipedia reports 1 hour and 40 minutes instead of 6 hours and a half [3].",
   "refs": [
    "fc4-eib-belgrade-nis",
    "fc4-eib-belgrade-nis-story",
    "fc4-en-bbsa-railway",
    "fc4-eib-stalac-djunis"
   ],
   "projects": [
    "belgrade_nis"
   ]
  }
 },
 "belgrade-zagreb": {
  "slowWhy": {
   "text": "The Croatian M104 line is an electrified double-track railway with a maximum operating speed of 160 km/h [1]. The Serbian Belgrade–Šid line is electrified and mostly double-tracked, with operating speeds given as 100 to 200 km/h [2]. The through Zagreb–Belgrade train was suspended during the pandemic and has not resumed [3].",
   "refs": [
    "c4-en-m104",
    "fc4-en-belgrade-sid",
    "fc4-seat61-serbia"
   ]
  }
 },
 "toulouse-marseille": {
  "slowWhy": {
   "text": "The route uses conventional lines electrified at 1,500 V DC [1][2]. Between Toulouse-Matabiau and Carcassonne the speed limit for Intercités trains in 2012 was 160 km/h, and east of Lézignan-Corbières the line becomes more winding to cross the Corbières massif [1]. On the Tarascon–Sète line the limit for TGVs in 2012 was 160 km/h, with 60 km/h for all trains through Montpellier-Saint-Roch and Sète stations [2]. Freight, regional and long-distance trains share a single route, which is very busy between Nîmes and Béziers despite the Nîmes–Montpellier bypass [3].",
   "refs": [
    "c4-fr-bordeaux-sete",
    "c4-fr-tarascon-sete",
    "p3-lnmp-home"
   ]
  },
  "fasterWhy": {
   "text": "Part of the long-distance and freight traffic on the Tarascon–Sète line was to move to the Nîmes–Montpellier bypass [1]. The Narbonne–Sète section is to be paralleled by the new Montpellier–Perpignan line, with connections to the existing line [2]. A further new line between Toulouse and Narbonne, extending a possible Bordeaux–Toulouse high-speed line, has been studied [2].",
   "refs": [
    "c4-fr-tarascon-sete",
    "c4-fr-bordeaux-sete"
   ],
   "projects": []
  }
 },
 "toulouse-barcelona": {
  "slowWhy": {
   "text": "Between Toulouse and Narbonne trains use the classic Bordeaux–Sète line, electrified at 1500 V DC, where the 2012 Intercités limits were 155 to 160 km/h; after Lézignan-Corbières the route becomes more sinuous, with curves and reverse curves to cross the Corbières massif [1]. Narbonne–Perpignan is the classic line opened in 1858 [2]. South of Perpignan the 44.4 km Perpignan–Figueres line crosses the border in an 8.3 km tunnel; its maximum speed is 350 km/h, but the commercial maximum is 300 km/h [3]. A design speed of 290 km/h is also given for that section, and 290 km/h is the maximum between Figueres and Barcelona [4].",
   "refs": [
    "c2-fr-bordeaux-sete",
    "c4-en-narbonne-portbou",
    "c4-fr-perpignan-figueras",
    "c4-es-lav-mzbf"
   ]
  },
  "fasterWhy": {
   "text": "The Montpellier–Perpignan new line (LNMP) is to be built in two phases, Montpellier–Béziers and Béziers–Perpignan, with new stations at Béziers Est and Narbonne Ouest [1]. The Narbonne station is to be built over the classic line, allowing platform transfers to the line to Carcassonne, and a triangle junction north of it will link the new line with the Carcassonne line without passing through the city centre [2]. The line is 150 km long, with an operational speed of 220 km/h and a design speed of 350 km/h, and the Béziers–Toulouges section is for passenger traffic only [2]. The whole project is estimated at 6.12 billion euros [1].",
   "refs": [
    "fc4-lnmp-presentation",
    "fc4-en-lgv-montpellier-perpignan"
   ],
   "projects": [
    "lnmp_france"
   ]
  }
 },
 "barcelona-marseille": {
  "slowWhy": {
   "text": "The LGV Méditerranée has been connected to the Nîmes–Montpellier bypass since December 2017, but between Montpellier and Perpignan there is still no new line: the Montpellier–Perpignan line is the missing link between that bypass and the 45 km Perpignan–Figueres line [1][2]. On this gap, freight, regional and long-distance trains share a single route, which is very busy between Nîmes and Béziers and saturated at peak hours between Montpellier and Béziers [3][4]. The existing line between Narbonne and Sète is electrified at 1,500 V DC, while the LGV Méditerranée uses 25 kV 50 Hz [5][1].",
   "refs": [
    "c2-fr-lgv-med",
    "p3-enwiki-lnmp",
    "p3-lnmp-home",
    "p3-lnmp-global",
    "c4-fr-bordeaux-sete"
   ]
  },
  "fasterWhy": {
   "text": "The Montpellier–Perpignan new line (LNMP) is planned in two phases, Montpellier–Béziers and Béziers–Perpignan, with 150 km of new line, 30 km of connections and two new stations, Béziers Est and Narbonne Ouest [1]. The Montpellier–Béziers and Rivesaltes–Toulouges sections are to carry mixed freight and passenger traffic, and Béziers–Toulouges passengers only [2]. Its operational speed is given as 220 km/h and its design speed as 350 km/h [2], and its maximum commercial speed as 220/320 km/h [3]. Phase 1 was declared of public utility on 16 February 2023 [4].",
   "refs": [
    "p3-lnmp-global",
    "p3-enwiki-lnmp",
    "fc4-fr-lnmp",
    "p3-lnmp-home"
   ],
   "projects": [
    "lnmp_france"
   ]
  }
 },
 "madrid-valencia": {
  "slowWhy": {
   "text": "The line is fit for 350 km/h, but the authorised speeds between Madrid and Valencia reach at most 300 km/h [1]. Leaving Madrid Chamartín, trains pass under Madrid Puerta de Atocha through a single-track tunnel [1]. From the Torrejón de Velasco junction the authorised speed starts at 200 km/h, then 285 and 300 km/h, with short stretches at 270 and 245 km/h further on [1]. On the approach to Valencia Joaquín Sorolla the limits step down from 245 km/h to 30 km/h [1].",
   "refs": [
    "c4-es-lav-levante"
   ]
  }
 },
 "valencia-barcelona": {
  "slowWhy": {
   "text": "The Valencia–Sant Vicenç de Calders line is 1,668 mm Iberian gauge [1]. Its renovated sections were built for 220 km/h, above the 200 km/h limit of conventional Spanish signalling, and today trains may exceed 200 km/h on them only where ERTMS is installed [2]. Two subsections that reuse the old infrastructure, Castellón–Moncófar and Alboraya–Valencia, are limited to 160 km/h [2]. The corridor lines carry both passengers and freight, and commuter (Cercanías) traffic saturates the Valencia–Castellón section [2].",
   "refs": [
    "c4-en-valencia-svc",
    "p4-es-wiki-corredor-med"
   ]
  },
  "fasterWhy": {
   "text": "Within the Mediterranean Corridor, the roughly 200 km Tarragona–Valencia section is planned to be unified on international gauge, with commercial speeds of up to 200 km/h [1]. The renovated sections already have dual-gauge sleepers so that they can be changed easily to standard gauge [1]. Moving the tracks to 1435 mm standard gauge requires a planned full closure of about six months between Tarragona and Castellón [1]. Between Valencia and Castellón, a third rail on one of the existing tracks already lets standard-gauge AVE trains run on the conventional line [1]. A new cut-off replaced the single-track Vandellós–Tarragona section, about 40 km long with a 160 km/h maximum, which was taken out of service on 12 January 2020 [1].",
   "refs": [
    "p4-es-wiki-corredor-med"
   ],
   "projects": [
    "mediterranean_corridor_es"
   ]
  }
 },
 "bilbao-barcelona": {
  "slowWhy": {
   "text": "Bilbao is linked to the Ebro valley and Zaragoza by the Iberian-gauge Casetas–Bilbao line, opened in 1863 and 233.8 km long, which climbs steep grades at the Orduña pass [1]. Trains between Barcelona and the north of Spain join the high-speed line by changing gauge near Zaragoza, at the Plasencia de Jalón-Grisén gauge changer [2]. On the high-speed line, built for 350 km/h, the commercial maximum is 300 km/h [2].",
   "refs": [
    "c4-es-castejon-bilbao",
    "c4-es-lav-mzbf"
   ]
  },
  "fasterWhy": {
   "text": "The Basque Y is a high-speed rail network being built between Bilbao, Vitoria-Gasteiz and San Sebastián [1]. It will include a connection to the Navarrese Corridor, a high-speed line projected between Zaragoza and Pamplona [1]. Two alternative routes for the connection with Pamplona, one via Vitoria-Gasteiz and one via Ezkio/Itsaso, are under debate [1].",
   "refs": [
    "fc4-en-basque-y"
   ],
   "projects": []
  }
 },
 "paris-basel": {
  "slowWhy": {
   "text": "The LGV Rhin-Rhône is run at 320 km/h, but it has no high-speed link to the Paris region: trains must use the conventional network via Dijon to reach the LGV Sud-Est [1]. Only the first phase of its eastern branch has been built [1]. The section of about 35 km from Petit-Croix to Lutterbach, near Mulhouse, belongs to a second phase whose works have never been funded [1]. Between Mulhouse and the Swiss border, TGV speed limits on track 1 were given for 2012 as 130 km/h, then 160 and 200 km/h, falling to 160 km/h to Saint-Louis and 130 km/h to the border [2].",
   "refs": [
    "c4-fr-lgv-rhin-rhone",
    "c4-fr-strasbourg-stlouis"
   ]
  },
  "fasterWhy": {
   "text": "The second phase of the eastern branch would add 50 km of new line, 35 km at the eastern end and 15 km at the western end, with costs estimated at 850 million euros and 310 million euros respectively [1]. The 50 km would save 7 minutes on a Paris–Mulhouse TGV with its current stops [1]. The go-ahead for tenders and works has not been given, and the 15 km section towards Dijon appears to have been abandoned [1]. A western branch through Dijon, intended to speed up links with the Paris region, has been postponed [1].",
   "refs": [
    "c4-fr-lgv-rhin-rhone"
   ],
   "projects": []
  }
 },
 "paris-geneva": {
  "slowWhy": {
   "text": "After the LGV Sud-Est, trains reach Geneva over the Haut-Bugey line, which is not a high-speed line but a classic line joining the LGV Sud-Est and the Lyon–Geneva line [1]. The single-track line runs 65 km through the Jura with gradients of 29 ‰ and curves down to a radius of 250 m [1]. The steep terrain and tight curves (down to 292 m) keep trains to no more than 120 km/h [1]. Several sections are limited to 90–100 km/h, the Cize-Bolozon viaduct to 80 km/h, and most crossing loops to 60 km/h [1].",
   "refs": [
    "c4-fr-haut-bugey"
   ]
  }
 },
 "paris-luxembourg": {
  "slowWhy": {
   "text": "The first phase of the LGV Est runs 300 km from Vaires-sur-Marne to Baudrecourt, where it joins the conventional Metz–Saarbrücken and Metz–Strasbourg lines [1]. The line from Metz to the Luxembourg border at Zoufftgen is a conventional line with speed limits of 110 km/h from Metz-Ville to Woippy, 160 km/h on to near Thionville, 130 km/h into Thionville, then 140 and 150 km/h to the border [2]. It has four tracks from Woippy to Thionville and two elsewhere, and carries TGV, regional and freight trains [2].",
   "refs": [
    "c4-fr-lgv-est",
    "c4-fr-metz-zoufftgen"
   ]
  }
 },
 "strasbourg-basel": {
  "slowWhy": {
   "text": "The Alsace plain line has long straight sections that allow high speeds, especially between Strasbourg and Mulhouse, and TGVs may run at up to 220 km/h [1]. Speeds are lower at both ends: for 2012, TGV limits on track 1 were given as 130 km/h leaving Strasbourg, 200 km/h through Colmar station and from Richwiller to Mulhouse, and 130 to 200 km/h between Mulhouse and the Swiss border [1]. Passenger traffic keeps growing and freight trains remain numerous, so the line's capacity is reaching its limits [1].",
   "refs": [
    "c4-fr-strasbourg-stlouis"
   ]
  },
  "fasterWhy": {
   "text": "To relieve the capacity limits, a third track was laid between Fegersheim and Benfeld in 2007 to 2009, as two long overtaking sections either side of Erstein [1]. The works cost 93 million euros [1]. Earlier, after the TER 200 entered service in the early 1990s, the signalling was modernised with automatic block signalling and KVB pre-warning to allow 200 km/h, then 220 km/h for TGVs [1]. Since 2022 the line has had ETCS level 1 signalling under the European rail freight corridors [1].",
   "refs": [
    "c4-fr-strasbourg-stlouis"
   ],
   "projects": []
  }
 },
 "strasbourg-luxembourg": {
  "slowWhy": {
   "text": "The LGV Est is laid out as a 'fishbone', which suits journeys to and from Paris but is much less convenient for intercity services between eastern cities [1]. For Metz–Strasbourg, the high-speed line connects to the conventional network near Baudrecourt through the Lucy connection, which is largely single-track [1]. North of Metz, the line to the Luxembourg border has speed limits between 110 km/h, from Metz-Ville to Woippy, and 160 km/h [2].",
   "refs": [
    "c4-fr-lgv-est",
    "c4-fr-metz-zoufftgen"
   ]
  }
 },
 "brussels-luxembourg": {
  "slowWhy": {
   "text": "Line 162 runs south-east through part of the Ardennes and has a very winding alignment on some sections [1]. Infrabel states that the Brussels–Luxembourg axis 3 has as many as 150 curves, which explains why its reference speed is only 130 km/h [2]. Fairly tight curves near Mirwart limit train speeds, the profile includes several 16 ‰ ramps, and the maximum speed is 130 km/h between Ciney and Libramont and 160 km/h elsewhere [1]. The electrification changes from 3,000 V DC to 25 kV AC at Hatrival [1].",
   "refs": [
    "c4-fr-ligne162",
    "fc4-infrabel-axis3"
   ]
  },
  "fasterWhy": {
   "text": "Infrabel has carried out maintenance and modernisation works on line 162 since 2007, aiming to raise the reference speed from 130 km/h to 160 km/h [1]. Infrabel's axis 3 programme straightens curves, widens the space between tracks to 2.25 m, modernises Jemelle, Gembloux, Ciney and Arlon stations and converts the electrification from 3 kV to 25 kV, which could save an estimated 11 to 20 minutes of travel time [2]. Paperjam reports a potential Brussels–Luxembourg time of 2 hours 3 minutes, a 50-minute saving, based on new track, signalling and overhead lines, about ten straightened bends and 160 km/h on most of the route; it does not guarantee that all trains will take that time, and train paths at Hollerich remain restricted for longer [3].",
   "refs": [
    "c4-fr-ligne162",
    "fc4-infrabel-axis3",
    "fc3-pj-eurocap"
   ],
   "projects": [
    "eurocap_rail"
   ]
  }
 },
 "nice-genoa": {
  "slowWhy": {
   "text": "The Ligurian coast line west of Genoa was built single-track because of the difficult terrain, running almost at sea level along the shore [1]. Sections between Andora and Albenga and between Loano and Finale Ligure are still single-track [1]. Ventimiglia is the border station where Italian and French trains terminate [1]. Between Nice and Ventimiglia the rugged relief brings gradients of up to 8‰, and the Côte d'Azur terrain keeps curves tight and speeds fairly low [2].",
   "refs": [
    "c4-it-genova-ventimiglia",
    "c2-fr-marseille-vintimille"
   ]
  },
  "fasterWhy": {
   "text": "Final design is under way for doubling the last stretch between Finale Ligure and Andora [1]. The new double-track route will be about 32 km long, 25 km of it in tunnel and 7 km on viaduct, and will replace the existing alignment, which is partly still single-track [1]. An earlier double-track diversion between Andora and San Lorenzo al Mare, almost entirely in tunnel, opened in December 2016 [1]. New double-track sections on the Genoa–Ventimiglia line are cleared for 200 km/h [2].",
   "refs": [
    "c4-it-genova-ventimiglia",
    "c2-fr-lnpca"
   ],
   "projects": []
  }
 },
 "genoa-florence": {
  "slowWhy": {
   "text": "The Sestri Levante–La Spezia section was the hardest part of the line to build: it had to run along the sea for long stretches, as in places it still does, and follow the winding coast to limit the number and length of tunnels [1]. That section alone needed 51 tunnels totalling over 28 km of its 44 km [1]. The line was built entirely single-track and its doubling was only completed in 1970 [1]. Beyond Riva Trigoso the line is cleared for higher speeds thanks to a more recent inland doubling, before crossing the Cinque Terre from Monterosso [1].",
   "refs": [
    "c4-it-genova-pisa"
   ]
  },
  "fasterWhy": {
   "text": "Between Pisa and Florence, trains use the Leopolda line via Empoli, which is the subject of several upgrade projects, including speeding up the section between Empoli and Montelupo-Capraia [1]. A project to quadruple the line between Florence and Pisa is under study [1].",
   "refs": [
    "fc4-it-ferrovia-leopolda"
   ],
   "projects": []
  }
 },
 "venice-bologna": {
  "slowWhy": {
   "text": "Frecciarossa and Italo services cover Padua–Venezia Mestre on a dedicated high-speed line [1], which has a line speed of 220 km/h [2]. South of Padua the route follows the conventional Padua–Bologna line through Rovigo and Ferrara [3], which has been fully double track and electrified since 2006 [3]. The line is shared by Trenitalia and Trenitalia Tper regional trains and by long-distance services, high-speed and other, of Trenitalia and Italo [3].",
   "refs": [
    "c1-it-milano-venezia",
    "fc4-en-hsr-italy",
    "c4-it-padova-bologna"
   ]
  }
 },
 "bologna-bari": {
  "slowWhy": {
   "text": "South of Ancona the Adriatic line is almost entirely double track, except for the section between Termoli and Lesina [1], the only single-track stretch, about 33 km long [1]. Pescara Centrale–San Severo uses axle-counter block signalling [1], and the line allows maximum speeds between 135 and 180 km/h on Ancona–Pescara Centrale and San Severo–Bari Torre a Mare, and of about 150 km/h on Pescara Centrale–San Severo [1].",
   "refs": [
    "c4-it-adriatica"
   ]
  },
  "fasterWhy": {
   "text": "Upgrading works from 2015 to 2018 raised the maximum speed on some sections of the line to 200 km/h [1]. Since 30 August 2023 the Termoli–Lesina section, the last single-track stretch, has been doubled on a new alignment [1], which moves part of the line inland to prevent interruptions caused by sea storms and river floods [1]. Since 2024 the overhead line on Pescara–Termoli has been modernised to allow line speeds of up to 200 km/h [1].",
   "refs": [
    "c4-it-adriatica"
   ],
   "projects": [
    "adriatic_hsr_italy"
   ]
  }
 },
 "zurich-innsbruck": {
  "slowWhy": {
   "text": "The Arlberg railway was built as a single-track line and is only partly double track today; the Ötztal–Kronburg, Landeck-Zams–Schnann and Klösterle–Bludenz sections are single track [1]. Its ramps reach 26 ‰ on the east side and 34 ‰ on the west, with a steepest point of 35 ‰, and minimum curve radii of 300 m and 242 m [1]. The line speed is 160 km/h, but some sections east of St. Anton allow only up to 140 km/h, and the single-track descent into Bludenz is limited to 70 km/h [1].",
   "refs": [
    "c4-de-arlbergbahn"
   ]
  },
  "fasterWhy": {
   "text": "Double track is planned between Imst and Imsterberg, but a full double-track upgrade is not included in the ÖBB framework plan 2023–2028; the ÖBB target network 2040 contains further measures that are not yet specific [1]. A planned new line between Braz and Bludenz was not built for now; instead a 1.2 km section at the east end of Bludenz station, in the Klosterbogen, is to be doubled [1]. On that section the permitted speed is to rise from 70 km/h to 100 km/h [1].",
   "refs": [
    "c4-de-arlbergbahn"
   ],
   "projects": []
  }
 },
 "innsbruck-salzburg": {
  "slowWhy": {
   "text": "On the Lower Inn Valley line only the new line between Kundl and Baumkirchen, largely in tunnels, is designed for mixed traffic up to 220 km/h; the line's listed speed is 160 km/h and its maximum grade 27 per mille [1]. The Rosenheim–Salzburg line in Bavaria has a line speed of 160 km/h and has three tracks only between Freilassing and Salzburg [2]. The Rosenheim–Freilassing section is to be closed from 7 February to 9 July 2027 for corridor renewal, with long-distance trains to Salzburg diverted via Mühldorf [2].",
   "refs": [
    "c5-de-unterinntalbahn",
    "c5-de-rosenheim-salzburg"
   ]
  },
  "fasterWhy": {
   "text": "The Brenner Northern Approach, called the new Lower Inn Valley line in Tyrol, is to add two new tracks to most of the existing Munich–Rosenheim–Kufstein–Innsbruck route [1]. Its Radfeld–Schaftenau section, about 19 km long, leaves the existing line at Schaftenau in Langkampfen, runs in shorter tunnels and troughs along the A 12 motorway and then in a tunnel of almost ten kilometres along the southern Angerberg to the Radfeld/Kundl junction [1]. The line speed between Osterseeon and Radfeld is 230 km/h [1]. The environmental impact decision for this section became final in November 2021 [1].",
   "refs": [
    "fc4-de-brenner-nordzulauf"
   ],
   "projects": [
    "brenner_north_de"
   ]
  }
 },
 "salzburg-vienna": {
  "slowWhy": {
   "text": "Between St. Pölten and Linz a new two-track line built close to the old one gives four tracks, and the new sections are designed for up to 250 km/h [1]. Some points remain slower: directly after St. Pölten Hauptbahnhof a right-hand curve can only be run at 80 km/h [1]. The section from Linz Kleinmünchen into Linz Hauptbahnhof, which includes the Linz marshalling yard, has only two tracks [1]. Between Köstendorf and Salzburg the capacity of the existing line does not allow more trains [1].",
   "refs": [
    "c5-de-westbahn"
   ]
  },
  "fasterWhy": {
   "text": "The Westbahn is to have four tracks throughout from Vienna to Wels, as two two-track lines linked at crossover points [1]. On the Linz–Wels part, work on the western end of Linz Hauptbahnhof began in 2019 and construction of the Marchtrenk – Wels section officially started in November 2021 [1]. A further four-track expansion is planned over the 21 km between Köstendorf and Salzburg-Kasern, partly in the Flachgauertunnel [1]. Once the expansion is complete, the journey time from Vienna to Salzburg is to be about two hours [1].",
   "refs": [
    "c5-de-westbahn"
   ],
   "projects": []
  }
 },
 "munich-salzburg": {
  "slowWhy": {
   "text": "Trains run via Rosenheim on two conventional lines, Munich–Rosenheim and Rosenheim–Salzburg, each with a line speed of 160 km/h [1][2]. Rosenheim–Salzburg is double track, with a third track only between Freilassing and Salzburg [2]. Both lines meet at the Rosenheim junction, which Deutsche Bahn's Brenner project office describes as heavily loaded [3]. DB InfraGO announced that the Rosenheim–Freilassing section will be closed for 150 days, from 7 February to 9 July 2027, for renewal, with long-distance trains to Salzburg diverted via Mühldorf [2].",
   "refs": [
    "fu1-de-muenchen-rosenheim",
    "c5-de-rosenheim-salzburg",
    "fc4-db-brenner-nordzulauf-projektueberblick"
   ]
  }
 },
 "zurich-bern": {
  "slowWhy": {
   "text": "The Mattstetten–Rothrist new line is 45.079 km long, with a line speed of 200 km/h and a maximum gradient of 20‰ [1]. Towards Zürich, on the Heitersberg line, a realigned entry at Rupperswil with a larger curve radius allows 140 km/h between Rupperswil and Lenzburg [2]. Between Aarau and Olten, a section with only two tracks long had to be shared by international, national and freight trains [3].",
   "refs": [
    "c5-de-nbs-mattstetten-rothrist",
    "fc4-de-heitersberglinie",
    "fc4-de-eppenbergtunnel"
   ]
  },
  "fasterWhy": {
   "text": "The Eppenberg tunnel, the core of a new section, completed four tracks between Aarau and Olten and replaced an alignment with a tight curve at Schönenwerd [1]. Its full opening is given as 13 December 2020 [1] and as the end of 2021 [2]. A further upgrade of the Heitersberg line, including a Chestenberg tunnel between Rupperswil and Gruemet, was dropped because of its high cost of up to CHF 7 billion [2]. In the long term, a direct link from Zürich Altstetten to Rupperswil with a 30 km tunnel is planned instead [2].",
   "refs": [
    "fc4-de-eppenbergtunnel",
    "fc4-de-heitersberglinie"
   ],
   "projects": []
  }
 },
 "basel-bern": {
  "slowWhy": {
   "text": "Between Basel and Olten the line crosses the Jura through the Hauenstein Base Tunnel, a single bore 8134 m long with a maximum speed of 140 km/h [1]. The Hauenstein base line is one of the busiest railway lines in Switzerland and part of the north–south freight axis, and the high traffic threatens a capacity bottleneck [1]. When the base tunnel is closed, fast trains use the old summit line, which takes about four minutes longer [1]. On the Mattstetten–Rothrist new line towards Bern, trains run at up to 200 km/h [2].",
   "refs": [
    "c5-de-hauenstein",
    "c5-de-nbs-mattstetten-rothrist"
   ]
  },
  "fasterWhy": {
   "text": "The Adler tunnel, just over 5 km long between Muttenz and Liestal, bypasses the Pratteln bottleneck [1]. A third Jura crossing, the Wisenberg tunnel between Liestal or Sissach and Olten, has been discussed but has so far failed on funding [1]. It would save 4 minutes between Liestal and Olten [2]. It was dropped from Bahn 2000 in 1998 for cost reasons and was not included in the 2035 expansion step adopted in 2019 [2].",
   "refs": [
    "c5-de-hauenstein",
    "fc4-de-wisenbergtunnel"
   ],
   "projects": []
  }
 },
 "bern-geneva": {
  "slowWhy": {
   "text": "The Lausanne–Bern line has a line speed of 140 km/h [1]. A plan from 2010 to cut the Intercity time between Lausanne and Bern to 55 minutes with on-board roll compensation was dropped in July 2022 after tests showed it impaired ride comfort, so the planned time savings cannot be realised as intended [1]. Between Lausanne and Geneva the line speed is 160 km/h, and long-distance and freight trains share the original two tracks, while the third track between Coppet and Geneva is used by regional services [2].",
   "refs": [
    "c5-de-lausanne-bern",
    "fu1-en-lausanne-geneva"
   ]
  }
 },
 "bern-milan": {
  "slowWhy": {
   "text": "The 34.57 km Lötschberg Base Tunnel has a 21 km single-track section without any passing loop [1]. Trains through it are scheduled in batches running in one direction, and trains more than seven minutes late are routed via the old line or wait for the next slot in their direction [1]. The 19.8 km Simplon Tunnel consists of two single-track tubes [2]. The electrification also changes: Brig–Iselle was converted to 15 kV 16 2/3 Hz AC in 1930, while Domodossola–Milan was electrified at 3000 V DC in 1947 [3].",
   "refs": [
    "fc4-en-loetschberg-base-tunnel",
    "c5-de-simplontunnel",
    "c5-fr-ligne-simplon"
   ]
  },
  "fasterWhy": {
   "text": "In early 2024 the Swiss Parliament decided to complete the second bore of the Lötschberg Base Tunnel, at an estimated cost of SFr 1.7 billion [1]. Once fully complete, the tunnel will consist of two single-track bores side by side from portal to portal [1]. Adjusted construction plans were put on public review in August and September 2026, with an estimate of 10 years for completion [1].",
   "refs": [
    "fc4-en-loetschberg-base-tunnel"
   ],
   "projects": []
  }
 },
 "geneva-milan": {
  "slowWhy": {
   "text": "From Geneva, trains use the double-track Lausanne–Geneva line, with an operating speed of 160 km/h; it is the most frequented railway in Romandy, and long-distance and freight trains share its original two tracks [1]. The Simplon line then runs along Lake Geneva and up the Rhône valley to Brig, with gradients up to 25 ‰ [2]. The Simplon Tunnel's two single-track tubes, 19.8 km long, form with the Lötschberg Base Tunnel the western, less capable of the two Swiss transalpine axes [3]. The Domodossola–Milan section is electrified at 3,000 V DC, while the Swiss line uses 15 kV 16 2/3 Hz [2].",
   "refs": [
    "fu1-en-lausanne-geneva",
    "c5-fr-ligne-simplon",
    "c5-de-simplontunnel"
   ]
  }
 },
 "london-edinburgh": {
  "slowWhy": {
   "text": "The East Coast Main Line has an operating speed of 125 mph (200 km/h) [1]. North of Grantham it is double track except for quadruple-track sections at Retford, around Doncaster, between Colton Junction, Thirsk and Northallerton, and at Newcastle [1]. It is one of the busiest lines on the British network, with insufficient capacity on parts of the line for both passenger and freight operators; bottlenecks include the twin-track section at Welwyn North over the Digswell Viaduct and through the Welwyn tunnels [1]. Newark flat crossing, where the line crosses the Nottingham–Lincoln line on the same level, is one of only two remaining flat crossings in Britain [1].",
   "refs": [
    "c5-en-ecml"
   ]
  },
  "fasterWhy": {
   "text": "In November 2021 the Integrated Rail Plan announced a major upgrade with track improvements and digital signalling, leading to higher speeds and reduced journey times, and stated that the linespeed would be upgraded to 140 mph (225 km/h) [1]. Between London King's Cross and Stoke Tunnel, the lineside signalling is being upgraded to ERTMS in-cab signalling instead of being renewed [1]. In-cab signalling will allow the line speed to be increased to 140 mph in some places; Class 800 series trains were designed for this speed but need minor modifications [1]. The power supply will also be upgraded to allow longer and more frequent trains [1].",
   "refs": [
    "c5-en-ecml"
   ],
   "projects": []
  }
 },
 "birmingham-manchester": {
  "slowWhy": {
   "text": "Trains use the West Coast Main Line, one of the busiest mixed-traffic routes in Europe and one of its busiest rail freight routes, carrying 40% of all UK traffic [1]. Manchester is served by the Stafford to Manchester line via Stoke-on-Trent, which leaves the trunk route at Norton Bridge, where a previous level junction was replaced by a track diversion to avoid conflicting train movements [1]. The line's operating speed is 110 or 125 mph (177 or 201 km/h), with 125 mph for Class 390 Pendolino tilting trains only [1].",
   "refs": [
    "c5-en-wcml"
   ]
  },
  "fasterWhy": {
   "text": "HS2 Phase 2, with a Phase 2a from the West Midlands to Crewe and a Phase 2b from Crewe to Manchester, was announced as abandoned in October 2023 [1]. The cancellation left new high-speed track only from London to Handsacre, northeast of Birmingham, with a branch to central Birmingham, and a junction at Handsacre will connect HS2 to the West Coast Main Line [1]. Work on the section between Birmingham and Handsacre was deferred for four years in October 2025 as part of a project reset [1].",
   "refs": [
    "c5-en-hs2"
   ],
   "projects": []
  }
 },
 "manchester-edinburgh": {
  "slowWhy": {
   "text": "The West Coast Main Line was laid out to avoid hilly areas but crosses the mountains of Cumbria, with a summit at Shap, and Beattock Summit in South Lanarkshire [1]. This legacy gives it lower maximum speeds than the East Coast Main Line, and the principal solution has been tilting trains, latterly the Class 390 Pendolino [1]. Its operating speed is 110 or 125 mph (177 or 201 km/h), with 125 mph for the tilting Class 390 trains only [1]. Edinburgh is reached by a branch from Carstairs, and the line is one of the busiest mixed-traffic routes in Europe [1].",
   "refs": [
    "c5-en-wcml"
   ]
  }
 },
 "london-dublin": {
  "slowWhy": {
   "text": "The North Wales Coast line from Crewe to Holyhead provides only the rail part of the through service to Dublin, which continues by fast car ferry to Dublin Port [1]. The North Wales line is not electrified, so Avanti West Coast's Class 805 units use overhead wires to Crewe and switch to diesel power from Crewe to Holyhead [1]. Its operating speed is 90 mph (145 km/h), and it is single track on the Britannia Bridge [1]. On the West Coast Main Line much of the route allows 125 mph, but only tilting Class 390 Pendolinos travel at that speed; non-tilting trains are limited to 110 mph [2]. The railways on the island of Ireland use 5 ft 3 in (1,600 mm) gauge [3].",
   "refs": [
    "c5-en-nwcl",
    "c5-en-wcml",
    "c5-en-5ft3"
   ]
  },
  "fasterWhy": {
   "text": "The Welsh Government would like the North Wales Coast line to be electrified [1]. The Electrification Task Force rated the Chester-to-Crewe line a Tier 2 priority for electrification in the CP6 period (2019–2024) [1]. In 2023 Prime Minister Rishi Sunak announced that electrification of the North Wales Coast line would receive £1 billion in funding as part of the Network North policy paper [1].",
   "refs": [
    "c5-en-nwcl"
   ],
   "projects": []
  }
 },
 "amsterdam-hannover": {
  "slowWhy": {
   "text": "At Bad Bentheim the power supply changes from 1.5 kV DC to 15 kV 16.7 Hz AC, so locomotives are changed there or multi-system trains are used; on the Amsterdam–Berlin line the locomotive change ended in December 2023 [1]. On the Dutch side the line is cleared for 130 km/h between Almelo and Hengelo and 125 km/h from Hengelo to the border, and on Osnabrück–Rheine–Bad Bentheim no more than 140 km/h is possible [1]. The line also carries freight between the Dutch ports and north-west Germany [1]. Between Wunstorf and Minden there are only two tracks, so freight trains have to go into sidings to let faster passenger trains pass [2].",
   "refs": [
    "fu2-de-alsa",
    "fc4-en-hanover-minden"
   ]
  },
  "fasterWhy": {
   "text": "The project \"ABS Löhne – Bad Bentheim – Grenze D/NL\", assessed for the Federal Transport Infrastructure Plan 2030, would upgrade Osnabrück–Rheine–Bad Bentheim–border for up to 160 km/h and shorten signal block spacing, with an expected journey time saving of six minutes [1]. With a benefit-cost ratio of 0.5 it was rated \"no need\", and the federal rail needs plan lists it as \"potential need\" [1]. Four tracks, as on the neighbouring Hamm–Minden line, are planned for Hannover–Minden, but it is still debated whether the existing line will be rebuilt or a new high-speed line built between Haste and Seelze, bypassing Wunstorf [2].",
   "refs": [
    "fu2-de-alsa",
    "fc4-en-hanover-minden"
   ],
   "projects": []
  }
 },
 "cologne-hamburg": {
  "slowWhy": {
   "text": "Between Hamburg and Buchholz numerous curves limit the line to 160 km/h, and in the curving section through the Wiehengebirge hills the top speed falls to 110 km/h [1]. Trains pass Münster at 60 km/h and Osnabrück at 100 km/h [1]. Between Dortmund and Münster long-distance trains use the single-track link from Lünen to Münster, so additional trains mostly detour via Hamm [1]. The Hamburg Hauptbahnhof–Hamburg-Harburg and Wanne-Eickel–Münster sections have been declared overloaded, and the line carries dense freight traffic between the Ruhr and the North Sea ports [1].",
   "refs": [
    "c5-de-wanne-hamburg"
   ]
  },
  "fasterWhy": {
   "text": "A double-track upgrade of the single-track Lünen–Münster link is planned, but the project is still at the basic evaluation stage and no construction period can yet be given [1]. The third expert draft of the Deutschlandtakt assumes a central buffer track beyond the Utbremen junction, with €41 million of investment at 2015 prices [1].",
   "refs": [
    "c5-de-wanne-hamburg"
   ],
   "projects": []
  }
 },
 "munich-prague": {
  "slowWhy": {
   "text": "The Schwandorf–Furth im Wald line on the German side is entirely single track and not electrified [1]. Its line speed is 130 km/h, or 160 km/h for tilting trains [2]. Because of the line's inadequate state of upgrade, DB ended long-distance Nuremberg–Prague trains in 2012 and replaced them with its own coaches [2]. Two reversals and the non-electrified section between Regensburg and Plzeň mean three locomotive changes on the route [3].",
   "refs": [
    "fc4-en-schwandorf-furth",
    "c5-de-schwandorf-furth",
    "fc4-cs-praha-mnichov"
   ]
  },
  "fasterWhy": {
   "text": "Electrification of Schwandorf–Furth im Wald was raised to the top-priority category of the German federal transport plan in November 2018, and DB Netz began planning in spring 2022 [1]. The wider Metropolenbahn project electrifies the line from Nuremberg to the Czech border and adds second tracks on sections including Wackersdorf–Bodenwöhr Nord, Pösing–Cham-Schwedenschanze and Weiding–Arnschwang [2]. The aim of the upgrades is a Prague–Munich journey time of 4:15 h using Pendolino units [3]. On the Czech side, the Ejpovice tunnel opened in 2018, shortening the Prague–Plzeň line by 6.1 km [4].",
   "refs": [
    "c5-de-schwandorf-furth",
    "fc4-db-nob-vorplanung",
    "fc4-cs-praha-mnichov",
    "c5-cs-ejpovicky"
   ],
   "projects": [
    "munich_prague_link"
   ]
  }
 },
 "copenhagen-gothenburg": {
  "slowWhy": {
   "text": "The West Coast Line is double track except for a single-track section between Helsingborg C and Maria station [1]. Its top speed is 200 km/h, and between Landskrona and Ramlösa there are steep gradients of up to 25 per mille [1]. Besides passenger trains the line also carries freight trains [1]. At Lernacken, the Swedish bridgehead of the Øresund Bridge, Swedish and Danish power supply meet, and only dual-voltage or non-electric trains can pass this point [2]. On the Øresund Line the maximum speed is 200 km/h in Sweden from Hyllie to Pepparholm, 180 km/h in Denmark in the tunnel only and 160 on land [2].",
   "refs": [
    "c5-sv-vastkustbanan",
    "c5-sv-oresundsbanan"
   ]
  },
  "fasterWhy": {
   "text": "The Varberg tunnel opened in July 2025 as the second-to-last rebuilding of the line to double track [1]. The remaining single-track section, between Helsingborg C and Maria station in Helsingborg, is planned to be doubled, and one of the proposals for this is the Tågaborgstunneln project [1]. The line has been studied for a higher top speed of 250 km/h, with the Varberg–Halmstad and Halmstad–Helsingborg sections considered most suitable [1].",
   "refs": [
    "c5-sv-vastkustbanan"
   ],
   "projects": []
  }
 },
 "gothenburg-oslo": {
  "slowWhy": {
   "text": "The Norway/Vänern Line is double track for 78 km between Göteborg and Öxnered and single track with passing loops on the other sections [1]. 200 km/h is allowed on almost half of the Swedish section, essentially Göteborg–Öxnered and the section built outside Mellerud in 1995, while 160 km/h is allowed on long sections in Dalsland [1]. Vy's type 73B trains are approved for 210 km/h in Norway, but that speed is not allowed in Sweden or on the Norwegian section Oslo–Kornsjø [1]. Average speeds of 70–80 km/h have applied on the Norwegian side for several decades [1].",
   "refs": [
    "c5-sv-norge-vanerbanan"
   ]
  },
  "fasterWhy": {
   "text": "Plans exist to extend the double track from Öxnered to Erikstads kyrka, and Trafikverket has made preparations for a four to five kilometre tunnel between Dals Rostock and Dalskog on the Norway branch that could save about four minutes [1]. Beyond the section built in 1995, Banverket/Trafikverket has done nothing on the Norway branch and does not plan to build anything for now [1]. A Norwegian study presented in January 2012 proposed a high-speed line Oslo–Göteborg for speeds up to 250 km/h and a journey time of about 1 hour 40 minutes [1].",
   "refs": [
    "c5-sv-norge-vanerbanan"
   ],
   "projects": []
  }
 },
 "oslo-stockholm": {
  "slowWhy": {
   "text": "On the Swedish side trains use the Värmland Line, which connects at the border with Norway's Kongsvinger Line to Oslo [1]. The Värmland Line is single track with passing loops, with double track only between Klingerud and Stenåsen, and a top speed of 200 km/h [1]. Its central Karlstad–Kil section is Sweden's busiest single-track line with mixed traffic [1]. A 2016–2017 national study of the Stockholm–Oslo corridor found it marked by insufficient capacity and long travel times, with the Värmland Line a large part of this [1].",
   "refs": [
    "c5-sv-varmlandsbanan"
   ]
  },
  "fasterWhy": {
   "text": "Oslo-Sthlm 2.55, a company owned by municipalities and regions along the route, proposes two new links: the Nobelbanan between Örebro and Kristinehamn, and a new cross-border line from Arvika connecting to Oslo [1]. It also calls for full double track on the Värmland Line and more double track on the Mälaren Line, and states that a regular train at up to 250 km/h with four or five stops could link the capitals in under three hours [1]. A new cross-border line such as Lillestrøm–Åmotfors would save 1 hour 10 minutes on that stretch alone and, with the Nobelbanan, allow Oslo–Stockholm trains in 2:55 [2]. As of 2020 neither the Norwegian nor the Swedish railway administration had made an official pilot study [3].",
   "refs": [
    "fc4-oslosthlm-home",
    "c5-sv-varmlandsbanan",
    "fc4-en-hsr-norway"
   ],
   "projects": [
    "oslo_stockholm_255"
   ]
  }
 },
 "tallinn-helsinki": {
  "slowWhy": {
   "text": "Helsinki and Tallinn, about 80 km apart, are separated by the Gulf of Finland, and most travel between them is by ferries and fast passenger ships [1]. Crossing times vary from 1 hour 40 minutes on fast summer ferries to three and a half hours on normal year-round ferries, but most ferries now take two hours [1]. Overland travel requires an 800-kilometre journey through Russia, and since 2022 both Estonia and Finland have significantly restricted border crossings with Russia [1].",
   "refs": [
    "c5-en-helsinki-tallinn"
   ]
  },
  "fasterWhy": {
   "text": "A Helsinki–Tallinn railway tunnel under the Gulf of Finland is proposed; on the shortest route it would have a submarine length of 80 km [1]. A survey released in February 2015 recommended a rail-only tunnel, with a Helsinki–Tallinn travel time of half an hour by train [1]. Current planning foresees 1,435 mm standard-gauge tracks connecting directly to Rail Baltica [1]. In February 2024 Finland's transport minister called the tunnel unrealistic and not on the government's agenda, and on 26 August 2026 the mayors of Tallinn and Helsinki agreed that the two city governments would take the initiative of developing it [1].",
   "refs": [
    "c5-en-helsinki-tallinn"
   ],
   "projects": []
  }
 },
 "venice-ljubljana": {
  "slowWhy": {
   "text": "The Venice–Trieste line has a maximum speed of 150 km/h [1]. Trains towards Ljubljana leave it at Bivio d'Aurisina, where a railway triangle routes trains from Monfalcone towards Villa Opicina on the Southern Railway [1]. The Southern Railway then climbs inland and reaches its highest point, 600 m above sea level, near Postojna [2]. The last train connection between Slovenia and Italy, the night train EN 440/441 \"Venezia\" from Budapest to Venice, was eliminated in December 2011 [3].",
   "refs": [
    "c5-it-venezia-trieste",
    "c5-sl-juzna",
    "c5-en-rail-slovenia"
   ]
  },
  "fasterWhy": {
   "text": "A new Venice–Trieste high-speed line has been designed but not built: Italferr delivered the preliminary design in 2010, but the environmental impact assessment was never completed, and alternatives based on upgrading the existing line were developed instead [1]. The 2010 design provided 155 km of new track to the 300 km/h high-speed standard, with 25 kV AC power and ERTMS signalling [1]. After 2010 the coastal alignment saw no further funding or progress [1]. Meanwhile RFI began modernising the existing line, mainly its equipment and signalling, with the aim of raising the maximum speed to 200 km/h on much of the Mestre–Monfalcone section [1].",
   "refs": [
    "fc4-it-venezia-trieste-av"
   ],
   "projects": []
  }
 },
 "graz-ljubljana": {
  "slowWhy": {
   "text": "The route follows the Spielfeld–Trieste railway, built as a section of the Austrian Southern Railway, which runs from Spielfeld-Straß over the border at Šentilj via Maribor to Ljubljana with an operating speed of 160 km/h [1]. At the Austrian border the electrification changes from Slovenia's 3 kV DC to 15 kV AC [2]. South of Zidani Most the line runs through the gorge of the Sava to Litija, whose bends were an added difficulty for its builders [3].",
   "refs": [
    "fc4-en-spielfeld-trieste",
    "c5-en-rail-slovenia",
    "c5-sl-juzna"
   ]
  },
  "fasterWhy": {
   "text": "On the Slovenian section north of Maribor, the Maribor Tezno, Maribor, Pesnica and Šentilj stations and the Šentilj tunnel are to be modernised, and a new Pekel tunnel is to be built north of Maribor [1]. A second track is planned between Maribor and Šentilj [1].",
   "refs": [
    "fc4-en-spielfeld-trieste"
   ],
   "projects": []
  }
 },
 "ljubljana-zagreb": {
  "slowWhy": {
   "text": "Slovenia's network is electrified at 3 kV DC, while the electrified former Yugoslav lines beyond use 25 kV AC, so trains to Zagreb have to change engines at Dobova in the absence of dual-voltage engines [1]. The line along the Sava from Zidani Most to Zagreb was built as a single-track railway in 1862 and expanded to double track in 1944 [1]. The Dobova–Ljubljana line is 114.8 km long with a maximum operating speed of 160 km/h [2]. Between Zidani Most and Litija it runs through the gorge of the Sava, whose bends were an added difficulty for its builders [3].",
   "refs": [
    "c5-en-rail-slovenia",
    "c5-en-dobova-ljubljana",
    "c5-sl-juzna"
   ]
  }
 },
 "vienna-bratislava": {
  "slowWhy": {
   "text": "From Marchegg across the March river to Devínska Nová Ves the line is still single track, although it is now electrified throughout [1]. Speed is limited to 70 km/h on the March bridge and to only 40 km/h on the approach into Devínska Nová Ves station [1]. The changeover between the Austrian and Slovak traction power systems is in the middle of the March bridge [1].",
   "refs": [
    "c6-de-marchegger-ostbahn"
   ]
  },
  "fasterWhy": {
   "text": "Under the Vienna–Bratislava via Marchegg upgrade, the Austrian section was doubled between 2016 and 2024 and electrified by the end of 2022 [1]. The section from the border at Marchegg to Devínska Nová Ves was renewed and electrified by October 2025 [1]. The journey time between Wien Hbf and Bratislava hl.st. fell to less than an hour [1]. The article adds that a top speed of 200 km/h for long-distance trains is to be possible over most of the line [1].",
   "refs": [
    "c6-de-marchegger-ostbahn"
   ],
   "projects": [
    "vienna_bratislava_200"
   ]
  }
 },
 "prague-bratislava": {
  "slowWhy": {
   "text": "Between Prague and Česká Třebová trains share the busiest line in Czechia, and the Choceň–Ústí nad Orlicí section has a line speed of 70 km/h [1]. The Brno–Česká Třebová line has a maximum speed of 160 km/h, and the power supply changes from 3 kV DC to 25 kV AC south of Svitavy [2]. The double-track Brno–Břeclav line has a maximum speed of 160 km/h, a level reached during construction of the first transit corridor [3].",
   "refs": [
    "fu1-cs-praha-ceska-trebova",
    "fu2-cs-brct",
    "c6-cs-breclav-brno"
   ]
  },
  "fasterWhy": {
   "text": "The Czech high-speed plan includes route RS1 from Prague to Brno and route RS2 from Brno via Břeclav towards Vienna and Bratislava [1]. The VRT Jižní Morava section of RS2 is 34 km long, designed for 320 km/h [1]. The strategy revised in 2026 covers about one-third of the link from Brno to Bratislava and Vienna, ending near Rakvice [1]. On the Prague–Česká Třebová line, a realignment between Choceň and Ústí nad Orlicí with the Hemže and Oucmanice tunnels is to raise the line speed from 70 km/h to 160 km/h and later 200 km/h [2].",
   "refs": [
    "fc4-en-hsr-czech",
    "fu1-cs-praha-ceska-trebova"
   ],
   "projects": []
  }
 },
 "bratislava-budapest": {
  "slowWhy": {
   "text": "The Slovak section from Bratislava to Štúrovo is an electrified double-track line across flat terrain, powered at 25 kV 50 Hz [1]. On most of it the line speed is 120 km/h; in station areas it is limited to 100 km/h, except at a few stations with 120 km/h and Tvrdošovce with 115 km/h [1]. In Hungary, line 70 from Budapest to Szob is also double-track and electrified [2]. It allows 120 km/h over the 25 km from Rákospalota-Újpest to Vác and 100 km/h over the 30 km from Vác to Szob near the border [2].",
   "refs": [
    "c6-sk-bratislava-sturovo",
    "c6-hu-budapest-szob"
   ]
  },
  "fasterWhy": {
   "text": "About 15 km between Senec and Sládkovičovo was upgraded for 140 km/h in the last decade of the twentieth century [1]. A reconstruction of the Nové Zámky–Palárikovo and Trnovec nad Váhom–Tvrdošovce sections from late 2022 to late 2023 raised the line speed to 140 km/h, and the rebuilt track and overhead line allow a later rise to 160 km/h [1]. Tvrdošovce–Palárikovo was renewed in 2025, again for 140 km/h, and a renewal of most sections from Bratislava to Šaľa and from Nové Zámky to Štúrovo is planned [1]. A feasibility study for the corridor set out alternatives for up to 140, 160 and 200 km/h [1].",
   "refs": [
    "c6-sk-bratislava-sturovo"
   ],
   "projects": []
  }
 },
 "warsaw-gdansk": {
  "slowWhy": {
   "text": "Line 9 from Warsaw to Gdańsk is an electrified double-track line 323.393 km long [1]. In 2006–2014 it was rebuilt for 200 km/h for passenger trains, or 160 km/h without ETCS, and 120 km/h for freight trains, which share the line [1]. Before this modernisation the permitted speed was 80–120 km/h; the maximum line speed was raised to 200 km/h on 13 December 2020 [1].",
   "refs": [
    "c6-pl-lk9"
   ]
  }
 },
 "prague-wroclaw": {
  "slowWhy": {
   "text": "The Czech border line from Ústí nad Orlicí to Międzylesie is single track, electrified at 3 kV DC, with a maximum speed of 100 km/h [1]. On the Polish side, line 276 from Wrocław to Międzylesie is only partly double track, and south of Kłodzko it becomes single track with a hilly character and steeper gradients at each station [2]. Its listed passenger speeds are at most 120 km/h, with stretches at 80 km/h [2]. Towards Prague the route joins the Prague–Česká Třebová line, the busiest line in Czechia, where the Choceň–Ústí nad Orlicí section has a line speed of 70 km/h [3].",
   "refs": [
    "c6-cs-usti-mezilesi",
    "c6-pl-lk276",
    "fu1-cs-praha-ceska-trebova"
   ]
  },
  "fasterWhy": {
   "text": "The Czech high-speed plan includes a route RS5 from Prague via Hradec Králové towards Wrocław, with sections designed for 250–320 km/h [1]. In the 2026 revision of the strategy, the branch from Prague to Hradec Králové and Wrocław was put aside [1]. Poland's CPK programme includes an international connection between Wałbrzych and Hradec Králové towards the planned Czech network [2].",
   "refs": [
    "fc4-en-hsr-czech",
    "c3-en-hsr-poland"
   ],
   "projects": []
  }
 },
 "warsaw-lviv": {
  "slowWhy": {
   "text": "At Mostyska II the railway systems of Poland and Ukraine meet with a break of gauge, because the Ukrainian part of the route was converted to broad gauge during Soviet rule [1]. A gauge-changing facility of the SUW 2000 variable-gauge axle system lets fitted trains pass the break at walking pace [1]. The Lviv–Mostyska II line is an electrified double-track main line, built as standard gauge from the border to Mostyska I and as broad gauge between Lviv and Żurawica [2]. It is electrified at 3000 V, and its maximum speed is 70 km/h [2].",
   "refs": [
    "c6-en-mostyska-ii",
    "c6-pl-lwow-mosciska"
   ]
  },
  "fasterWhy": {
   "text": "Standard-gauge track is to be extended from Mostyska II to Lviv Sknyliv on the western outskirts of Lviv, where a new station for traffic from Poland and a logistics terminal are planned [1]. In 2019 the head of Ukrainian Railways announced that it would be built as interlaced four-rail track [1]. In 2023 the design of the interlaced track was reported complete, and on 24 November 2023 Ukrainian Railways and USAID signed an agreement to co-finance the investment [1].",
   "refs": [
    "c6-pl-lwow-mosciska"
   ],
   "projects": [
    "eu_gauge_lviv"
   ]
  }
 },
 "lviv-kyiv": {
  "fasterWhy": {
   "text": "In February 2021 the Ministry of Infrastructure drafted plans for four standard-gauge sections totalling 2,000 km, with a top train speed of over 250 km/h [1]. The first and longest would be an 896 km track between Kyiv and Lviv, continuing to the Ukrainian-Polish border [1]. Following the October 2022 EU decision to extend the TEN-T system, it was agreed in June 2023 to bring a European standard-gauge passenger line from Poland to Kyiv via Lviv [1].",
   "refs": [
    "fc4-en-rail-ukraine"
   ],
   "projects": []
  }
 },
 "budapest-bucharest": {
  "slowWhy": {
   "text": "On the Romanian side, the railway system is described as one of the least durable railway systems globally and in an advanced state of disrepair due to a chronic lack of maintenance [1]. A draft transport plan cited there says about 65% of the track, 80% of the turnouts and 85% of the overhead catenary would require renewal [1]. On the Brașov–Sighișoara section of the Brașov–Simeria line, CFR states that the existing alignment's design speed is limited to a maximum of 120 km/h and that the line's deteriorated state has led to permanent speed restrictions [2]. CFR also lists a lack of interoperability in signalling, axle load and track lengths in stations [2].",
   "refs": [
    "c6-en-rail-romania",
    "fc4-cfr-bv-sighisoara-s2"
   ]
  },
  "fasterWhy": {
   "text": "The Budapest–Bucharest Rhine–Danube corridor upgrade includes CFR's rehabilitation of the Brașov–Simeria line for a maximum speed of 160 km/h, with the Brașov–Sighișoara section fitted with ERTMS level 2 [1]. In subsection 2, Apața–Cața, the line is shortened to 28.2 km from the original 43.95 km and runs through new double-bore tunnels at Ormeniș (6,916 m) and Homorod (5,144 m) [1]. Rehabilitation works on lot 1 (Brașov–Apața) and lot 3 (Sighișoara–Cața) began on 16 April 2020 [2].",
   "refs": [
    "fc4-cfr-bv-sighisoara-s2",
    "fc4-ro-teius-brasov"
   ],
   "projects": [
    "rhine_danube_romania"
   ]
  }
 },
 "bucharest-chisinau": {
  "slowWhy": {
   "text": "Moldova's entire network is single track and not electrified [1]. Of its 1,232 km, 1,218 km is 1,520 mm broad gauge, while Romania uses standard gauge [1]. The break of gauge is at the Ungheni crossing, where bogies are changed [2]. The crossings into Moldova are not electrified, as the Moldovan network uses diesel traction only [2].",
   "refs": [
    "c6-en-rail-moldova",
    "c6-en-rail-romania"
   ]
  },
  "fasterWhy": {
   "text": "In 2023 the EU proposed extending the Trans-European Transport Network to Moldova and onwards to Ukraine with a standard-gauge (1435 mm) line [1]. The first step would run from Ungheni, on the border with Romania, to Chișinău, with a new line laid alongside the existing 1520 mm track to avoid disrupting existing traffic [1].",
   "refs": [
    "c6-en-rail-moldova"
   ],
   "projects": []
  }
 },
 "bucharest-sofia": {
  "slowWhy": {
   "text": "The line from Bucharest to Giurgiu on the Bulgarian border is being modernised and electrified [1]. During floods on 13 August 2005 the Argeș bridge at Grădiștea collapsed and the rail link was cut; after reconstruction, traffic reopened on 1 June 2024 with railcars [1]. Trains cross the Danube between Giurgiu and Ruse on the Friendship Bridge, completed on 20 June 1954 [1]. None of Romania's rail crossings to Bulgaria is electrified [2].",
   "refs": [
    "c6-ro-bucuresti-giurgiu",
    "c6-en-rail-romania"
   ]
  },
  "fasterWhy": {
   "text": "In November 2020 the contract for lot 1 of the modernisation of the Bucharest Nord–Jilava–Giurgiu Nord–border line was awarded to Porr Construct; it covers the Vidra–Comana section and its bridges, reopening rail traffic over the Argeș [1]. The new Argeș bridge is a single-track truss structure with spans of 70 m, 145 m and 70 m [1]. Lot 2, the modernisation of the infrastructure between Bucharest Nord, Giurgiu Nord and the Giurgiu Nord border station, is at the stage of finalising the feasibility study and the environmental permit documents [1].",
   "refs": [
    "c6-ro-bucuresti-giurgiu"
   ],
   "projects": []
  }
 },
 "nis-sofia": {
  "slowWhy": {
   "text": "Line 106 from Niš to Dimitrovgrad at the Bulgarian border is single-track and not electrified, with its length given as 104 km [1] and as 98 km [2]. It climbs from 188 to 450 metres above sea level, largely along the Nišava through steep, rugged terrain [2]. In 2022 the infrastructure was in very poor condition, with the permitted speed down to 30 km/h on some sections, and 14 derailments occurred on the line between 2017 and 2022 [2]. With one exception, the line is no longer used by passenger trains [2].",
   "refs": [
    "c6-sr-pruga-106",
    "fc4-de-bahnstrecke-nis-dimitrovgrad"
   ]
  },
  "fasterWhy": {
   "text": "Reconstruction, electrification and modernisation of the Serbian section are designed for a maximum speed of 120 km/h [1]. The start of this work is given as November 2023 [1] and as 2022 [2]. The line is being electrified with 25 kV 50 Hz alternating current [2]. In Bulgaria, the section from the Serbian border to Sofia has been upgraded since May 2019 for speeds of 160 km/h, including 33 kilometres of double track [3].",
   "refs": [
    "c6-en-rail-serbia",
    "fc4-de-bahnstrecke-nis-dimitrovgrad",
    "fc4-de-bahnstrecke-kalotina-swilengrad"
   ],
   "projects": [
    "nis_sofia_modernization"
   ]
  }
 },
 "sofia-istanbul": {
  "slowWhy": {
   "text": "Turkey's new 229 km line from Halkalı to the Bulgarian border at Kapıkule is only partly operational: its first phase, between Çerkezköy and Kapıkule, opened on 9 October 2026 [1]. The new alignment bypasses Çorlu and Pehlivanköy, which are on the existing main line [1]. Towards Bulgaria the route uses the 80 km Edirne cut-off from Pehlivanköy to Svilengrad, built in 1971 to avoid crossing the Greek border twice, with the Bulgarian border crossed just after Kapıkule [2].",
   "refs": [
    "c6-en-istanbul-kapikule",
    "fc4-en-pehlivankoy-svilengrad"
   ]
  },
  "fasterWhy": {
   "text": "The Halkalı–Kapıkule project builds a 229 km line from the Istanbul suburbs to the Bulgarian border, double-tracked and electrified for its whole length, for both freight and passenger trains, with an operating speed of 200 km/h [1]. West of Istanbul it follows roughly the old corridor to Çerkezköy with a smoother and shorter geometry, then runs alongside the O-3 motorway to Edirne [1]. Of an estimated total cost of €1,000 million, €275 million comes from EU IPA funds [1].",
   "refs": [
    "c6-en-istanbul-kapikule"
   ],
   "projects": [
    "halkali_kapikule_hsr"
   ]
  }
 },
 "nis-skopje": {
  "slowWhy": {
   "text": "South of Niš, the 165 km line to the North Macedonian border between Preševo and Tabanovci is single-track, and it currently carries no passenger trains, national or international [1]. The North Macedonian main line from Tabanovci via Skopje to Gevgelija is electrified at 25 kV 50 Hz but single-track, with a permitted top speed of 100 km/h and a steepest grade of 17 ‰ between Kumanovo and Romanovce [2]. Passenger traffic between Tabanovci and Kumanovo has been suspended since 2023 [2]. Since the last international train was discontinued at the 2020/21 timetable change, the line has had no cross-border passenger service to Serbia and Greece [2].",
   "refs": [
    "fc4-de-bahnstrecke-nis-presevo",
    "fc4-de-bahnstrecke-tabanovci-gevgelija"
   ]
  },
  "fasterWhy": {
   "text": "Modernisation and upgrading of the Niš–Preševo line are planned on a long-term basis, to improve the international rail link towards Greece, initially as far as Skopje [1]. After the work the top speed is to be 160 km/h, and 120 km/h on difficult sections [1]. In North Macedonia, the transport ministry has begun studies for renewing several Corridor X sections, including the 14 km section between Kumanovo and Deljadrovci [2]. A 50 km section of the Skopje–Niš corridor is to be upgraded for high-speed trains [2].",
   "refs": [
    "fc4-de-bahnstrecke-nis-presevo",
    "c6-en-rail-north-macedonia"
   ],
   "projects": []
  }
 },
 "skopje-thessaloniki": {
  "slowWhy": {
   "text": "The 240 km line between Thessaloniki and Skopje is single track, electrified at 25 kV AC, with a maximum speed of 130 km/h [1]. All international routes from Thessaloniki to Skopje and Belgrade were interrupted in 2011; cross-border services resumed in 2014, but as of 2020 they were suspended awaiting upgrades [1]. In December 2019 the Greek transport minister intervened over safety concerns about one of the line's tunnels [1].",
   "refs": [
    "c6-en-thessaloniki-skopje"
   ]
  },
  "fasterWhy": {
   "text": "On the Greek side, a €45.75 million project installs modern signalling and ETCS Level 1 on the 70.5 km between Thessaloniki and Eidomeni, replaces 37 track changes and modernises the TX1 junction [1]. The source states that once this is completed, the way is open for international passenger routes to resume [1]. The 21 km Polykastro–Eidomeni section, upgraded from 2007, was completed in 2022 and now allows 160 km/h with new signalling, telecommunications and electricity conversion [1].",
   "refs": [
    "c6-en-thessaloniki-skopje"
   ],
   "projects": []
  }
 },
 "sofia-thessaloniki": {
  "slowWhy": {
   "text": "The Greek link to Bulgaria is the Strymonas–Kulata branch, a single standard-gauge track that is not electrified and is posted for a maximum of 100 km/h [1]. It is built from old superstructure materials, S33B rails on S33 metal sleepers, and has two tunnels and five bridges between Strymonas and Promachonas [1]. Through trains between Thessaloniki and Sofia had to reverse at Strymonas, and until further notice the cross-border train is replaced by a 14 km bus between Kulata and Strymonas [1].",
   "refs": [
    "c6-en-strymon-kulata"
   ]
  }
 },
 "thessaloniki-athens": {
  "slowWhy": {
   "text": "The Piraeus–Platy line, which carries Greece's most important rail connection between Athens and Thessaloniki, is double-track and electrified at 25 kV 50 Hz, with an average operating speed of 160 km/h and a maximum of 200 km/h [1]. After the accident near Tempi on 28 February 2023, lower operating speeds and other safety measures were introduced, which lengthened journey times [1]. The electrification system between Acharnes and Tithorea is damaged, and its repair is listed as a further upgrade [1].",
   "refs": [
    "c6-en-piraeus-platy"
   ]
  }
 },
 "zagreb-sarajevo": {
  "slowWhy": {
   "text": "Rail in Bosnia and Herzegovina is run by two companies, a split based on the division of the country into two entities under the Dayton Agreement, and locomotives are changed at the borders between the two companies without technical need [1]. The network is in poor condition with many slow-speed sections, and the express link to Zagreb does not currently run [1]. The route via Banja Luka uses the single-track Doboj–Banja Luka line, electrified and with a line speed of 70 km/h; the direct Sarajevo–Zagreb service had already ended by the 2017 timetable year [2]. Between Doboj and Sarajevo, the Šamac–Sarajevo line also has a line speed of 70 km/h [3].",
   "refs": [
    "fc4-de-schienenverkehr-bih",
    "fc4-de-bahnstrecke-doboj-banja-luka",
    "fc4-de-bahnstrecke-samac-sarajevo"
   ]
  },
  "fasterWhy": {
   "text": "At the end of 2017 a contract was signed with China Shandong International Economic & Technical Cooperation Group to renew the Doboj–Banja Luka line comprehensively [1]. The renewal is to raise the permitted top speed from 70 to 120 km/h and to replace or modernise level crossings with overpasses and underpasses [1]. The reintroduction of international Sarajevo–Zagreb trains is planned [1].",
   "refs": [
    "fc4-de-bahnstrecke-doboj-banja-luka"
   ],
   "projects": []
  }
 },
 "belgrade-podgorica": {
  "slowWhy": {
   "text": "The Belgrade–Bar railway is a mountain line crossing three Dinaric ranges, with 254 tunnels, a summit of 1,032 m at Kolašin and gradients of up to 25 ‰ on the descent to Podgorica [1]. Maintenance suffered from chronic underfunding in the 1990s, and because of long-standing lack of maintenance some Serbian sections are limited to 30 km/h, while the Montenegrin part allows 50 to 80 km/h [1]. The source also names border controls at Bijelo Polje, along with speed restrictions from poor track, as reasons the trip is slower than when the line opened [1].",
   "refs": [
    "c6-en-belgrade-bar"
   ]
  },
  "fasterWhy": {
   "text": "In 2016 Serbia started a thorough reconstruction of its part of the line to restore the original maximum speed of 120 km/h [1]. The first section, Belgrade–Valjevo, about 27% of the Serbian part, was completed in 2017 with speeds of up to 120 km/h, although Serbian Railways Infrastructure later stated that trains reached 100 km/h, so the source reports both figures [1]. After the Bioče derailment, efforts are being made to thoroughly reconstruct the railway [1].",
   "refs": [
    "c6-en-belgrade-bar"
   ],
   "projects": []
  }
 },
 "podgorica-tirana": {
  "slowWhy": {
   "text": "Albania's only international link, the 63.5 km Podgorica–Shkodër railway, has only ever been used for freight and, like other Albanian lines, is not electrified [1][2]. Its condition is very poor, much of it damaged by the 2019 earthquake, and a journey cannot currently be completed between the two ends [2]. Further south, the Shkodër–Vorë line is closed south of Laç, and the tracks on the Tirana–Durrës line have been removed for rehabilitation [2].",
   "refs": [
    "c6-en-podgorica-shkoder",
    "c6-en-rail-albania"
   ]
  },
  "fasterWhy": {
   "text": "The Vorë–Hani i Hotit line towards the Montenegrin border is to be rebuilt on the existing alignment for a maximum of 120 km/h, without electrification; as of September 2023 it was in the final stages of preparation before construction [1]. The Tirana–Durrës rehabilitation, funded by an EBRD loan of €35.9 million and a €35.5 million Western Balkans Investment Fund grant, overhauls about 40 km of track with a new branch to Tirana airport [1]. Long-term plans exist for a passenger service on the Podgorica–Shkodër line and for a new high-speed line between the two cities [2].",
   "refs": [
    "c6-en-rail-albania",
    "c6-en-podgorica-shkoder"
   ],
   "projects": []
  }
 }
};

export const WRITEUP_SOURCES = {
 "c4-fr-metz-zoufftgen": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (fr)",
  "title": "Ligne de Metz-Ville à Zoufftgen",
  "url": "https://fr.wikipedia.org/wiki/Ligne_de_Metz-Ville_à_Zoufftgen"
 },
 "fc4-cfr-bv-sighisoara-s2": {
  "accessed": "2026-12-23",
  "publisher": "CFR SA (Compania Naţională de Căi Ferate)",
  "title": "Reabilitarea liniei de cale ferată Braşov – Simeria, secţiunea Braşov – Sighişoara, subsecţiunea 2. Apaţa – Caţa",
  "url": "https://cfr.ro/wp-content/uploads/2026/01/Bv-Sighisoara-S2-Prezentare.pdf"
 },
 "fc4-cs-praha-mnichov": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (cs)",
  "title": "Železniční spojení Praha–Mnichov",
  "url": "https://cs.wikipedia.org/wiki/Železniční_spojení_Praha–Mnichov"
 },
 "fc4-db-brenner-nordzulauf-projektueberblick": {
  "accessed": "2026-12-23",
  "publisher": "DB InfraGO",
  "title": "Der Projektüberblick – Bahnprojekt Brenner-Nordzulauf",
  "url": "https://www.brennernordzulauf.eu/projektueberblick.html"
 },
 "fc4-db-fm-glance": {
  "accessed": "2026-12-23",
  "publisher": "DB InfraGO AG",
  "title": "Projekt auf einen Blick – Neubaustrecke Frankfurt – Mannheim",
  "url": "https://www.frankfurt-mannheim.de/auf-einen-blick.html"
 },
 "fc4-db-frankfurt-mannheim-overview": {
  "accessed": "2026-12-23",
  "publisher": "DB InfraGO (Frankfurt–Mannheim project)",
  "title": "Neubaustrecke Frankfurt–Mannheim: Auf einen Blick",
  "url": "https://www.frankfurt-mannheim.de/auf-einen-blick.html"
 },
 "fc4-db-hh-hannover-hamburg": {
  "accessed": "2026-12-23",
  "publisher": "DB InfraGO, Bahnprojekt Hamburg/Bremen–Hannover",
  "title": "Hannover – Hamburg",
  "url": "https://www.hamburg-bremen-hannover.de/hannover-hamburg.html"
 },
 "fc4-db-hh-home": {
  "accessed": "2026-12-23",
  "publisher": "DB InfraGO, Bahnprojekt Hamburg/Bremen–Hannover",
  "title": "Bahnprojekt Hamburg/Bremen – Hannover",
  "url": "https://www.hamburg-bremen-hannover.de/"
 },
 "fc4-db-kab-desc": {
  "accessed": "2026-12-23",
  "publisher": "DB InfraGO AG",
  "title": "Projektbeschreibung – Bahnprojekt Karlsruhe – Basel",
  "url": "https://www.karlsruhe-basel.de/projektbeschreibung.html"
 },
 "fc4-db-nob-vorplanung": {
  "accessed": "2026-12-23",
  "publisher": "DB InfraGO (Bahnausbau Nordostbayern)",
  "title": "Metropolenbahn: Vorplanung für die Elektrifizierung Nürnberg – Furth im Wald startet",
  "url": "https://www.bahnausbau-nordostbayern.de/aktuelle-meldungen/metropolenbahn-vorplanung-fuer-die-elektrifizierung-nuernberg-furth-im-wald-startet.html"
 },
 "fc4-de-appenweier-strasbourg": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (de)",
  "title": "Bahnstrecke Appenweier–Strasbourg",
  "url": "https://de.wikipedia.org/wiki/Bahnstrecke_Appenweier–Strasbourg"
 },
 "fc4-de-augsburg-ulm": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (de)",
  "title": "Bahnstrecke Augsburg–Ulm",
  "url": "https://de.wikipedia.org/wiki/Bahnstrecke_Augsburg–Ulm"
 },
 "fc4-de-bahnstrecke-doboj-banja-luka": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (de)",
  "title": "Bahnstrecke Doboj–Banja Luka",
  "url": "https://de.wikipedia.org/wiki/Bahnstrecke_Doboj%E2%80%93Banja_Luka"
 },
 "fc4-de-bahnstrecke-kalotina-swilengrad": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (de)",
  "title": "Bahnstrecke Kalotina–Swilengrad",
  "url": "https://de.wikipedia.org/wiki/Bahnstrecke_Kalotina%E2%80%93Swilengrad"
 },
 "fc4-de-bahnstrecke-nis-dimitrovgrad": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (de)",
  "title": "Bahnstrecke Niš–Dimitrovgrad",
  "url": "https://de.wikipedia.org/wiki/Bahnstrecke_Ni%C5%A1%E2%80%93Dimitrovgrad"
 },
 "fc4-de-bahnstrecke-nis-presevo": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (de)",
  "title": "Bahnstrecke Niš–Preševo",
  "url": "https://de.wikipedia.org/wiki/Bahnstrecke_Ni%C5%A1%E2%80%93Pre%C5%A1evo"
 },
 "fc4-de-bahnstrecke-samac-sarajevo": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (de)",
  "title": "Bahnstrecke Šamac–Sarajevo",
  "url": "https://de.wikipedia.org/wiki/Bahnstrecke_%C5%A0amac%E2%80%93Sarajevo"
 },
 "fc4-de-bahnstrecke-tabanovci-gevgelija": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (de)",
  "title": "Bahnstrecke Tabanovci–Gevgelija",
  "url": "https://de.wikipedia.org/wiki/Bahnstrecke_Tabanovci%E2%80%93Gevgelija"
 },
 "fc4-de-berlin-frankfurt-oder": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (de)",
  "title": "Bahnstrecke Berlin–Frankfurt (Oder)",
  "url": "https://de.wikipedia.org/wiki/Bahnstrecke_Berlin–Frankfurt_(Oder)"
 },
 "fc4-de-berlin-halle": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (de)",
  "title": "Bahnstrecke Berlin–Halle",
  "url": "https://de.wikipedia.org/wiki/Bahnstrecke_Berlin–Halle"
 },
 "fc4-de-brenner-nordzulauf": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (de)",
  "title": "Brenner-Nordzulauf",
  "url": "https://de.wikipedia.org/wiki/Brenner-Nordzulauf"
 },
 "fc4-de-eppenbergtunnel": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (de)",
  "title": "Eppenbergtunnel",
  "url": "https://de.wikipedia.org/wiki/Eppenbergtunnel"
 },
 "fc4-de-frankfurt-goettingen": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (de)",
  "title": "Bahnstrecke Frankfurt–Göttingen",
  "url": "https://de.wikipedia.org/wiki/Bahnstrecke_Frankfurt–Göttingen"
 },
 "fc4-de-fuerth-wuerzburg": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (de)",
  "title": "Bahnstrecke Fürth–Würzburg",
  "url": "https://de.wikipedia.org/wiki/Bahnstrecke_Fürth–Würzburg"
 },
 "fc4-de-heitersberglinie": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (de)",
  "title": "Heitersberglinie",
  "url": "https://de.wikipedia.org/wiki/Heitersberglinie"
 },
 "fc4-de-kinzigtalbahn": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (de)",
  "title": "Kinzigtalbahn (Hessen)",
  "url": "https://de.wikipedia.org/wiki/Kinzigtalbahn_(Hessen)"
 },
 "fc4-de-lehrte-harburg": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (de)",
  "title": "Bahnstrecke Lehrte–Hamburg-Harburg",
  "url": "https://de.wikipedia.org/wiki/Bahnstrecke_Lehrte–Hamburg-Harburg"
 },
 "fc4-de-nbs-dresden-prag": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (de)",
  "title": "Neubaustrecke Dresden–Prag",
  "url": "https://de.wikipedia.org/wiki/Neubaustrecke_Dresden%E2%80%93Prag"
 },
 "fc4-de-plochingen-immendingen": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (de)",
  "title": "Bahnstrecke Plochingen–Immendingen",
  "url": "https://de.wikipedia.org/wiki/Bahnstrecke_Plochingen–Immendingen"
 },
 "fc4-de-schienenverkehr-bih": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (de)",
  "title": "Schienenverkehr in Bosnien und Herzegowina",
  "url": "https://de.wikipedia.org/wiki/Schienenverkehr_in_Bosnien_und_Herzegowina"
 },
 "fc4-de-thueringer-bahn": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (de)",
  "title": "Thüringer Bahn",
  "url": "https://de.wikipedia.org/wiki/Thüringer_Bahn"
 },
 "fc4-de-wisenbergtunnel": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (de)",
  "title": "Wisenbergtunnel",
  "url": "https://de.wikipedia.org/wiki/Wisenbergtunnel"
 },
 "fc4-ec-madrid-lisbon-2034": {
  "accessed": "2026-12-23",
  "publisher": "European Commission, DG Mobility and Transport",
  "title": "Commission adopts plan to complete Madrid–Lisbon high-speed connection by 2034",
  "url": "https://transport.ec.europa.eu/news-events/news/commission-adopts-plan-complete-madrid-lisbon-high-speed-connection-2034-2025-10-30_en"
 },
 "fc4-eib-belgrade-nis": {
  "accessed": "2026-12-23",
  "publisher": "European Investment Bank",
  "title": "Belgrade–Niš railway modernisation (project 20210445)",
  "url": "https://www.eib.org/en/projects/pipelines/all/20210445"
 },
 "fc4-eib-belgrade-nis-story": {
  "accessed": "2026-12-23",
  "publisher": "European Investment Bank",
  "title": "Big financing to modernize the Belgrade-Niš railway",
  "url": "https://www.eib.org/stories/belgrade-nis-big-eu-rail-financing"
 },
 "fc4-eib-stalac-djunis": {
  "accessed": "2026-12-23",
  "publisher": "European Investment Bank",
  "title": "Corridor X section Stalac-Djunis (project 20210502)",
  "url": "https://www.eib.org/en/projects/pipelines/all/20210502"
 },
 "fc4-en-basque-y": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (en)",
  "title": "Basque Y",
  "url": "https://en.wikipedia.org/wiki/Basque_Y"
 },
 "fc4-en-bbsa-railway": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (en)",
  "title": "Budapest–Belgrade–Skopje–Athens railway",
  "url": "https://en.wikipedia.org/wiki/Budapest%E2%80%93Belgrade%E2%80%93Skopje%E2%80%93Athens_railway"
 },
 "fc4-en-belgrade-sid": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (en)",
  "title": "Belgrade–Šid railway",
  "url": "https://en.wikipedia.org/wiki/Belgrade–Šid_railway"
 },
 "fc4-en-east-link-project": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (en)",
  "title": "East Link (Sweden)",
  "url": "https://en.wikipedia.org/wiki/East_Link_Project"
 },
 "fc4-en-eurostar": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (en)",
  "title": "Eurostar",
  "url": "https://en.wikipedia.org/wiki/Eurostar"
 },
 "fc4-en-frankfurt-mannheim": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (en)",
  "title": "Frankfurt–Mannheim high-speed railway",
  "url": "https://en.wikipedia.org/wiki/Frankfurt%E2%80%93Mannheim_high-speed_railway"
 },
 "fc4-en-frankfurt-mannheim-hsr": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (en)",
  "title": "Frankfurt–Mannheim high-speed railway",
  "url": "https://en.wikipedia.org/wiki/Frankfurt%E2%80%93Mannheim_high-speed_railway"
 },
 "fc4-en-hanover-minden": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (en)",
  "title": "Hanover–Minden railway",
  "url": "https://en.wikipedia.org/wiki/Hanover–Minden_railway"
 },
 "fc4-en-hsr-czech": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (en)",
  "title": "High-speed rail in the Czech Republic",
  "url": "https://en.wikipedia.org/wiki/High-speed_rail_in_the_Czech_Republic"
 },
 "fc4-en-hsr-italy": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (en)",
  "title": "High-speed rail in Italy",
  "url": "https://en.wikipedia.org/wiki/High-speed_rail_in_Italy"
 },
 "fc4-en-hsr-norway": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (en)",
  "title": "High-speed rail in Norway",
  "url": "https://en.wikipedia.org/wiki/High-speed_rail_in_Norway"
 },
 "fc4-en-hsr-portugal": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (en)",
  "title": "High-speed rail in Portugal",
  "url": "https://en.wikipedia.org/wiki/High-speed_rail_in_Portugal"
 },
 "fc4-en-lgv-bordeaux-toulouse": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (en)",
  "title": "LGV Bordeaux–Toulouse",
  "url": "https://en.wikipedia.org/wiki/LGV_Bordeaux%E2%80%93Toulouse"
 },
 "fc4-en-lgv-montpellier-perpignan": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (en)",
  "title": "LGV Montpellier–Perpignan",
  "url": "https://en.wikipedia.org/wiki/LGV_Montpellier%E2%80%93Perpignan"
 },
 "fc4-en-loetschberg-base-tunnel": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (en)",
  "title": "Lötschberg Base Tunnel",
  "url": "https://en.wikipedia.org/wiki/L%C3%B6tschberg_Base_Tunnel"
 },
 "fc4-en-madrid-extremadura-hsr": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (en)",
  "title": "Madrid–Extremadura high-speed rail line",
  "url": "https://en.wikipedia.org/wiki/Madrid%E2%80%93Extremadura_high-speed_rail_line"
 },
 "fc4-en-madrid-seville-hsr": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (en)",
  "title": "Madrid–Seville high-speed rail line",
  "url": "https://en.wikipedia.org/wiki/Madrid%E2%80%93Seville_high-speed_rail_line"
 },
 "fc4-en-milan-verona-hsr": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (en)",
  "title": "Milan–Verona high-speed railway",
  "url": "https://en.wikipedia.org/wiki/Milan%E2%80%93Verona_high-speed_railway"
 },
 "fc4-en-naples-foggia": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (en)",
  "title": "Naples–Foggia railway",
  "url": "https://en.wikipedia.org/wiki/Naples%E2%80%93Foggia_railway"
 },
 "fc4-en-oberhausen-arnhem": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (en)",
  "title": "Oberhausen–Arnhem railway",
  "url": "https://en.wikipedia.org/wiki/Oberhausen–Arnhem_railway"
 },
 "fc4-en-pehlivankoy-svilengrad": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (en)",
  "title": "Pehlivanköy–Svilengrad railway",
  "url": "https://en.wikipedia.org/wiki/Pehlivanköy–Svilengrad_railway"
 },
 "fc4-en-porto-vigo-hsr": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (en)",
  "title": "Porto–Vigo high-speed rail line",
  "url": "https://en.wikipedia.org/wiki/Porto%E2%80%93Vigo_high-speed_rail_line"
 },
 "fc4-en-rail-ukraine": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (en)",
  "title": "Rail transport in Ukraine",
  "url": "https://en.wikipedia.org/wiki/Rail_transport_in_Ukraine"
 },
 "fc4-en-schwandorf-furth": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (en)",
  "title": "Schwandorf–Furth im Wald railway",
  "url": "https://en.wikipedia.org/wiki/Schwandorf%E2%80%93Furth_im_Wald_railway"
 },
 "fc4-en-spielfeld-trieste": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (en)",
  "title": "Spielfeld-Straß–Trieste railway",
  "url": "https://en.wikipedia.org/wiki/Spielfeld-Straß–Trieste_railway"
 },
 "fc4-en-stuttgart-21": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (en)",
  "title": "Stuttgart 21",
  "url": "https://en.wikipedia.org/wiki/Stuttgart_21"
 },
 "fc4-en-tarvisio-udine": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (en)",
  "title": "Tarvisio–Udine railway",
  "url": "https://en.wikipedia.org/wiki/Pontebbana_railway"
 },
 "fc4-en-tortona-genoa-hsr": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (en)",
  "title": "Tortona–Genoa high-speed railway",
  "url": "https://en.wikipedia.org/wiki/Tortona%E2%80%93Genoa_high-speed_railway"
 },
 "fc4-en-turin-lyon-hsr": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (en)",
  "title": "Turin–Lyon high-speed railway",
  "url": "https://en.wikipedia.org/wiki/Turin%E2%80%93Lyon_high-speed_railway"
 },
 "fc4-en-venice-udine": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (en)",
  "title": "Venice–Udine railway",
  "url": "https://en.wikipedia.org/wiki/Venice–Udine_railway"
 },
 "fc4-err-rb-tallinn-riga": {
  "accessed": "2026-12-23",
  "publisher": "ERR",
  "title": "Rail Baltic lubab Tallinnast Riiga viia 38 euroga ja alla kahe tunni",
  "url": "https://www.err.ee/939998/rail-baltic-lubab-tallinnast-riiga-viia-38-euroga-ja-alla-kahe-tunni"
 },
 "fc4-es-lav-venta-burgos-vitoria": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (es)",
  "title": "Línea de alta velocidad Venta de Baños-Burgos-Vitoria",
  "url": "https://es.wikipedia.org/wiki/Línea_de_alta_velocidad_Venta_de_Baños-Burgos-Vitoria"
 },
 "fc4-es-y-vasca": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (es)",
  "title": "Y vasca",
  "url": "https://es.wikipedia.org/wiki/Y_vasca"
 },
 "fc4-fr-lgv-rhone-alpes": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (fr)",
  "title": "LGV Rhône-Alpes",
  "url": "https://fr.wikipedia.org/wiki/LGV_Rhône-Alpes"
 },
 "fc4-fr-lnmp": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (fr)",
  "title": "Ligne nouvelle Montpellier - Perpignan",
  "url": "https://fr.wikipedia.org/wiki/Ligne_nouvelle_Montpellier_-_Perpignan"
 },
 "fc4-infrabel-axis3": {
  "accessed": "2026-12-23",
  "publisher": "Infrabel",
  "title": "Modernisation Brussels-Luxembourg line (axis 3)",
  "url": "https://infrabel.be/en/project/modernisation-brussels-luxembourg-line-axis-3"
 },
 "fc4-ip-corredor-internacional-sul": {
  "accessed": "2026-12-23",
  "publisher": "Infraestruturas de Portugal",
  "title": "Corredor Internacional Sul",
  "url": "https://www.infraestruturasdeportugal.pt/pt-pt/corredor-internacional-sul-3"
 },
 "fc4-ip-rede-alta-velocidade": {
  "accessed": "2026-12-23",
  "publisher": "Infraestruturas de Portugal",
  "title": "Projeto de Alta Velocidade",
  "url": "https://www.infraestruturasdeportugal.pt/pt-pt/rede-de-alta-velocidade"
 },
 "fc4-it-ferrovia-leopolda": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (it)",
  "title": "Ferrovia Leopolda",
  "url": "https://it.wikipedia.org/wiki/Ferrovia_Leopolda"
 },
 "fc4-it-firenze-belfiore": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (it)",
  "title": "Stazione di Firenze Belfiore",
  "url": "https://it.wikipedia.org/wiki/Stazione_di_Firenze_Belfiore"
 },
 "fc4-it-firenze-roma-dd": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (it)",
  "title": "Ferrovia Firenze-Roma (direttissima)",
  "url": "https://it.wikipedia.org/wiki/Ferrovia_Firenze-Roma_(direttissima)"
 },
 "fc4-it-firenze-smn": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (it)",
  "title": "Stazione di Firenze Santa Maria Novella",
  "url": "https://it.wikipedia.org/wiki/Stazione_di_Firenze_Santa_Maria_Novella"
 },
 "fc4-it-milano-bologna-av": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (it)",
  "title": "Ferrovia Milano-Bologna (alta velocità)",
  "url": "https://it.wikipedia.org/wiki/Ferrovia_Milano-Bologna_(alta_velocità)"
 },
 "fc4-it-torino-milano-av": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (it)",
  "title": "Ferrovia Torino-Milano (alta velocità)",
  "url": "https://it.wikipedia.org/wiki/Ferrovia_Torino-Milano_(alta_velocità)"
 },
 "fc4-it-venezia-trieste-av": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (it)",
  "title": "Ferrovia Venezia-Trieste (alta velocità)",
  "url": "https://it.wikipedia.org/wiki/Ferrovia_Venezia-Trieste_(alta_velocità)"
 },
 "fc4-it-verona-venezia-av": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (it)",
  "title": "Ferrovia Verona-Venezia (alta velocità)",
  "url": "https://it.wikipedia.org/wiki/Ferrovia_Verona-Venezia_(alta_velocit%C3%A0)"
 },
 "fc4-lnmp-presentation": {
  "accessed": "2026-12-23",
  "publisher": "Ligne nouvelle Montpellier-Perpignan (SNCF Réseau)",
  "title": "Présentation du projet global",
  "url": "https://www.ligne-montpellier-perpignan.com/presentation-du-projet-global"
 },
 "fc4-oslosthlm-home": {
  "accessed": "2026-12-23",
  "publisher": "Oslo-Stockholm 2.55 AB",
  "title": "Oslo-Sthlm 2.55",
  "url": "https://www.oslo-sthlm.se/"
 },
 "fc4-pl-kdp-y": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (pl)",
  "title": "Linia kolei dużych prędkości Y",
  "url": "https://pl.wikipedia.org/wiki/Linia_kolei_du%C5%BCych_pr%C4%99dko%C5%9Bci_Y"
 },
 "fc4-railbaltica-about": {
  "accessed": "2026-12-23",
  "publisher": "Rail Baltica",
  "title": "About the project",
  "url": "https://www.railbaltica.org/about-rail-baltica/"
 },
 "fc4-ro-teius-brasov": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (ro)",
  "title": "Calea ferată Teiuș–Brașov",
  "url": "https://ro.wikipedia.org/wiki/Calea_ferată_Teiuș–Brașov"
 },
 "fc4-seat61-serbia": {
  "accessed": "2026-12-23",
  "publisher": "The Man in Seat 61",
  "title": "Train travel in Serbia",
  "url": "https://www.seat61.com/Serbia.htm"
 },
 "fc4-sv-ostlanken": {
  "accessed": "2026-12-23",
  "publisher": "Wikipedia (sv)",
  "title": "Ostlänken",
  "url": "https://sv.wikipedia.org/wiki/Ostlänken"
 },
 "fc7-en-zimmerberg-base-tunnel": {
  "accessed": "2026-12-29",
  "publisher": "Wikipedia (en)",
  "title": "Zimmerberg Base Tunnel",
  "url": "https://en.wikipedia.org/wiki/Zimmerberg_Base_Tunnel"
 }
};
