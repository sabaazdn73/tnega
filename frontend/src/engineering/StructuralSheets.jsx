// engineering/StructuralSheets.jsx
//
// Four structural sheets of the code town's commercial and office building,
// drawn for the home page's "One building, five views" section, one sheet to
// a view:
//
//   S-101  Typical floor framing plan
//   S-201  Frame and wall elevation at grid 4, with a plan section of the wall
//   S-301  Wall base elevation at grid 4, keynoted to four code checks
//   S-302  Wall plan section at grid 4, with three review flags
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
// elevation, 9 units to a foot for the wall plan section. S-301: 8 units to
// a foot. S-302: 28 units to a foot.
//
// ORIENTATION. Plan north is toward grid 1, with grid A on the west side, as
// in FEMA P-751 Fig. 7-1. S-101 is turned so that north is to the left;
// S-201 and S-301 look north, so grid A is on the left; S-302 has north up.
//
// The keynotes on S-301 are four of the critical checks the town lists for
// "Structural walls and core" (clause and check name as written there). The
// flags on S-302 are three of its failure cards, shortened. Two things on
// S-301 are not in the town's table and the sheet says so in its notes: the
// critical section is assumed at grade, and ld below it is not to scale.
//
// The sheets are paper: black on white in both themes.

import React from 'react';

const INK = '#111';
const GRID = '#55555A';
const CHAIN = '16 3 2 3';
const ACCENT = '#C2410C';
const RED = '#B91C1C';
const AMBER = '#B45309';

function Hatch({ id }) {
  return (
    <pattern id={id} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="6" height="6" fill="#EFEFF1" />
      <path d="M0 0V6" stroke="#77777C" strokeWidth="0.8" fill="none" />
    </pattern>
  );
}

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
// Members tagged on S-201: [name, size and extent].
const MEMBERS = [
  ['SHEAR WALL', '16" PANEL BETWEEN COLUMNS B AND C, BASEMENT TO ROOF'],
  ['COLUMNS', '30" × 30", ALL LEVELS'],
  ['FRAME BEAMS', '24" WIDE × 32" DEEP, GRADE TO ROOF'],
  ['PILE CAPS', '9\'-2" × 9\'-2" × 4\'-0" ON 2 × 2 PILES, AT A AND D'],
];
const S201_NOTES = [
  [560, '1. GEOMETRY FROM FEMA P-751 (2009), CH. 7: FIG. 7-2, PP. 7-12, 7-60, 7-61.'],
  [560, '2. PILE CAPS AND PILES FROM FEMA P-751 SEC. 5.2, A SIMILAR 12-STORY BUILDING:'],
  [572, '22" DIA. PILES AT 66"; CAP TOP 1\'-6" BELOW THE LOWEST FLOOR; SIDE PILES'],
  [572, '49\'-0" LONG.'],
  [560, '3. FOUNDATIONS AT INTERIOR COLUMNS AND WALL, BASEMENT WALLS AND SLAB:'],
  [572, 'NOT GIVEN IN SOURCE; NOT SHOWN.'],
  [560, '4. CODE CHECKS FOR THE WALL: SEE S-301. REVIEW FLAGS: SEE S-302.'],
  [560, '5. REINFORCEMENT NOT SHOWN. FOR ILLUSTRATION. NOT FOR CONSTRUCTION.'],
];

export function SheetS201() {
  return (
    <Sheet
      viewBox="0 0 1040 650"
      label="Sheet S-201, frame and wall elevation at grid 4 looking north: columns at A, B, C and D, frame beams at every level from grade to the roof at 161 feet, a 16 inch shear wall between B and C, pile caps and piles at the side columns, with a plan section of the wall and a key to the four kinds of member. The wall is marked as the member under review."
    >
      <defs><Hatch id="s201-hatch" /></defs>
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
      <rect x="246" y="66" width="68" height="468" fill={ACCENT} fillOpacity="0.06" stroke={ACCENT} strokeWidth="1.6" strokeDasharray="6 3" />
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
        <text x="280" y="550" textAnchor="middle">FOUNDATION NOT</text><text x="280" y="561" textAnchor="middle">GIVEN IN SOURCE</text>
      </g>
      {/* member tags on the elevation and their list */}
      <path d="M168 470H153.25M202 404V409.4M379.5 549L398.1 540.5" fill="none" stroke={INK} strokeWidth="0.8" />
      <g fill="#fff" stroke={INK} strokeWidth="1">
        <circle cx="280" cy="466" r="8" /><circle cx="176" cy="470" r="8" /><circle cx="202" cy="396" r="8" /><circle cx="372" cy="552" r="8" />
        {MEMBERS.map((m, i) => <circle key={m[0]} cx="568" cy={267 + 20 * i} r="8" />)}
        <circle cx="569" cy="196" r="9" /><circle cx="30" cy="618" r="9" />
      </g>
      <g fontSize="10" fontWeight="700" textAnchor="middle" fill={INK}>
        <text x="280" y="469.5">1</text><text x="176" y="473.5">2</text><text x="202" y="399.5">3</text><text x="372" y="555.5">4</text>
        {MEMBERS.map((m, i) => <text key={m[0]} x="568" y={270.5 + 20 * i}>{i + 1}</text>)}
        <text x="569" y="199.5">2</text><text x="30" y="621.5">1</text>
      </g>
      <rect x="560" y="341" width="16" height="11" fill={ACCENT} fillOpacity="0.06" stroke={ACCENT} strokeWidth="1.4" strokeDasharray="4 2" />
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
        <text x="560" y="246" fontSize="11" fontWeight="700">MEMBERS ON GRID 4</text>
        {MEMBERS.map(([name, size], i) => (
          <React.Fragment key={name}>
            <text x="584" y={270.5 + 20 * i} fontWeight="700">{name}</text><text x="668" y={270.5 + 20 * i}>{size}</text>
          </React.Fragment>
        ))}
        <text x="584" y="350.5">MEMBER UNDER REVIEW: THE SHEAR WALL, 1</text>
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

// S-301: 8 units to a foot. Grid B at x = 210, grid C at x = 370. Levels: [mark, elevation, y on the sheet].
const S301_LEVELS = [['3', '+31\'-0"', 188], ['2', '+18\'-0"', 292], ['G', '0\'-0"', 436], ['B', '−15\'-0"', 556]];
const S301_BEAMS = [188, 292, 436];
// Four of the eight critical checks of "Structural walls and core": [clause, check, where it applies on the sheet].
const KEYNOTES = [
  ['18.10.3.1', 'SHEAR AMPLIFICATION Ve = Ωv ωv Vu IN SPECIAL WALLS', 'WALL PANEL, GRIDS B TO C'],
  ['18.10.6.2', 'BOUNDARY ELEMENTS: NEED, HEIGHT, THICKNESS, DRIFT CAPACITY', 'WALL ENDS AT COLUMNS B AND C'],
  ['18.10.2.3(c)', 'NO LAP SPLICES IN BOUNDARY REGIONS AT CRITICAL SECTION', 'TONED REGIONS: hsx ABOVE AND ℓd BELOW THE CRITICAL SECTION'],
  ['ASCE 7 12.10.2.1', 'COLLECTOR FORCE WITH Ω0, LARGEST OF THREE CASES', 'BEAMS ON THE WALL LINE, EACH FLOOR'],
];
const S301_NOTES = [
  '1. GEOMETRY FROM FEMA P-751 (2009), CH. 7. FULL HEIGHT: SEE S-201. PLAN SECTION: SEE S-302.',
  '2. KEYNOTES ARE FOUR OF THE EIGHT CRITICAL CHECKS FOR STRUCTURAL WALLS AND CORE.',
  '3. CRITICAL SECTION ASSUMED AT GRADE FOR ILLUSTRATION. THE ANALYSIS SETS IT.',
  '4. hsx = 18\'-0", THE STORY ABOVE GRADE. ℓd NOT TO SCALE.',
  '5. FOUNDATION, BASEMENT WALLS AND SLAB NOT GIVEN IN SOURCE; NOT SHOWN.',
  '6. REINFORCEMENT AND FLOOR FRAMING NOT SHOWN. NOT FOR CONSTRUCTION.',
];
// A broken-off beam end: a short zigzag across the 32 in. depth.
const beamBreak = (x, y) => `M${x} ${y - 5}v9l-5 3.5l10 6l-5 3.5v9.3`;

export function SheetS301() {
  return (
    <Sheet
      viewBox="0 0 1040 650"
      label="Sheet S-301, the base of the shear wall on grid 4 looking north, from the basement floor to level 3: the 16 inch wall panel between the columns at B and C, the frame beams on the wall line at grade, level 2 and level 3, and four keynotes that tie code clauses to the wall panel, the wall ends, the boundary regions at the critical section and the collector beams."
    >
      <defs><Hatch id="s301-hatch" /></defs>
      <path d="M210 112V564M370 112V564" fill="none" stroke={GRID} strokeWidth="0.6" strokeDasharray={CHAIN} />
      {/* frame beams on the wall line, broken off 11 ft from the columns */}
      <path d={S301_BEAMS.map((y) => `M200 ${y}H112M200 ${y + 21.3}H112M380 ${y}H468M380 ${y + 21.3}H468`).join('')} fill="none" stroke={INK} strokeWidth="1" />
      <path d={S301_BEAMS.map((y) => beamBreak(112, y) + beamBreak(468, y)).join('')} fill="none" stroke={INK} strokeWidth="0.8" />
      {/* wall panel and its two columns, broken off above level 3 */}
      <path d="M220 146V556H360V146" fill="url(#s301-hatch)" stroke={INK} strokeWidth="1.5" />
      <path d="M220 188H360M220 292H360" fill="none" stroke={INK} strokeWidth="0.6" />
      <path d="M200 146V556H220V146M360 146V556H380V146" fill="#fff" stroke={INK} strokeWidth="1.2" />
      {/* boundary regions with no lap splices: hsx above and ld below the critical section */}
      <g fill={ACCENT} fillOpacity="0.16" stroke={ACCENT} strokeWidth="1.4">
        <rect x="200" y="292" width="20" height="168" /><rect x="360" y="292" width="20" height="168" />
      </g>
      <path d="M186 146H274l5 -8l10 16l5 -8H394" fill="none" stroke={INK} strokeWidth="0.9" />
      {/* critical section, assumed at grade; basement floor level (slab not given) */}
      <path d="M190 436H390" fill="none" stroke={INK} strokeWidth="2.2" strokeDasharray="12 4 3 4" />
      <path d="M112 556H200M380 556H468" fill="none" stroke={INK} strokeWidth="0.7" strokeDasharray="5 3" />
      {/* text on the hatch sits on white */}
      <g fill="#fff">
        <rect x="237" y="236" width="86" height="14" /><rect x="228" y="408" width="98" height="25" />
        <rect x="325" y="331" width="12" height="66" /><rect x="320" y="443" width="15" height="13" />
      </g>
      {/* hsx and ld, dimensioned inside the panel beside column C */}
      <path d="M341 292V460M335 460H360" fill="none" stroke={INK} strokeWidth="0.6" />
      <path d="M337 296l8 -8M337 440l8 -8M337 464l8 -8" fill="none" stroke={INK} strokeWidth="1.3" />
      {/* grid bubbles */}
      <g fill="#fff" stroke={INK} strokeWidth="0.9"><circle cx="210" cy="100" r="12" /><circle cx="370" cy="100" r="12" /></g>
      <g fontSize="12" fontWeight="600" textAnchor="middle" fill={INK}><text x="210" y="104">B</text><text x="370" y="104">C</text></g>
      {/* dimension strings and level marks */}
      <path d={`M210 128H370M500 188V556M474 188H506M474 292H506M474 436H506M474 556H506${S301_LEVELS.map((l) => `M104 ${l[2]}H110`).join('')}M392 237H380`} fill="none" stroke={INK} strokeWidth="0.6" />
      <path d="M206 132l8 -8M366 132l8 -8M496 192l8 -8M496 296l8 -8M496 440l8 -8M496 560l8 -8" fill="none" stroke={INK} strokeWidth="1.3" />
      <g fontSize="10" textAnchor="middle" fill={INK}>
        <text x="290" y="124">20'-0"</text>
        <text x="495.5" y="240" transform="rotate(-90 495.5 240)">13'-0"</text>
        <text x="495.5" y="364" transform="rotate(-90 495.5 364)">18'-0"</text>
        <text x="495.5" y="496" transform="rotate(-90 495.5 496)">15'-0"</text>
        <text x="334.5" y="364" transform="rotate(-90 334.5 364)">hsx = 18'-0"</text>
      </g>
      <g fontSize="9.5" fill={INK}>
        <text x="40" y="170" fontWeight="700">LEVEL</text><text x="100" y="170" fontWeight="700" textAnchor="end">EL.</text>
        {S301_LEVELS.map(([mark, el, y]) => (
          <React.Fragment key={mark}>
            <text x="40" y={y + 3.5} fontWeight="700">{mark}</text><text x="100" y={y + 3.5} textAnchor="end">{el}</text>
          </React.Fragment>
        ))}
        <text x="280" y="246.5" textAnchor="middle">16" WALL PANEL</text>
        <text x="277" y="418.5" textAnchor="middle" fontWeight="700">CRITICAL SECTION</text><text x="277" y="429.5" textAnchor="middle">ASSUMED AT GRADE</text>
        <text x="333" y="453" textAnchor="end">ℓd</text>
        <text x="395" y="240.5">30"×30" COL.</text>
        <text x="156" y="227" textAnchor="middle">24"×32" BEAM</text>
        <text x="437" y="267.5">TYP. EACH FLOOR</text>
        <text x="290" y="574" textAnchor="middle">FOUNDATION NOT GIVEN IN SOURCE</text>
      </g>
      {/* keynotes on the elevation */}
      <path d="M165 350H200M416 396L381 408M424 273V292" fill="none" stroke={INK} strokeWidth="0.8" />
      <g fill="#fff" stroke={INK} strokeWidth="1">
        <circle cx="280" cy="350" r="9" /><circle cx="156" cy="350" r="9" /><circle cx="424" cy="392" r="9" /><circle cx="424" cy="264" r="9" />
        {KEYNOTES.map((k, i) => <circle key={k[0]} cx="568" cy={232.5 + 32 * i} r="8" />)}
        <circle cx="30" cy="618" r="9" />
      </g>
      <g fontSize="10" fontWeight="700" textAnchor="middle" fill={INK}>
        <text x="280" y="353.5">1</text><text x="156" y="353.5">2</text><text x="424" y="395.5">3</text><text x="424" y="267.5">4</text>
        {KEYNOTES.map((k, i) => <text key={k[0]} x="568" y={236 + 32 * i}>{i + 1}</text>)}
        <text x="30" y="621.5">1</text>
      </g>
      {/* key plan, turned as S-101: north to the left */}
      <path d="M592 70.9V163.1M619 70.9V163.1M646 70.9V163.1M673 70.9V163.1M700 70.9V163.1M727 70.9V163.1M754 70.9V163.1M781 70.9V163.1M590.9 72H782.1M590.9 108H782.1M590.9 126H782.1M590.9 162H782.1" fill="none" stroke={GRID} strokeWidth="0.4" />
      <rect x="590.9" y="70.9" width="191.2" height="92.2" fill="none" stroke={INK} strokeWidth="1" />
      <path d="M646 108V126M700 108V126M727 108V126" fill="none" stroke="#77777C" strokeWidth="2.6" />
      <path d="M673 108V126" fill="none" stroke={ACCENT} strokeWidth="4" />
      <circle cx="838" cy="88" r="11" fill="none" stroke={INK} strokeWidth="0.9" />
      <path d="M848 88H832" fill="none" stroke={INK} strokeWidth="1.2" />
      <path d="M827 88l9 -4.5v9z" fill={INK} />
      <g fontSize="8.5" textAnchor="middle" fill={INK}>
        <text x="592" y="175">1</text><text x="673" y="175" fontWeight="700">4</text><text x="781" y="175">8</text>
        <text x="582" y="75">D</text><text x="582" y="111" fontWeight="700">C</text><text x="582" y="129" fontWeight="700">B</text><text x="582" y="165">A</text>
      </g>
      <text x="815" y="92" fontSize="11" fontWeight="700" textAnchor="middle" fill={INK}>N</text>
      <g fontSize="9.5" fill={INK}>
        <text x="560" y="60" fontSize="11" fontWeight="700">KEY PLAN</text>
        <text x="806" y="124">WALL ON GRID 4, BETWEEN B AND C.</text>
        <text x="806" y="136">THE ELEVATION LOOKS NORTH.</text>
        <text x="806" y="148">WALLS ALSO ON GRIDS 3, 5 AND 6.</text>
        <text x="560" y="204" fontSize="11" fontWeight="700">KEYNOTES</text><text x="624" y="204">ACI 318-19 UNLESS NOTED</text>
        {KEYNOTES.map(([clause, check, where], i) => (
          <React.Fragment key={clause}>
            <text x="584" y={236 + 32 * i} fontWeight="700">{clause}</text><text x="690" y={236 + 32 * i}>{check}</text>
            <text x="690" y={248 + 32 * i} fontSize="9">AT: {where}</text>
          </React.Fragment>
        ))}
        <text x="560" y="382" fontSize="11" fontWeight="700">NOTES</text>
        {S301_NOTES.map((t, i) => <text key={t} x="560" y={404 + 13 * i}>{t}</text>)}
        <text x="46" y="641">RC CODE TOWN, COMMERCIAL AND OFFICE BUILDING</text>
      </g>
      {/* title strip */}
      <path d="M560 210H1020M560 388H1020M20 598H1020M46 627H452" fill="none" stroke={INK} strokeWidth="0.8" />
      <text x="46" y="622" fontSize="14" fontWeight="700" fill={INK}>WALL BASE ELEVATION AT GRID 4, LOOKING NORTH</text>
      <rect x="520" y="612" width="40" height="5" fill={INK} stroke={INK} strokeWidth="0.6" />
      <rect x="560" y="612" width="40" height="5" fill="#fff" stroke={INK} strokeWidth="0.6" />
      <g fontSize="9" textAnchor="middle" fill={INK}>
        <text x="520" y="630">0</text><text x="560" y="630">5</text><text x="600" y="630">10 FT</text>
      </g>
      <rect x="962" y="604" width="58" height="40" fill="none" stroke={INK} strokeWidth="0.9" />
      <text x="991" y="630" fontSize="15" fontWeight="700" textAnchor="middle" fill={INK}>S-301</text>
    </Sheet>
  );
}

// S-302: 28 units to a foot. Grid B at x = 185, grid C at x = 745, grid 4 at y = 200.
// Three of the seven failure cards of "Structural walls and core": [cost, clause, the error in two lines].
const FLAGS = [
  ['LIFE SAFETY', '18.10.3.1', 'WALL SHEAR TAKEN FROM THE ANALYSIS WITH A FIXED', 'OVERSTRENGTH OF 1.5, OR WITH NO AMPLIFICATION.'],
  ['LIFE SAFETY', '18.10.6.2(b)', 'SPECIAL BOUNDARY ELEMENTS CHECKED FOR HEIGHT ONLY;', 'THICKNESS AND DRIFT-CAPACITY CHECKS SKIPPED.'],
  ['FINANCIAL', '11.6', 'MINIMUM WALL STEEL TAKEN FROM A REMEMBERED RATIO,', 'WITHOUT CHECKING BAR SIZE AND fy.'],
];
const S302_NOTES = [
  '1. FLAGS ARE THREE OF THE SEVEN FAILURE CARDS WRITTEN FOR STRUCTURAL WALLS',
  '    AND CORE: SIX ARE LIFE SAFETY, ONE IS FINANCIAL.',
  '2. A FLAG MARKS WHERE THE ERROR LANDS ON THE WALL. IT IS NOT A FINDING ON A',
  '    SUBMITTED DRAWING.',
  '3. EVERY LIFE-SAFETY FINDING GOES TO AN ENGINEER FIRST.',
  '4. COLUMNS 30" × 30". WALL PANEL 16". GEOMETRY FROM FEMA P-751 (2009), CH. 7.',
  '5. REINFORCEMENT NOT SHOWN. FOR ILLUSTRATION. NOT FOR CONSTRUCTION.',
];
const flagColor = (cost) => (cost === 'LIFE SAFETY' ? RED : AMBER);

// A revision cloud around a rectangle: scallops that bulge outward on every side.
function cloud(x, y, w, h) {
  const nx = Math.round(w / 18), ny = Math.round(h / 18);
  const dx = +(w / nx).toFixed(2), dy = +(h / ny).toFixed(2);
  const rx = +(dx * 0.62).toFixed(2), ry = +(dy * 0.62).toFixed(2);
  return `M${x} ${y}${`a${rx} ${rx} 0 0 1 ${dx} 0`.repeat(nx)}${`a${ry} ${ry} 0 0 1 0 ${dy}`.repeat(ny)}${`a${rx} ${rx} 0 0 1 ${-dx} 0`.repeat(nx)}${`a${ry} ${ry} 0 0 1 0 ${-dy}`.repeat(ny)}z`;
}

function Flag({ x, y, n, color }) {
  return (
    <g>
      <path d={`M${x} ${y - 12}l11.5 20h-23z`} fill="#fff" stroke={color} strokeWidth="1.4" />
      <text x={x} y={y + 5} fontSize="10" fontWeight="700" textAnchor="middle" fill={color}>{n}</text>
    </g>
  );
}

export function SheetS302() {
  return (
    <Sheet
      viewBox="0 0 1040 560"
      label="Sheet S-302, plan section of the shear wall on grid 4: a 16 inch panel, 17 feet 6 inches clear between the 30 inch columns at B and C, with the frame beams above shown dashed. Three review flags mark where a general model is likely to go wrong: wall shear and minimum wall steel on the panel, and the boundary elements at both wall ends."
    >
      <defs><Hatch id="s302-hatch" /></defs>
      <path d="M185 84V318M745 84V318M48 200H864" fill="none" stroke={GRID} strokeWidth="0.6" strokeDasharray={CHAIN} />
      {/* frame beams over, 24 in. wide, on grids 4, B and C */}
      <path d="M150 172H70M150 228H70M780 172H860M780 228H860M157 165V100M213 165V100M157 235V300M213 235V300M717 165V100M773 165V100M717 235V300M773 235V300" fill="none" stroke={INK} strokeWidth="0.9" strokeDasharray="7 3.5" />
      {/* the cut: two 30 in. columns and the 16 in. panel between them */}
      <path d="M150 165h70v16.33h490v-16.33h70v70h-70v-16.33h-490v16.33h-70z" fill="url(#s302-hatch)" stroke={INK} strokeWidth="1.6" />
      {/* grid bubbles */}
      <g fill="#fff" stroke={INK} strokeWidth="0.9"><circle cx="185" cy="72" r="12" /><circle cx="745" cy="72" r="12" /><circle cx="36" cy="200" r="12" /></g>
      <g fontSize="12" fontWeight="600" textAnchor="middle" fill={INK}><text x="185" y="76">B</text><text x="745" y="76">C</text><text x="36" y="204">4</text></g>
      {/* dimension strings */}
      <path d="M220 330H710M150 352H780M220 264V336M710 264V336M150 264V358M780 264V358M878 181.33V218.67M866 181.33H884M866 218.67H884" fill="none" stroke={INK} strokeWidth="0.6" />
      <path d="M216 334l8 -8M706 334l8 -8M146 356l8 -8M776 356l8 -8M875 184.33l6 -6M875 221.67l6 -6" fill="none" stroke={INK} strokeWidth="1.3" />
      <g fontSize="10" fill={INK}>
        <text x="465" y="326" textAnchor="middle">17'-6" CLEAR</text><text x="465" y="348" textAnchor="middle">22'-6" OVERALL</text>
        <text x="889" y="204">16"</text>
        <text x="786" y="108" fontSize="9.5">FRAME BEAMS OVER,</text><text x="786" y="120" fontSize="9.5">SHOWN DASHED</text>
      </g>
      {/* review clouds and their flags */}
      <path d={cloud(380, 158, 180, 84) + cloud(132, 146, 132, 108) + cloud(666, 146, 132, 108)} fill="none" stroke={RED} strokeWidth="1.5" />
      <path d="M430 137V149M300 137L268 151M630 137L662 151" fill="none" stroke={RED} strokeWidth="0.9" />
      <path d="M510 137V149" fill="none" stroke={AMBER} strokeWidth="0.9" />
      <Flag x={430} y={128} n="1" color={RED} /><Flag x={510} y={128} n="3" color={AMBER} />
      <Flag x={300} y={128} n="2" color={RED} /><Flag x={630} y={128} n="2" color={RED} />
      {/* flag schedule and notes */}
      <path d="M46 394H540M580 394H1020M20 506H1020M46 535H452" fill="none" stroke={INK} strokeWidth="0.8" />
      <g fontSize="9.5" fill={INK}>
        <text x="46" y="388" fontSize="11" fontWeight="700">REVIEW FLAGS</text><text x="138" y="388">LIKELY ERRORS OF A GENERAL MODEL. CLAUSES: ACI 318-19.</text>
        {FLAGS.map(([cost, clause, a, b], i) => (
          <React.Fragment key={clause}>
            <text x="80" y={418 + 30 * i} fontWeight="700" fill={flagColor(cost)}>{cost}</text>
            <text x="166" y={418 + 30 * i} fontWeight="700">{clause}</text>
            <text x="252" y={418 + 30 * i}>{a}</text><text x="252" y={429 + 30 * i}>{b}</text>
          </React.Fragment>
        ))}
        <text x="580" y="388" fontSize="11" fontWeight="700">NOTES</text>
        {S302_NOTES.map((t, i) => <text key={t} x="580" y={410 + 13 * i} style={{ whiteSpace: 'pre' }}>{t}</text>)}
        <text x="46" y="549">RC CODE TOWN, COMMERCIAL AND OFFICE BUILDING</text>
      </g>
      {FLAGS.map(([cost], i) => <Flag key={i} x={60} y={416 + 30 * i} n={i + 1} color={flagColor(cost)} />)}
      {/* title strip */}
      <circle cx="30" cy="526" r="9" fill="#fff" stroke={INK} strokeWidth="1" />
      <text x="30" y="529.5" fontSize="10" fontWeight="700" textAnchor="middle" fill={INK}>1</text>
      <text x="46" y="530" fontSize="14" fontWeight="700" fill={INK}>WALL PLAN SECTION AT GRID 4, WITH REVIEW FLAGS</text>
      <rect x="520" y="520" width="28" height="5" fill={INK} stroke={INK} strokeWidth="0.6" />
      <rect x="548" y="520" width="28" height="5" fill="#fff" stroke={INK} strokeWidth="0.6" />
      <rect x="576" y="520" width="56" height="5" fill={INK} stroke={INK} strokeWidth="0.6" />
      <g fontSize="9" textAnchor="middle" fill={INK}>
        <text x="520" y="538">0</text><text x="548" y="538">1</text><text x="576" y="538">2</text><text x="632" y="538">4 FT</text>
      </g>
      <circle cx="700" cy="528" r="12" fill="none" stroke={INK} strokeWidth="0.9" />
      <path d="M700 538V522" fill="none" stroke={INK} strokeWidth="1.2" />
      <path d="M700 517l-4.5 9h9z" fill={INK} />
      <text x="721" y="532" fontSize="11" fontWeight="700" textAnchor="middle" fill={INK}>N</text>
      <rect x="962" y="512" width="58" height="40" fill="none" stroke={INK} strokeWidth="0.9" />
      <text x="991" y="538" fontSize="15" fontWeight="700" textAnchor="middle" fill={INK}>S-302</text>
    </Sheet>
  );
}
