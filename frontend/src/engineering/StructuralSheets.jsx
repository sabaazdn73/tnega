// engineering/StructuralSheets.jsx
//
// Two structural sheets of the code town's commercial and office building,
// drawn for the home page's "One building, five views" section:
//
//   S-101  Typical floor framing plan
//   S-201  Frame and wall elevation at grid 4, with a plan section of the wall
//
// WHERE EVERY NUMBER COMES FROM. The geometry is the town's own source table
// (public/town/town.js, buildOffice and the "Model geometry and sources"
// table): FEMA P-751 (2009), Ch. 7, the 12-story Berkeley building, with the
// pile caps and piles of Sec. 5.2. Nothing is drawn that the table does not
// give: no reinforcement, no foundations under the interior columns or the
// wall, no basement walls or slab, no floor openings. The sheets say so in
// their notes. If the town's geometry changes, change these with it.
//
// SCALE. S-101: 4 units to a foot. S-201: 2.6 units to a foot for the
// elevation, 9 units to a foot for the wall plan section.
//
// ORIENTATION. Plan north is toward grid 1, with grid A on the west side, as
// in FEMA P-751 Fig. 7-1. S-101 is turned so that north is to the left;
// S-201 looks north, so grid A is on the left.
//
// The keynotes on S-201 are four of the critical checks the town lists for
// "Structural walls and core" (clause and check name as written there).
//
// The sheets are paper: black on white in both themes.

import React from 'react';

const INK = '#111';
const GRID = '#55555A';
const CHAIN = '16 3 2 3';

function Sheet({ children, label, viewBox }) {
  return (
    <div className="overflow-x-auto rounded border border-line bg-white">
      <svg viewBox={viewBox} role="img" aria-label={label} className="block w-full min-w-[820px] h-auto text-black" style={{ fontFamily: 'inherit' }}>
        {children}
      </svg>
    </div>
  );
}

export function SheetS101() {
  return (
    <Sheet
      viewBox="0 0 1040 640"
      label="Sheet S-101, typical floor framing plan of the 12-story office building: grids 1 to 8 at 30 feet and A to D at 20 feet, 36 columns, frame beams on every grid, shear walls on grids 3 to 6 between B and C, pan joists spanning north-south."
    >
      {/* grid lines */}
      <path d="M110 54V506M230 54V506M350 54V506M470 54V506M590 54V506M710 54V506M830 54V506M950 54V506M62 90H966M62 170H966M62 250H966M62 330H966M62 410H966M62 490H966" fill="none" stroke={GRID} strokeWidth="0.6" strokeDasharray={CHAIN} />
      <g fill="#fff" stroke={INK} strokeWidth="0.9">
        {[110, 230, 350, 470, 590, 710, 830, 950].map((x) => <circle key={x} cx={x} cy="40" r="13" />)}
        {[90, 170, 250, 330, 410, 490].map((y) => <circle key={y} cx="48" cy={y} r="13" />)}
      </g>
      <g fontSize="12" fontWeight="600" textAnchor="middle" fill={INK}>
        {[110, 230, 350, 470, 590, 710, 830, 950].map((x, i) => <text key={x} x={x} y="44">{i + 1}</text>)}
        {[['D', 90], ["C'", 170], ['C', 250], ['B', 330], ["A'", 410], ['A', 490]].map(([t, y]) => <text key={t} x="48" y={y + 4}>{t}</text>)}
      </g>
      {/* slab edge, out to out of the columns */}
      <rect x="105" y="85" width="850" height="410" fill="none" stroke={INK} strokeWidth="1.4" />
      {/* frame beams below the slab, 24 in. wide, on grids 1 to 8 and A to D */}
      <path d="M106 85V495M114 85V495M226 85V495M234 85V495M346 85V495M354 85V495M466 85V495M474 85V495M586 85V495M594 85V495M706 85V495M714 85V495M826 85V495M834 85V495M946 85V495M954 85V495M105 86H955M105 94H955M105 246H955M105 254H955M105 326H955M105 334H955M105 486H955M105 494H955" fill="none" stroke={INK} strokeWidth="0.9" strokeDasharray="7 3.5" />
      {/* pan joist ribs at 36 in. on centre, drawn in bay 1-2 only */}
      <path d="M114 102H226M114 114H226M114 126H226M114 138H226M114 150H226M114 162H226M114 174H226M114 186H226M114 198H226M114 210H226M114 222H226M114 234H226M114 258H226M114 270H226M114 282H226M114 294H226M114 306H226M114 318H226M114 342H226M114 354H226M114 366H226M114 378H226M114 390H226M114 402H226M114 414H226M114 426H226M114 438H226M114 450H226M114 462H226M114 474H226" fill="none" stroke={INK} strokeWidth="0.5" strokeDasharray="3 2.5" />
      {/* joist span arrows */}
      <path d="M256 130H324M256 130l7 -3v6zM324 130l-7 -3v6zM376 130H444M376 130l7 -3v6zM444 130l-7 -3v6zM496 130H564M496 130l7 -3v6zM564 130l-7 -3v6zM616 130H684M616 130l7 -3v6zM684 130l-7 -3v6zM736 130H804M736 130l7 -3v6zM804 130l-7 -3v6zM856 130H924M856 130l7 -3v6zM924 130l-7 -3v6zM256 450H324M256 450l7 -3v6zM324 450l-7 -3v6zM376 450H444M376 450l7 -3v6zM444 450l-7 -3v6zM496 450H564M496 450l7 -3v6zM564 450l-7 -3v6zM616 450H684M616 450l7 -3v6zM684 450l-7 -3v6zM736 450H804M736 450l7 -3v6zM804 450l-7 -3v6zM856 450H924M856 450l7 -3v6zM924 450l-7 -3v6zM256 290H324M256 290l7 -3v6zM324 290l-7 -3v6zM376 290H444M376 290l7 -3v6zM444 290l-7 -3v6zM496 290H564M496 290l7 -3v6zM564 290l-7 -3v6zM616 290H684M616 290l7 -3v6zM684 290l-7 -3v6zM856 290H924M856 290l7 -3v6zM924 290l-7 -3v6z" fill={INK} stroke={INK} strokeWidth="0.8" />
      {/* shear walls, 16 in., between the B and C columns on grids 3 to 6 */}
      <g fill="#77777C" stroke={INK} strokeWidth="1.4">
        {[347.3, 467.3, 587.3, 707.3].map((x) => <rect key={x} x={x} y="255" width="5.4" height="70" />)}
      </g>
      {/* columns, 30 x 30 in.: A, B, C, D on every grid; A' and C' on grids 1 and 8 only */}
      <path d="M105 85h10v10h-10zM225 85h10v10h-10zM345 85h10v10h-10zM465 85h10v10h-10zM585 85h10v10h-10zM705 85h10v10h-10zM825 85h10v10h-10zM945 85h10v10h-10zM105 245h10v10h-10zM225 245h10v10h-10zM345 245h10v10h-10zM465 245h10v10h-10zM585 245h10v10h-10zM705 245h10v10h-10zM825 245h10v10h-10zM945 245h10v10h-10zM105 325h10v10h-10zM225 325h10v10h-10zM345 325h10v10h-10zM465 325h10v10h-10zM585 325h10v10h-10zM705 325h10v10h-10zM825 325h10v10h-10zM945 325h10v10h-10zM105 485h10v10h-10zM225 485h10v10h-10zM345 485h10v10h-10zM465 485h10v10h-10zM585 485h10v10h-10zM705 485h10v10h-10zM825 485h10v10h-10zM945 485h10v10h-10zM105 165h10v10h-10zM945 165h10v10h-10zM105 405h10v10h-10zM945 405h10v10h-10z" fill={INK} />
      {/* elevation mark: sheet S-201 looks north along grid 4 */}
      <path d="M470 58V80M470 62H452M470 500V520M470 516H452" fill="none" stroke={INK} strokeWidth="2.2" />
      <path d="M452 62l9 -4.5v9zM452 516l9 -4.5v9z" fill={INK} />
      <path d="M722 290H714M770 343V335M841 104L836 96" fill="none" stroke={INK} strokeWidth="0.7" />
      <g fontSize="9.5" fill={INK}>
        <text x="290" y="122" textAnchor="middle">PAN JOISTS</text>
        <text x="290" y="442" textAnchor="middle">PAN JOISTS</text>
        <text x="725" y="287">16" SHEAR WALL</text>
        <text x="725" y="299">GRIDS 3, 4, 5, 6</text>
        <text x="722" y="353">24"×32" BEAM, TYP.</text>
        <text x="843" y="112">30"×30" COL., TYP.</text>
        <text x="477" y="73" fontWeight="700">1/S-201</text>
        <text x="477" y="524" fontWeight="700">1/S-201</text>
      </g>
      {/* dimension strings */}
      <path d="M110 540H950M110 500V546M230 500V546M350 500V546M590 500V546M710 500V546M830 500V546M950 500V546M105 562H955M105 500V568M955 500V568M982 90V490M960 90H988M960 170H988M960 250H988M960 330H988M960 410H988M960 490H988M1010 85V495M960 85H1016M960 495H1016" fill="none" stroke={INK} strokeWidth="0.6" />
      <path d="M106 544l8 -8M226 544l8 -8M346 544l8 -8M466 544l8 -8M586 544l8 -8M706 544l8 -8M826 544l8 -8M946 544l8 -8M101 566l8 -8M951 566l8 -8M978 94l8 -8M978 174l8 -8M978 254l8 -8M978 334l8 -8M978 414l8 -8M978 494l8 -8M1006 89l8 -8M1006 499l8 -8" fill="none" stroke={INK} strokeWidth="1.3" />
      <g fontSize="10" textAnchor="middle" fill={INK}>
        {[170, 290, 410, 530, 650, 770, 890].map((x) => <text key={x} x={x} y="535">30'-0"</text>)}
        <text x="530" y="557">212'-6" OUT TO OUT OF COLUMNS</text>
        {[130, 210, 290, 370, 450].map((y) => <text key={y} x="977" y={y} transform={`rotate(-90 977 ${y})`}>20'-0"</text>)}
        <text x="1005" y="290" transform="rotate(-90 1005 290)">102'-6" OUT TO OUT OF COLUMNS</text>
      </g>
      {/* title strip */}
      <path d="M20 582H1020M20 609H250" fill="none" stroke={INK} strokeWidth="0.8" />
      <text x="20" y="604" fontSize="15" fontWeight="700" fill={INK}>TYPICAL FLOOR FRAMING PLAN</text>
      <text x="20" y="624" fontSize="9.5" fill={INK}>RC CODE TOWN, COMMERCIAL AND OFFICE BUILDING</text>
      <rect x="300" y="598" width="40" height="5" fill={INK} stroke={INK} strokeWidth="0.6" />
      <rect x="340" y="598" width="40" height="5" fill="#fff" stroke={INK} strokeWidth="0.6" />
      <rect x="380" y="598" width="80" height="5" fill={INK} stroke={INK} strokeWidth="0.6" />
      <g fontSize="9" textAnchor="middle" fill={INK}>
        <text x="300" y="616">0</text><text x="340" y="616">10</text><text x="380" y="616">20</text><text x="460" y="616">40 FT</text>
      </g>
      <circle cx="524" cy="606" r="13" fill="none" stroke={INK} strokeWidth="0.9" />
      <path d="M535 606H517" fill="none" stroke={INK} strokeWidth="1.2" />
      <path d="M512 606l9 -4.5v9z" fill={INK} />
      <text x="500" y="610" fontSize="11" fontWeight="700" textAnchor="middle" fill={INK}>N</text>
      <g fontSize="9" fill={INK}>
        <text x="560" y="594">1. GEOMETRY FROM FEMA P-751 (2009), CH. 7, FIG. 7-1.</text>
        <text x="560" y="605">2. ONE-WAY PAN JOISTS: 6" WEB, 16" + 4" SLAB, AT 36" O.C. RIBS DRAWN IN BAY 1-2 ONLY.</text>
        <text x="560" y="616">3. FLOOR OPENINGS IN BAY B-C, GRIDS 4 TO 5, NOT DIMENSIONED IN SOURCE; NOT SHOWN.</text>
        <text x="560" y="627">4. FOR ILLUSTRATION. NOT FOR CONSTRUCTION.</text>
      </g>
      <rect x="962" y="588" width="58" height="42" fill="none" stroke={INK} strokeWidth="0.9" />
      <text x="991" y="615" fontSize="15" fontWeight="700" textAnchor="middle" fill={INK}>S-101</text>
    </Sheet>
  );
}

// Levels of S-201: [mark, elevation, y on the sheet]. Grade is y = 490; 2.6 units to a foot.
const LEVELS = [
  ['R', '+161\'-0"', 71.4], ['12', '+148\'-0"', 105.2], ['11', '+135\'-0"', 139], ['10', '+122\'-0"', 172.8],
  ['9', '+109\'-0"', 206.6], ['8', '+96\'-0"', 240.4], ['7', '+83\'-0"', 274.2], ['6', '+70\'-0"', 308],
  ['5', '+57\'-0"', 341.8], ['4', '+44\'-0"', 375.6], ['3', '+31\'-0"', 409.4], ['2', '+18\'-0"', 443.2],
];
// Frame beams, 32 in. deep, at grade and at every level above it.
const BEAM_LEVELS = [490, ...LEVELS.map((l) => l[2])];
const KEYNOTES = [
  ['18.10.3.1', 'SHEAR AMPLIFICATION Ve = Ωv ωv Vu IN SPECIAL WALLS'],
  ['18.10.6.2', 'BOUNDARY ELEMENTS: NEED, HEIGHT, THICKNESS, DRIFT CAPACITY'],
  ['18.10.2.3(c)', 'NO LAP SPLICES IN BOUNDARY REGIONS AT CRITICAL SECTION'],
  ['ASCE 7 12.10.2.1', 'COLLECTOR FORCE WITH Ω0, LARGEST OF THREE CASES'],
];
const S201_NOTES = [
  [560, '1. GEOMETRY FROM FEMA P-751 (2009), CH. 7: FIG. 7-2, PP. 7-12, 7-60, 7-61.'],
  [560, '2. COLUMNS 30" × 30". FRAME BEAMS 24" WIDE × 32" DEEP. WALL PANEL 16".'],
  [560, '3. PILE CAPS AND PILES FROM FEMA P-751 SEC. 5.2, A SIMILAR 12-STORY BUILDING:'],
  [572, '2 × 2 PILES, 22" DIA. AT 66"; CAP 9\'-2" × 9\'-2" × 4\'-0", TOP 1\'-6" BELOW THE'],
  [572, 'LOWEST FLOOR; SIDE PILES 49\'-0" LONG.'],
  [560, '4. FOUNDATIONS AT INTERIOR COLUMNS AND WALL, BASEMENT WALLS AND SLAB:'],
  [572, 'NOT GIVEN IN SOURCE; NOT SHOWN.'],
  [560, '5. REINFORCEMENT NOT SHOWN. FOR ILLUSTRATION. NOT FOR CONSTRUCTION.'],
];

export function SheetS201() {
  return (
    <Sheet
      viewBox="0 0 1040 650"
      label="Sheet S-201, frame and wall elevation at grid 4 looking north: columns at A, B, C and D, frame beams at every level from grade to the roof at 161 feet, a 16 inch shear wall between B and C, pile caps and piles at the side columns, with a plan section of the wall and four keynotes tied to code clauses."
    >
      <defs>
        <pattern id="s201-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="6" height="6" fill="#EFEFF1" />
          <path d="M0 0V6" stroke="#77777C" strokeWidth="0.8" fill="none" />
        </pattern>
      </defs>
      {/* grid lines: elevation, then the wall plan section */}
      <path d="M150 42V584M254 42V584M306 42V584M410 42V584M571.25 86V140M751.25 86V140M538 120H770" fill="none" stroke={GRID} strokeWidth="0.6" strokeDasharray={CHAIN} />
      {/* frame beams between A-B and C-D; the wall takes bay B-C */}
      <path d={BEAM_LEVELS.map((y) => `M153.25 ${y}h97.5v6.9h-97.5zM309.25 ${y}h97.5v6.9h-97.5z`).join('')} fill="#fff" stroke={INK} strokeWidth="1" />
      {/* shear wall, basement to roof */}
      <rect x="257.25" y="71.4" width="45.5" height="457.6" fill="url(#s201-hatch)" stroke={INK} strokeWidth="1.5" />
      <path d={BEAM_LEVELS.filter((y) => y !== 71.4).map((y) => `M257.25 ${y}H302.75`).join('')} fill="none" stroke={INK} strokeWidth="0.6" />
      {/* columns; A and D run down to their pile caps, 1'-6" below the basement floor */}
      <g fill="#fff" stroke={INK} strokeWidth="1.2">
        <rect x="146.75" y="71.4" width="6.5" height="461.5" /><rect x="250.75" y="71.4" width="6.5" height="457.6" />
        <rect x="302.75" y="71.4" width="6.5" height="457.6" /><rect x="406.75" y="71.4" width="6.5" height="461.5" />
        <rect x="138.1" y="532.9" width="23.8" height="10.4" /><rect x="398.1" y="532.9" width="23.8" height="10.4" />
      </g>
      {/* piles, broken off */}
      <path d="M140.45 543.3V570M145.25 543.3V570M154.75 543.3V570M159.55 543.3V570M400.45 543.3V570M405.25 543.3V570M414.75 543.3V570M419.55 543.3V570" fill="none" stroke={INK} strokeWidth="1" />
      <path d="M138.5 570q2.2 -3 4.4 0t4.4 0M152.8 570q2.2 -3 4.4 0t4.4 0M398.5 570q2.2 -3 4.4 0t4.4 0M412.8 570q2.2 -3 4.4 0t4.4 0" fill="none" stroke={INK} strokeWidth="0.8" />
      {/* basement floor level (slab not given), grade */}
      <path d="M153.25 529H406.75" fill="none" stroke={INK} strokeWidth="0.7" strokeDasharray="5 3" />
      <path d="M96 490H146.75M413.25 490H470" fill="none" stroke={INK} strokeWidth="1.8" />
      <path d="M104 490l-6 7M114 490l-6 7M124 490l-6 7M134 490l-6 7M144 490l-6 7M424 490l-6 7M434 490l-6 7M444 490l-6 7M454 490l-6 7M464 490l-6 7" fill="none" stroke={INK} strokeWidth="0.7" />
      {/* the member under review */}
      <rect x="246" y="66" width="68" height="468" fill="#C2410C" fillOpacity="0.06" stroke="#C2410C" strokeWidth="1.6" strokeDasharray="6 3" />
      {/* grid bubbles */}
      <g fill="#fff" stroke={INK} strokeWidth="0.9">
        <circle cx="150" cy="28" r="12" /><circle cx="254" cy="28" r="12" /><circle cx="306" cy="28" r="12" /><circle cx="410" cy="28" r="12" />
        <circle cx="571.25" cy="74" r="11" /><circle cx="751.25" cy="74" r="11" /><circle cx="526" cy="120" r="11" />
      </g>
      <g fontSize="12" fontWeight="600" textAnchor="middle" fill={INK}>
        <text x="150" y="32">A</text><text x="254" y="32">B</text><text x="306" y="32">C</text><text x="410" y="32">D</text>
        <text x="571.25" y="78">B</text><text x="751.25" y="78">C</text><text x="526" y="124">4</text>
      </g>
      {/* dimension strings and level marks */}
      <path d={`M150 58H410M436 71.4V529M417 71.4H464M417 443.2H442M417 529H442M458 71.4V490M118 529H146${LEVELS.map((l) => `M118 ${l[2]}H146`).join('')}`} fill="none" stroke={INK} strokeWidth="0.6" />
      <path d="M146 62l8 -8M250 62l8 -8M302 62l8 -8M406 62l8 -8M432 75.4l8 -8M432 447.2l8 -8M432 494l8 -8M432 533l8 -8M454 75.4l8 -8M454 494l8 -8" fill="none" stroke={INK} strokeWidth="1.3" />
      <g fontSize="10" textAnchor="middle" fill={INK}>
        <text x="202" y="54">40'-0"</text><text x="280" y="54">20'-0"</text><text x="358" y="54">40'-0"</text>
        <text x="431.5" y="257" transform="rotate(-90 431.5 257)">11 STORIES AT 13'-0" = 143'-0"</text>
        <text x="431.5" y="466.6" transform="rotate(-90 431.5 466.6)">18'-0"</text>
        <text x="431.5" y="509.5" transform="rotate(-90 431.5 509.5)">15'-0"</text>
        <text x="453.5" y="281" transform="rotate(-90 453.5 281)">161'-0" ABOVE GRADE</text>
      </g>
      <g fontSize="9.5" fill={INK}>
        <text x="62" y="56" fontWeight="700">LEVEL</text><text x="114" y="56" fontWeight="700" textAnchor="end">EL.</text>
        {LEVELS.map(([mark, el, y]) => (
          <React.Fragment key={mark}>
            <text x="62" y={y + 3.5} fontWeight="700">{mark}</text><text x="114" y={y + 3.5} textAnchor="end">{el}</text>
          </React.Fragment>
        ))}
        <text x="62" y="486" fontWeight="700">G</text><text x="92" y="486" textAnchor="end">0'-0"</text>
        <text x="62" y="532.5" fontWeight="700">B</text><text x="114" y="532.5" textAnchor="end">−15'-0"</text>
        <text x="426" y="541">PILE CAP</text><text x="426" y="562">PILES</text>
        <text x="280" y="550" textAnchor="middle">FOUNDATION NOT</text><text x="280" y="561" textAnchor="middle">GIVEN IN SOURCE</text>
      </g>
      {/* keynotes on the elevation and their list */}
      <path d="M234 470H250.75M327.5 482L310 489M202 404V409.4" fill="none" stroke={INK} strokeWidth="0.8" />
      <g fill="#fff" stroke={INK} strokeWidth="1">
        <circle cx="280" cy="466" r="8" /><circle cx="226" cy="470" r="8" /><circle cx="334" cy="478" r="8" /><circle cx="202" cy="396" r="8" />
        {KEYNOTES.map((k, i) => <circle key={k[0]} cx="568" cy={267 + 20 * i} r="8" />)}
        <circle cx="569" cy="196" r="9" /><circle cx="30" cy="618" r="9" />
      </g>
      <g fontSize="10" fontWeight="700" textAnchor="middle" fill={INK}>
        <text x="280" y="469.5">1</text><text x="226" y="473.5">2</text><text x="334" y="481.5">3</text><text x="202" y="399.5">4</text>
        {KEYNOTES.map((k, i) => <text key={k[0]} x="568" y={270.5 + 20 * i}>{i + 1}</text>)}
        <text x="569" y="199.5">2</text><text x="30" y="621.5">1</text>
      </g>
      {/* wall plan section: 16 in. panel, 17'-6" clear between the 30 in. columns */}
      <path d="M560 108.75h22.5v5.25h157.5v-5.25h22.5v22.5h-22.5v-5.25h-157.5v5.25h-22.5z" fill="url(#s201-hatch)" stroke={INK} strokeWidth="1.6" />
      <path d="M582.5 150H740M560 168H762.5M582.5 135V154M740 135V154M560 135V172M762.5 135V172M776 114V126M766 114H780M766 126H780" fill="none" stroke={INK} strokeWidth="0.6" />
      <path d="M578.5 154l8 -8M736 154l8 -8M556 172l8 -8M758.5 172l8 -8M773 117l6 -6M773 129l6 -6" fill="none" stroke={INK} strokeWidth="1.3" />
      <g fontSize="9.5" fill={INK}>
        <text x="588" y="99">30"×30" COL.</text><text x="734" y="99" textAnchor="end">30"×30" COL.</text>
        <text x="661.25" y="110" textAnchor="middle">16" WALL PANEL</text>
        <text x="661.25" y="146" textAnchor="middle">17'-6" CLEAR</text>
        <text x="661.25" y="164" textAnchor="middle">22'-6" OVERALL</text>
        <text x="785" y="123.5">16"</text>
        <text x="584" y="200" fontSize="11" fontWeight="700">WALL PLAN SECTION AT GRID 4</text>
        <text x="584" y="212">REINFORCEMENT NOT SHOWN</text>
        <text x="560" y="246" fontSize="11" fontWeight="700">KEYNOTES</text><text x="624" y="246">ACI 318-19 UNLESS NOTED</text>
        {KEYNOTES.map(([clause, check], i) => (
          <React.Fragment key={clause}>
            <text x="584" y={270.5 + 20 * i} fontWeight="700">{clause}</text><text x="690" y={270.5 + 20 * i}>{check}</text>
          </React.Fragment>
        ))}
        <text x="560" y="372" fontSize="11" fontWeight="700">NOTES</text>
        {S201_NOTES.map(([x, t], i) => <text key={t} x={x} y={394 + 13 * i}>{t}</text>)}
        <text x="46" y="641">RC CODE TOWN, COMMERCIAL AND OFFICE BUILDING</text>
      </g>
      {/* title strip */}
      <path d="M560 252H1020M560 378H1020M20 598H1020M46 627H452" fill="none" stroke={INK} strokeWidth="0.8" />
      <text x="46" y="622" fontSize="14" fontWeight="700" fill={INK}>FRAME AND WALL ELEVATION AT GRID 4, LOOKING NORTH</text>
      <rect x="520" y="612" width="26" height="5" fill={INK} stroke={INK} strokeWidth="0.6" />
      <rect x="546" y="612" width="26" height="5" fill="#fff" stroke={INK} strokeWidth="0.6" />
      <rect x="572" y="612" width="52" height="5" fill={INK} stroke={INK} strokeWidth="0.6" />
      <g fontSize="9" textAnchor="middle" fill={INK}>
        <text x="520" y="630">0</text><text x="546" y="630">10</text><text x="572" y="630">20</text><text x="624" y="630">40 FT</text>
      </g>
      <text x="680" y="620" fontSize="9" fill={INK}>SCALE BAR FOR ELEVATION 1.</text>
      <text x="680" y="631" fontSize="9" fill={INK}>DETAIL 2 AT LARGER SCALE, DIMENSIONED.</text>
      <rect x="962" y="604" width="58" height="40" fill="none" stroke={INK} strokeWidth="0.9" />
      <text x="991" y="630" fontSize="15" fontWeight="700" textAnchor="middle" fill={INK}>S-201</text>
    </Sheet>
  );
}
