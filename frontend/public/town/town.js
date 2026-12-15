/* Follows the site's theme setting (theme/ThemeProvider.jsx, same origin). While the home page's intro is open the town
   shows its dark sheet, whatever the setting (see setIntro). */
let introTheme=false, applySiteTheme=()=>{};
(function(){
  const apply=()=>{let v='system';try{v=localStorage.getItem('tnega_theme')||'system'}catch(e){}
    if(introTheme) v='dark';
    if(v==='dark'||v==='light') document.documentElement.setAttribute('data-theme',v); else document.documentElement.removeAttribute('data-theme');};
  applySiteTheme=apply; apply(); addEventListener('storage',e=>{if(e.key==='tnega_theme') apply()});
})();

/* ---------------- Content ---------------- */
/* Review scenarios where a general AI model is likely to go wrong. General examples, from the public codes. */
const SCENARIOS = {
  s1:{title:"Beam rebar estimate review",topic:"Tension lap splice class and development modification factors applied in a beam reinforcement takeoff."},
  s2:{title:"Hooked bars at an exterior joint, a contractor's RFI",topic:"Hooked-bar development length into an exterior column, governing code edition and its modification factors."},
  s3:{title:"Deleting stud rails at an edge column, a contractor's RFI",topic:"Two-way shear at an edge column of a transfer slab: size effect, three-sided critical section, moment transfer and openings."},
  s4:{title:"Grade 80 substitution in a slab takeoff",topic:"Value-engineering proposal to substitute higher-grade bars in a one-way slab, checked against ACI 318-19."},
  s5:{title:"Column confinement under high axial load, a contractor's RFI",topic:"Hoop and crosstie layout in special moment frame columns where the factored axial load including earthquake effects is high."},
  s6:{title:"Seismic analysis review before permit",topic:"Redundancy factor, the drift limit it reduces, and scaling of modal response results in a moment-frame building."},
  s7:{title:"Special structural wall review before permit",topic:"Shear amplification, boundary-element thickness and drift capacity, and lap splices at the critical section of a special wall."},
  s8:{title:"Diaphragm collector review before permit",topic:"Collector forces with overstrength, lap lengths in seismic-force-resisting systems, and detailing of collector splice zones."},
  s9:{title:"Special moment frame beam review before permit",topic:"Probable moment strength with the bar grade actually used, design shear with the concrete contribution set to zero in the hinge zones, hoop spacing for Grade 80 bars, and unequal gravity shear along the span."},
  s10:{title:"Reducing mat reinforcement, a value-engineering proposal",topic:"One-way shear of a thick mat without stirrups: which row of Table 22.5.5.1 applies, the size-effect waiver for foundations, and which bars count in the longitudinal ratio."},
  s11:{title:"Column dowels at the mat, a contractor's RFI",topic:"Whether compression lap splices are allowed at the column base when wind load cases, including the combined-direction cases, put corner bars in tension."},
  s12:{title:"Moment frame joint check in a peer review",topic:"Joint shear in intermediate moment frames: demand from the beams' nominal strength and the seismic joint table, where the columns step down in size but the beams stay the same."},
  s13:{title:"Low-strength concrete in gravity columns",topic:"Acceptance of a low strength test: the individual-test limit, length-to-diameter correction of cores, and an analytical strength evaluation with the right strength reduction factors."},
  s14:{title:"Wall pier review before permit",topic:"A short wall segment between openings that the code treats as a wall pier, and the special moment frame column rules it then has to meet."},
  s15:{title:"Compatibility torsion in a spandrel beam",topic:"Reducing the torsion in a spandrel to the cracking torque, and carrying the released moment into the framing beam; torsion steel limits in special moment frame beams."},
  s16:{title:"Gravity columns and deformation compatibility",topic:"Gravity columns checked at the design displacement with the deflection amplification and importance factors, from a model with released gravity framing."},
  s17:{title:"Strapped footing at the property line",topic:"Reaction of an eccentric footing tied by a strap beam, vertical seismic load in allowable-stress bearing, and column hoops carried into the footing."},
  s18:{title:"Mechanical splices and bar substitution in special moment frame beams, a contractor's RFI",topic:"Joint depth for Grade 80 beam bars passing through a column, where Type 2 couplers may sit when the bars are Grade 80, and position couplers for prefabricated cages."},
  s19:{title:"Tied-back shoring before the engineer of record signs, a deferred submittal",topic:"Apparent earth pressure for a tied-back wall, passive resistance over three hole diameters, and whether the soldier piles can carry the downward pull of a steep tieback."},
  s20:{title:"Precast screen panel connections, a submittal review",topic:"Seismic design of the connections of precast exterior wall panels on an open garage, checked against the supplier's calculations before the engineer of record signs."},
  s21:{title:"Skybridge sliding bearing, a deferred submittal",topic:"Movement capacity of the sliding bearing that carries a pedestrian bridge from the garage to the neighbouring office building."},
  s22:{title:"Concrete mixture submittals",topic:"Three ready-mix designs for decks, footings and walls, checked against the exposure classes on the drawings and the state amendments."},
  s23:{title:"Deck-to-core-wall joint, a contractor's RFI",topic:"Dowels at the joint between a garage deck and a core wall, and the contractor's proposed alternative."},
  s24:{title:"Egress stair sliding seat, a delegated design",topic:"The sliding seat of a precast egress stair flight, checked against the supplier's calculation and the building's seismic analysis."},
  s25:{title:"Special shear walls under the Utah amendments, a permit resubmittal",topic:"Independent check and redesign of six special shear walls of a mixed-use tower in Salt Lake City, where the state amendments replace parts of the national provisions."},
};

/* Where an AI reviewer goes wrong, what it costs, and what an execution supervisor must open before accepting the result.
   sev: life = can lead to collapse or injury; money = rework, repair, claims or lost savings. */
const PROTOCOL = [
  "Read the code of record from the contract documents (general notes, specifications). Never fall back on the edition remembered from training.",
  "For every check marked below, open the governing clause text before accepting a number. Remembered formulas are often from an older edition.",
  "If the clause, report or project input is not available, stop and ask the user for it by exact name. Do not substitute a typical value.",
  "Site-specific inputs are never assumed: soil bearing, groundwater, exposure class, wind speed, seismic design category, partitions, stored material.",
  "Every finding is reported as error, consequence and fix. Life-safety findings get an independent second check before release."
];
const TRAPS = {
  footing:[
    {sev:"life",ref:"Strap footing",err:"The reaction on an eccentric property-line footing is taken as the column load only, without the extra load the strap beam adds.",cons:"The exterior footing is undersized in bearing and the strap is underdesigned; the column base rotates and settles.",look:"Statics of the footing and strap with the real eccentricity; ASCE 7 12.4.2.2 vertical seismic effect in allowable-stress bearing; ACI 318-19 18.13.2.4 column hoops into the footing.",ask:"The foundation plan with the property line, the strap section and the footing loads."},
    {sev:"life",ref:"22.6.5.2",err:"Two-way shear in a thick footing is checked without the size-effect factor λs, which ACI 318-19 added.",cons:"Concrete shear strength is overestimated in deep members. Punching at the column is sudden and gives no warning.",look:"ACI 318-19 Table 22.6.5.2 and 13.2.7; footing depth d and whether shear reinforcement is provided.",ask:"The ACI 318-19 Chapter 22 text, if the reviewer cannot open it."},
    {sev:"both",ref:"Geotech",err:"An allowable bearing pressure is assumed (for example a 'typical' 3,000 psf) because no soil value is given.",cons:"Footings sized too small settle or fail in bearing; sized too large waste concrete and steel.",look:"The project geotechnical report: allowable bearing, settlement limits, groundwater, frost depth.",ask:"The geotechnical report or the bearing value stated on the foundation plan."},
    {sev:"life",ref:"Table 22.5.5.1",err:"One-way shear of a mat without stirrups checked with the simple 2λ√f'c expression although Av is below the minimum, or with ρw counted from the top and bottom bars together.",cons:"Shear strength of the mat is overestimated exactly where bars were reduced; a brittle diagonal crack forms under the heaviest columns.",look:"ACI 318-19 Table 22.5.5.1, 22.5.5.1.3 and 13.2.6.2 (λs in foundations); only the flexural tension bars count in ρw.",ask:"The mat reinforcement at both faces and the strip shears from the analysis."},
    {sev:"life",ref:"10.7.5.2",err:"Compression lap splices accepted at the column base because each single wind direction keeps the column in compression. The combined-direction wind cases are not checked.",cons:"Corner bars go into tension under combined wind; a compression lap pulls apart at the base of the column.",look:"ASCE 7-16 Fig. 27.3-8 (Cases 1 to 4), combinations with 0.9D, ACI 318-19 10.7.5.2 and 25.5.",ask:"Unfactored column base reactions by load case, for both wind directions."},
    {sev:"life",ref:"16.3.4.1",err:"Column-to-footing dowels below 0.005Ag, or column bars hooked into the footing for compression.",cons:"The column load is not transferred into the footing; hooks do not develop bars in compression.",look:"ACI 318-19 16.3.4.1, 25.4.9 (compression development), 25.4.1.2.",ask:"Column schedule and footing details."}],
  column:[
    {sev:"life",ref:"18.14",err:"Gravity columns checked at the elastic drift from the analysis, or with the deflection amplification but forces from a model that keeps the gravity beams rigidly framed.",cons:"Gravity columns lose their vertical capacity at the design drift; collapse can follow even when the moment frames survive.",look:"ASCE 7 12.8.6 (Cd, Ie) and ACI 318-19 18.14.3.",ask:"The drift output and how the gravity framing is modeled."},
    {sev:"life",ref:"6.2.5",err:"Slenderness is ignored, or the non-sway limit is applied to a frame that sways.",cons:"Second-order moments are missed and the column is under-designed against instability.",look:"ACI 318-19 6.2.5, 6.6.4 and 6.6.4.4; the lateral system and story stability index Q.",ask:"The lateral analysis results (story drifts, Q) for the floor in question."},
    {sev:"life",ref:"10.7.5",err:"Column splices sized as compression laps where load combinations put the bars in tension.",cons:"Splices pull apart under lateral load or uplift.",look:"ACI 318-19 10.7.5.2; the bar stress range from all load combinations.",ask:"The factored load combinations and the interaction results for the column."},
    {sev:"life",ref:"18.7.5.2(f)",err:"In a special moment frame column with high axial load (Pu with earthquake effects above 0.3Ag f'c), crossties are placed on every other bar only, and the kf and kn factors of Table 18.7.5.4 are left out.",cons:"The core is not confined where the axial load is highest; the column fails in a brittle way in its hinge zone.",look:"ACI 318-19 18.7.5.2(f), Table 18.7.5.4 and the factored axial loads including the vertical earthquake effect, level by level.",ask:"The column axial loads from the seismic load combinations."},
    {sev:"life",ref:"25.7.2",err:"Tie spacing taken from a typical detail without checking 16db, 48 tie diameters and least dimension.",cons:"Bars buckle and the core loses confinement before the design load is reached.",look:"ACI 318-19 25.7.2.1 and, in seismic regions, 18.7.5.",ask:"The seismic design category, which decides whether Chapter 18 applies."}],
  beam:[
    {sev:"life",ref:"18.2.7.2",err:"Type 2 mechanical splices accepted at any location in a special moment frame beam with Grade 80 bars. ACI 318-19 allows any location only for Type 2 splices on Grade 60 bars.",cons:"Couplers sit in the plastic hinge region where bar stresses can exceed what the splice can carry; splices fail in an earthquake.",look:"ACI 318-19 18.2.7.2 and R18.2.7; the bar grade on the general notes.",ask:"The coupler locations from the column faces and the bar grade."},
    {sev:"life",ref:"22.7.3.3",err:"Spandrel torsion reduced to the cracking torque, but the framing beam is still designed for the original end moment.",cons:"The beam that picks up the released moment is underdesigned at midspan and cracks or fails in flexure.",look:"ACI 318-19 22.7.3.2 and 22.7.3.3 (redistribution to the adjoining members).",ask:"The framing beam design moments after the torsion reduction."},
    {sev:"life",ref:"25.5.2.1",err:"Class A lap used where Class B is required (As provided less than twice As required, or more than half the bars spliced).",cons:"Lap splices fail in a brittle manner at the most stressed section.",look:"ACI 318-19 Table 25.5.2.1; As provided and required at the splice location; the percentage spliced.",ask:"The flexural design output at the splice location."},
    {sev:"life",ref:"25.4.2.5",err:"Development length computed without ψt for top bars, ψe for epoxy coating or ψg for Grade 80 bars.",cons:"Bars are anchored short and can pull out before yielding.",look:"ACI 318-19 Table 25.4.2.5; bar grade, coating and casting position from the general notes.",ask:"The reinforcement specification (grade, coating) if the notes do not state it."},
    {sev:"life",ref:"18.6.5.2",err:"Design shear of a special moment frame beam taken from the analysis, or Vc kept although the earthquake shear is at least half of the maximum shear in the hinge zone.",cons:"Too few hoops at the beam ends; the beam fails in shear before it yields in flexure.",look:"ACI 318-19 18.6.5.1 and 18.6.5.2; Mpr at both ends with 1.25 fy of the bar grade actually used; the gravity shear at each end, which differs when the loads are not symmetric.",ask:"Bar grade, beam reinforcement at both column faces and the gravity loads on the span."},
    {sev:"life",ref:"18.6.4.4",err:"Hinge-zone hoop spacing limited to 6db, the Grade 60 value, for Grade 80 longitudinal bars that need 5db.",cons:"Grade 80 bars buckle at lower strain; the hinge loses strength earlier under cyclic loading.",look:"ACI 318-19 18.6.4.4(b) and (c); the bar grade in the general notes.",ask:"The reinforcement grade of the beam bars."},
    {sev:"life",ref:"22.5.5.1",err:"One-way shear checked with the old 2√f'c expression, without λs and ρw, for a beam with less than minimum stirrups.",cons:"Shear strength is overestimated for deep, lightly reinforced beams.",look:"ACI 318-19 Table 22.5.5.1 and 9.6.3.1.",ask:"The beam size, ρw and stirrup layout."}],
  oneway:[
    {sev:"money",ref:"7.6.1.1",err:"Grade 80 minimum steel taken as 0.0014Ag. That is the ACI 318-14 rule; ACI 318-19 requires 0.0018Ag for any fy.",cons:"The slab is under-reinforced against shrinkage and temperature: wide cracks, corrosion, leaks and repair costs. The 'saving' in the bid disappears.",look:"ACI 318-19 7.6.1.1, 24.4.3.2 and Commentary R24.4.3.2; the edition named in the general notes.",ask:"The general notes sheet (edition of record) and the code text, if either is missing."},
    {sev:"money",ref:"24.3.2",err:"Bar spacing scaled by 80/60 without rechecking crack control at the higher service stress.",cons:"Crack widths exceed what the code intends; durability claims and remedial work follow.",look:"ACI 318-19 24.3.2 and 24.3.2.1 (fs = 2/3 fy or calculated); clear cover from the notes.",ask:"Service loads and clear cover, if not on the drawings."},
    {sev:"life",ref:"25.4.2.5",err:"Grade 60 lap lengths kept for Grade 80 bars; ψg = 1.15 is new in ACI 318-19.",cons:"Laps are about a third too short and can fail before the bars yield.",look:"ACI 318-19 Table 25.4.2.5 and 25.5.2.1; the lap schedule on the general notes.",ask:"The lap schedule basis (grade, cover, spacing) if the schedule is not stated."},
    {sev:"money",ref:"7.3.1.1.1",err:"The minimum-thickness exemption is kept after a grade change; the table value is multiplied by (0.4 + fy/100,000).",cons:"Excess deflection cracks partitions and finishes; floors may need remedial stiffening.",look:"ACI 318-19 7.3.1.1.1, 7.3.2 and 24.2; deflection limits in the general notes.",ask:"Whether the floor supports partitions likely to be damaged (sets L/480 or L/240)."}],
  flat:[
    {sev:"life",ref:"22.6.5.2",err:"Punching shear checked without the size-effect factor λs in a thick transfer slab.",cons:"Punching capacity is overestimated. A punching failure can spread to neighbouring columns and cause progressive collapse.",look:"ACI 318-19 Table 22.6.5.2 and 22.6.5.1.",ask:"Slab depth d and whether shear reinforcement is provided."},
    {sev:"life",ref:"8.4.4.2",err:"Edge or corner column checked with a four-sided critical section, or without the moment transferred by eccentric shear (γv).",cons:"The governing shear stress at the slab edge is underestimated.",look:"ACI 318-19 22.6.4, 8.4.4.2 and 8.4.4.2.3; the unbalanced moment from the analysis.",ask:"Unbalanced moments at the column from the analysis model."},
    {sev:"life",ref:"22.6.4.3",err:"Openings within 4h of the column are not deducted from the critical perimeter b0.",cons:"Shear capacity is overestimated right where MEP penetrations cluster.",look:"ACI 318-19 22.6.4.3; the MEP penetration drawings.",ask:"Coordinated MEP or sleeve drawings for the slab."},
    {sev:"life",ref:"8.7.4.2",err:"Integrity bottom bars through the column are left out or not continuous.",cons:"After a local punching failure the slab cannot hang from the column; progressive collapse.",look:"ACI 318-19 8.7.4.2.",ask:"The bottom reinforcement plan at columns."}],
  joint:[
    {sev:"life",ref:"18.8.2.3",err:"Larger Grade 80 beam bars accepted through a special moment frame joint with the 20db rule, which applies to Grade 60 bars. Grade 80 bars need a joint depth of 26db.",cons:"Bars slip through the joint under cyclic loading; the frame loses stiffness and strength.",look:"ACI 318-19 18.8.2.3(a) and (b) and the column dimension parallel to the bars.",ask:"The bar size and grade and the column dimensions at each joint."},
    {sev:"life",ref:"25.4.3",err:"Hooked-bar development computed with the ACI 318-14 expression. ACI 318-19 uses a new equation with ψp, ψc, ψr and db^1.5.",cons:"Large-diameter hooked bars are anchored short and can pull out of an exterior joint.",look:"ACI 318-19 25.4.3.1 and Table 25.4.3.2; the edition of record.",ask:"The general notes (edition) and the column and beam dimensions at the joint."},
    {sev:"life",ref:"18.4.4.7",err:"An intermediate moment frame joint checked with forces from the analysis and the Chapter 15 table, as for a non-seismic joint. The joint with the largest analysis moments is taken as governing.",cons:"Joint demand set by beam strength is missed. Where the columns get smaller and the beams stay the same, the joint fails in shear before the beams yield.",look:"ACI 318-19 18.4.4.7.2 (Vu from beam Mn, 18.3.4), 18.4.4.7.4 and Table 18.8.4.3; check the joint with the smallest column in each beam band.",ask:"The frame beam schedule and the column schedule for every level band."},
    {sev:"life",ref:"18.8",err:"A special moment frame joint is detailed with Chapter 15 rules only.",cons:"Joint shear and anchorage fail under cyclic seismic loading.",look:"ACI 318-19 18.8.2 to 18.8.5; the seismic design category and frame type.",ask:"Seismic design category and the lateral system designation."}],
  wall:[
    {sev:"life",ref:"18.10.3.1",err:"Wall shear taken from the analysis with a fixed overstrength of 1.5, or with no amplification. ACI 318-19 uses Ve = Ωv ωv Vu, with Ωv the greater of Mpr/Mu and 1.5, capped at 3Vu.",cons:"Design shear is underestimated; the wall can fail in shear before it yields in flexure.",look:"ACI 318-19 18.10.3.1, Table 18.10.3.1.2 and 18.10.3.1.3; the probable moment strength Mpr at the critical section.",ask:"The section analysis giving Mpr at the critical section, and the wall height and story count."},
    {sev:"life",ref:"18.10.6.2(b)",err:"Special boundary elements checked for their height only. The wall thickness and drift-capacity checks, (ii) or (iii), are skipped.",cons:"A thin wall boundary buckles or crushes at the base under the design displacement, as seen in recent earthquakes.",look:"ACI 318-19 18.10.6.2(a) and (b), with the largest neutral axis depth c and the total design displacement δu.",ask:"Design displacement δu at the top of the wall and the neutral axis depth c."},
    {sev:"life",ref:"18.10.2.3(c)",err:"Boundary bars lapped on the foundation dowels right at the wall base. The lap length is checked, but the location is not.",cons:"Lap splices fail at the plastic hinge; the wall loses its flexural strength at the base.",look:"ACI 318-19 18.10.2.3(c) (no laps within boundary regions over hsx above and ℓd below the critical section) and 18.2.7.2 (Type 2 mechanical splices).",ask:"The wall elevation and boundary details at the base."},
    {sev:"life",ref:"ASCE 7 12.10.2.1",err:"Collector force taken as the overstrength factor times the story force only, or capped by an upper limit that ASCE 7-10 allowed and ASCE 7-16 removed. The force is the largest of three cases, one of them Ω0 times the diaphragm design force.",cons:"Collector bars are undersized; the floor separates from the walls before the walls reach their strength.",look:"ASCE 7-16 12.10.2.1 and Eq. 12.10-1; the diaphragm force at each level and the collector length.",ask:"Diaphragm forces per level, the collector layout and the share of force each collector carries."},
    {sev:"life",ref:"25.4.10.2(e)",err:"Collector lap lengths reduced by the ratio of required to provided steel.",cons:"Laps are too short to develop the bars; the splice fails before the collector yields.",look:"ACI 318-19 25.4.10.2 (no reduction in seismic-force-resisting systems of SDC C to F) and 25.5.2.",ask:"The lap schedule and the bar stress assumed at the splice."},
    {sev:"life",ref:"18.12.7.7",err:"Collector bars spliced with contact laps, thin cover and no ties, although the collector is designed with Ω0.",cons:"Bars buckle or the splice splits out under cyclic load; the load path to the wall is lost.",look:"ACI 318-19 18.12.7.6 and 18.12.7.7: bar spacing 3db, cover 2.5db and at least 2 in., or the minimum transverse reinforcement.",ask:"Collector sections through the lap zone, with cover, bar spacing and ties shown."},
    {sev:"money",ref:"11.6",err:"Minimum wall steel taken from a remembered ratio without checking bar size and fy.",cons:"Shrinkage cracking in exposed walls; repair and waterproofing costs.",look:"ACI 318-19 Table 11.6.1.",ask:"Wall bar sizes and grade."}],
  construction:[
    {sev:"both",ref:"26.12.3",err:"Concrete accepted on one test criterion only. Both the running average of three tests and the individual-test limit must be met.",cons:"Under-strength concrete stays in place, or sound concrete is rejected and cored at the owner's cost.",look:"ACI 318-19 26.12.3.1 and 26.12.6; the test reports.",ask:"The full strength-test report series, not a summary."},
    {sev:"life",ref:"ACI 347.2R",err:"Shores removed or reshores sized from a rule of thumb, without the load share of the floors below.",cons:"Young slabs are overloaded during construction; cracking or collapse of the work.",look:"ACI 347.2R load-distribution method; concrete strength at stripping; construction schedule.",ask:"The construction cycle, shoring layout and early-age strength data."},
    {sev:"money",ref:"ACI 306R",err:"Cold-weather protection skipped because the average forecast is above freezing.",cons:"Concrete freezes before reaching 500 psi; removal and replacement.",look:"ACI 306R and the project specification for protection periods.",ask:"Placement dates, forecasts and the specification section for cold weather."},
    {sev:"life",ref:"ACI 117",err:"Rebar inspection accepts top bars low by more than the depth tolerance, because cover looks fine.",cons:"Effective depth drops; cantilevers and negative-moment regions lose strength.",look:"ACI 117-10 2.2 (placement tolerances) and the slab section on the drawings.",ask:"Measured bar positions from the pre-pour inspection."},
    {sev:"life",ref:"26.6.3",err:"Partially embedded bars field-bent or straightened without engineer approval.",cons:"Bars crack at the bend and lose strength.",look:"ACI 318-19 26.6.3.1 and ACI 301 Section 3.",ask:"The RFI or approval for field bending, and bar grade."},
    {sev:"both",ref:"26.5.6",err:"Construction joints placed where convenient for the pour, not where the drawings or the engineer allow.",cons:"Weak planes at high shear; leaks and repair.",look:"ACI 318-19 26.5.6 and the pour-break drawing.",ask:"The approved pour sequence and joint locations."}],
  seismic:[
    {sev:"life",ref:"ASCE 7 11.4.3",err:"Site class assumed (often D) without a geotechnical report, or a default value used where ASCE 7-16 requires more.",cons:"Design spectral accelerations, and so all seismic forces, can be badly underestimated.",look:"ASCE 7-16 11.4.2 and 11.4.3; the geotechnical report; the seismic parameters on the general notes.",ask:"The geotechnical report with site class, or the stated SDS and SD1."},
    {sev:"life",ref:"ACI 6.6.3.1.1",err:"The analysis model uses gross section stiffness for all members.",cons:"Periods are too short and drifts too small; P-delta and pounding risks are hidden.",look:"ACI 318-19 Table 6.6.3.1.1 (0.70Ig columns, 0.35Ig beams and cracked walls); the model's property modifiers.",ask:"The analysis model or its property-modifier table."},
    {sev:"life",ref:"ASCE 7 12.9.1.4",err:"Modal response spectrum results scaled to 85 % of the ELF base shear, as in older editions. ASCE 7-16 requires 100 %.",cons:"Member forces are about 15 % low across the lateral system.",look:"ASCE 7-16 12.9.1.4.1; the base shear table of the analysis.",ask:"The edition of ASCE 7 adopted by the jurisdiction and the analysis base shear output."},
    {sev:"life",ref:"ASCE 7 12.3.4.2",err:"Redundancy factor ρ taken as 1.0 for a moment frame with a single bay in one direction, and the moment-frame drift limit not divided by ρ.",cons:"Seismic member forces miss the 1.3 factor, and drift checks pass that should fail.",look:"ASCE 7-16 12.3.4.2 and 12.12.1.1; the frame layout in each direction.",ask:"The framing plans and the ρ value used in each direction."},
    {sev:"life",ref:"ASCE 7 12.8.6",err:"Story drift read straight from the elastic analysis, without Cd/Ie.",cons:"Real drift is several times larger; damage to cladding and stairs, instability.",look:"ASCE 7-16 12.8.6 and Table 12.12-1.",ask:"Risk category and the R, Cd and Ω0 values used."}],
  rmat:[
    {sev:"both",ref:"ACI 336.2R",err:"The mat is analysed as rigid, or with an assumed subgrade modulus.",cons:"Moments and soil pressures are distributed wrongly; cracking under the core or local bearing failure.",look:"ACI 336.2R and the geotechnical report.",ask:"The geotechnical report with modulus of subgrade reaction or settlement data."},
    {sev:"life",ref:"22.6.5.2",err:"Punching at heavy columns and wall ends in the mat checked without λs.",cons:"Two-way shear capacity overestimated in a deep member.",look:"ACI 318-19 Table 22.6.5.2.",ask:"Mat depth and column reactions."},
    {sev:"money",ref:"ACI 301 Sec. 8",err:"A thick mat poured with a standard mix and no thermal control plan.",cons:"Early thermal cracking through the mat; durability and water-tightness problems.",look:"ACI 301-20 Section 8 (mass concrete) and ACI 207.1R.",ask:"The mix design, pour thickness and the contractor's thermal control plan."}],
  rslab:[
    {sev:"money",ref:"Table 8.3.1.1",err:"Flat plate thickness taken as ln/33 for an exterior panel without edge beams, where ln/30 applies.",cons:"Excess deflection; cracked partitions and doors that stick.",look:"ACI 318-19 Table 8.3.1.1 and 8.3.2.",ask:"Clear spans, edge conditions and partition type."},
    {sev:"money",ref:"24.2.3",err:"Long-term deflection estimated without the effect of early construction loading on a young slab.",cons:"Sag far beyond the calculation; tile and partition damage, remedial work.",look:"ACI 318-19 24.2.3 and 24.2.4; the shoring and reshoring schedule.",ask:"The construction cycle and stripping schedule."},
    {sev:"life",ref:"8.10.2",err:"Direct design method used outside its limits (unequal spans, offset columns, high live load ratio).",cons:"Moment distribution is wrong; parts of the slab are under-reinforced.",look:"ACI 318-19 8.10.2.1 to 8.10.2.7.",ask:"The column grid and the loads used."}],
  rshear:[
    {sev:"life",ref:"18.10.1",err:"A short wall segment between openings designed as a wall when it should be detailed as a wall pier or column.",cons:"Shear failure of the pier under earthquake loading.",look:"ACI 318-19 18.10.8 and the lw/bw and hw/lw ratios.",ask:"Wall elevations with openings."},
    {sev:"life",ref:"18.10.7",err:"Coupling beams with short spans detailed with ordinary bars instead of diagonal reinforcement.",cons:"Brittle shear failure of the coupling beams; the coupled wall loses most of its stiffness.",look:"ACI 318-19 18.10.7.2 to 18.10.7.4; ln/h and the shear stress.",ask:"Coupling beam sizes and shear demands."},
    {sev:"life",ref:"18.12",err:"Diaphragm collectors to the core not designed, or designed without the overstrength factor Ω0.",cons:"Floor slabs tear away from the walls in an earthquake.",look:"ACI 318-19 18.12.7 and ASCE 7-16 12.10.2.1.",ask:"Diaphragm force output and collector layout."}],
  rcant:[
    {sev:"life",ref:"ASCE 7 Table 4.3-1",err:"Balconies designed for the apartment live load of 40 psf. ASCE 7-16 requires 1.5 times the occupancy load, up to 100 psf.",cons:"Under-designed cantilevers; balcony collapse under a crowd.",look:"ASCE 7-16 Table 4.3-1 (balconies and decks).",ask:"The occupancy and the edition of ASCE 7 adopted."},
    {sev:"life",ref:"25.4",err:"Cantilever top bars stopped short in the back span, or detailed without the top-bar factor ψt.",cons:"Bars pull out and the cantilever fails suddenly at the support.",look:"ACI 318-19 25.4.2 and Table 25.4.2.5; the back-span reinforcement.",ask:"The balcony section and back-span bar layout."},
    {sev:"life",ref:"ACI 117",err:"Top bars of a cantilever allowed to sag during the pour.",cons:"Effective depth lost where it matters most; cracking or collapse of the balcony.",look:"ACI 117-10 placement tolerance; chair and bolster details; pre-pour inspection.",ask:"The pre-pour inspection record for the balconies."},
    {sev:"life",ref:"Stairs",err:"Stairs tied rigidly into floors without considering their effect on the frame.",cons:"Stairs act as diagonal struts in an earthquake and fail, cutting off escape.",look:"ASCE 7-16 13.5.10 (egress stairs) and the stair connection details.",ask:"Stair connection details and the drift at each level."}],
  park:[
    {sev:"money",ref:"Table 19.3.2.1",err:"Exposure classes F3 and C2 not assigned for a deck exposed to deicing salts, so w/cm, air content and cover are too relaxed.",cons:"Freeze-thaw scaling, chloride corrosion and spalling; large repair costs within a few years.",look:"ACI 318-19 Table 19.3.1.1, 19.3.2.1 and 20.5.1.3; project location.",ask:"The site climate and whether deicing chemicals will be used."},
    {sev:"life",ref:"ASCE 7 4.5.3",err:"Perimeter walls or barriers at ramp ends designed for wind only, without the 6,000 lb vehicle barrier load.",cons:"A car breaks through the barrier and falls to the street below.",look:"ASCE 7-16 4.5.3 and IBC 406.4.3; barrier height and the load application zone.",ask:"Barrier details and their connection to the deck."},
    {sev:"life",ref:"ASCE 7 4.10",err:"Decks checked for the 40 psf uniform garage load only, without the concentrated wheel load.",cons:"Local punching or flexural failure of thin deck panels under a heavy vehicle.",look:"ASCE 7-16 Table 4.3-1 and 4.10.1.",ask:"The vehicle class the garage is designed for."},
    {sev:"money",ref:"24.4",err:"Long decks without expansion joints, with restraint from stiff walls or cores ignored.",cons:"Through-cracks, leaks onto cars below, corrosion of reinforcement.",look:"ACI 318-19 24.4 and R5.3.6; ACI 362.1R joint spacing guidance; deck plan and wall locations.",ask:"The full deck plan with joint locations and wall positions."}],
  wall2:[
    {sev:"life",ref:"Geotech",err:"Soil friction angle, unit weight and surcharge assumed instead of taken from the report.",cons:"The wall slides or overturns; failure is often sudden after heavy rain.",look:"The geotechnical report; ASCE 7-16 3.2 for lateral soil load.",ask:"The geotechnical report and the drainage design."},
    {sev:"both",ref:"Drainage",err:"Hydrostatic pressure omitted on the assumption that drains will work.",cons:"Blocked drains double the load on the stem; cracking or collapse.",look:"Drainage details and the design assumption stated in the report.",ask:"Drainage details, or confirmation that the wall is designed for full water pressure."},
    {sev:"both",ref:"At-rest",err:"Basement walls braced by floor slabs designed with active pressure Ka, as if the wall could rotate.",cons:"Walls restrained at the top see at-rest pressure; flexural cracking and leaks, or failure.",look:"Geotechnical report (K0 and Ka values); support conditions from the slab framing.",ask:"The geotechnical report and the sequence in which floors are built against the wall."},
    {sev:"life",ref:"Buoyancy",err:"Basement slab checked for gravity loads only, with the design groundwater level ignored.",cons:"Uplift cracks or lifts the slab; flooding of the basement.",look:"Design groundwater level in the geotechnical report; ASCE 7-16 3.2.2.",ask:"Design groundwater level and any dewatering assumptions."},
    {sev:"life",ref:"Shoring",err:"Excavation next to an existing building approved without checking its footings or underpinning.",cons:"Settlement or collapse of the neighbouring structure.",look:"IBC 2021 3307 protection of adjoining property; shoring design; survey of adjacent foundations.",ask:"Survey of adjacent foundations and the shoring design submittal."}],
  xfer:[
    {sev:"life",ref:"9.9.1.1",err:"A transfer girder with a residential column 5 ft from its support designed as an ordinary beam with sectional shear (Chapter 22).",cons:"Struts and nodes are never checked; the girder can fail in a brittle way under a column that carries eight floors.",look:"ACI 318-19 9.9.1.1(b), 9.9.1.3, 9.9.2.1 and Chapter 23; the distance from each column to the support face compared with 2h.",ask:"The framing plan with the residential column positions over the transfer girders."},
    {sev:"life",ref:"ASCE 7 12.3.3.3",err:"Nobody checks whether a wall or frame of the lateral system stops at the podium, so a discontinued wall ends up on a girder designed with the basic combinations only.",cons:"The girder or the columns under it fail before the wall above reaches its strength; the lateral load path is lost in an earthquake.",look:"ASCE 7-16 Table 12.3-2 Type 4, 12.3.3.3 and 12.4.3; wall elevations from the foundation to the roof.",ask:"Wall elevations marking every wall that stops at the transfer level."},
    {sev:"money",ref:"24.2.4",err:"Transfer girder deflection checked for the immediate load only, without creep and shrinkage under eight floors of sustained load.",cons:"The girder keeps sagging for years; flat plates and partitions over that bay crack on every floor and doors bind.",look:"ACI 318-19 24.2.3, 24.2.4.1 and Table 24.2.2; the shoring sequence under the transfer level.",ask:"The shoring and reshoring sequence and the deflection limit agreed for the transfer girders."}],
  pgdeck:[
    {sev:"life",ref:"GEC 4 5.6",err:"A tied-back shoring submittal is accepted after checking the anchors and the pile bending only; nobody checks whether the embedded soldier piles can carry the downward pull of a steep tieback.",cons:"The piles settle under the vertical anchor component, the anchors lose load and the wall, the street and the utilities behind it move.",look:"FHWA GEC 4 Fig. 24 (apparent pressure for tied-back walls), 5.6 and Table 14 (axial capacity of drilled-in soldier piles); the boring N values below subgrade; the anchor angle.",ask:"The shoring calculations, the geotechnical report with SPT values below subgrade, and the anchor angle and loads."},
    {sev:"money",ref:"Table 19.3.1.1",err:"Below-grade garage decks treated as dry interior concrete (C0) because rain does not reach them.",cons:"Cars bring in deicing salt water; chlorides reach the top bars and the deck spalls under the stalls within a few years.",look:"ACI 318-19 19.3.1.1, Table 19.3.2.1 and 20.5.1.3; ACI 362.1R; the regional use of deicing salts.",ask:"Whether deicing salts are used in the region and the owner's durability requirements."},
    {sev:"life",ref:"At-rest",err:"Basement walls designed as cantilevers with active pressure, or backfilled before the P1 and L1 decks that brace them are cast.",cons:"Walls braced by the decks carry at-rest pressure; backfilled early, the unbraced wall cracks or moves before the decks are in place.",look:"The geotechnical report (K0 and Ka); ASCE 7-16 3.2; the construction sequence on the drawings.",ask:"The geotechnical report and the backfill and deck casting sequence."},
    {sev:"money",ref:"ADA 502.5",err:"Clear height checked at the slab soffit only, not under the edges of the ramp openings, sprinkler mains and ducts.",cons:"The van-accessible route loses its 98 in. clearance; ducts are rerouted or the route moved after construction.",look:"2010 ADA Standards 502.5 and IBC 2021 406.2.2; the coordinated MEP drawings along the vehicular route.",ask:"The coordinated MEP and sprinkler drawings for the garage levels."}],
  retail:[
    {sev:"life",ref:"ASCE 7 Table 12.3-2",err:"The 20 ft retail story with an open storefront is not checked for soft-story or weak-story irregularity because the core walls are continuous.",cons:"Drift concentrates at Level 1, and the prohibitions of 12.3.3.1 (Type 5b in SDC D; Types 1b, 5a, 5b in SDC E-F) and the 2-story / 30 ft limit of 12.3.3.2 are missed.",look:"ASCE 7-16 Table 12.3-2 Types 1a, 1b, 5a and 5b, 12.3.3.1 and 12.3.3.2; story stiffness and strength by level.",ask:"Story stiffness and story shear strength of Levels 1 and 2 from the analysis."},
    {sev:"life",ref:"ASCE 7 4.7.5",err:"Live load reduction applied to the fitness room and the event hall, or the courtyard soil weighed dry.",cons:"Beams, girders and podium columns are designed for less load than the code requires.",look:"ASCE 7-16 Table 4.3-1, 4.7.5 (no reduction in assembly uses) and 3.1.4 (saturated and dry soil).",ask:"The Level 2 occupancy plan and the courtyard landscape section with soil depths."},
    {sev:"money",ref:"Table 9.3.1.1",err:"Long-span podium beams sized from the Table 9.3.1.1 minimum depth although they support storefront glazing and partitions.",cons:"The table applies only to beams not supporting construction likely to be damaged; deflection cracks the glazing and finishes.",look:"ACI 318-19 9.3.1.1, 24.2.2 and Table 24.2.2.",ask:"What the beams support (glazing, partitions) and the deflection limit in the general notes."}],
  bridge:[
    {sev:"both",ref:"Modal",err:"A change in natural frequency read as damage without separating the effect of temperature.",cons:"A sound bridge is closed on a false alarm, or real damage stays hidden inside the seasonal change.",look:"A year or more of frequency and temperature records, and how the frequencies follow temperature before any damage is assumed.",ask:"The monitoring records with the temperature at each measurement."},
    {sev:"life",ref:"EN 1990 A2.4.4.2.1",err:"The deck acceleration of a ballasted railway bridge not checked, or checked against the 5 m/s² limit for direct-fastened track instead of 3.5 m/s².",cons:"Trains at resonance speeds can loosen the ballast, and the track loses its geometry.",look:"EN 1990 Annex A2, A2.4.4.2.1; EN 1991-2, 6.4.4 for when a dynamic analysis is required.",ask:"The track type on the bridge and the train types and speeds on the line."},
    {sev:"life",ref:"EN 1993-1-9",err:"Welded connections of the diagonals checked for static strength only, without fatigue under the passing trains.",cons:"Cracks start at the weld toes and grow with every train until a connection fails.",look:"EN 1993-1-9 detail categories, with the stress ranges from the rail traffic of EN 1991-2 Annex D.",ask:"The connection detail drawings and the traffic on the line."},
    {sev:"money",ref:"Retrofit",err:"Monitoring results from after a retrofit compared with those from before it, using a model that leaves out the mass and stiffness the retrofit added.",cons:"The change made by the repair is read as damage, or hides a real change; an inspection or closure follows that was not needed.",look:"The retrofit drawings and the finite element model updated for them (on KW51: steel boxes at the diagonal connections, 333 kg each).",ask:"The retrofit drawings and the date the works ended."}],
  rcb:[
    {sev:"life",ref:"fib Bulletin 34",err:"Corrosion from carbonation assumed for a bridge that gets deicing salt, so the slow carbonation rates are used instead of the chloride ones.",cons:"With the inputs of this study, chloride corrosion starts after 26 to 33 years on average and removes 0.21 mm of bar radius a year; carbonation starts after 41 to 51 years and removes 0.0075 mm a year. The wrong mechanism reports a safe bridge for decades too long.",look:"The exposure of each member (salt on the deck, spray from the road below, wet and dry cycles), and the models of fib Bulletin 34 for both mechanisms.",ask:"The use of deicing salt on and under the bridge, and any chloride profiles or carbonation depths measured on the concrete."},
    {sev:"life",ref:"Eq. (2)",err:"Only the bending of the girders checked after corrosion, with the stirrups kept at their original area.",cons:"For 1 mm of lost radius a 40 mm bar keeps 90% of its area, but a 10 mm stirrup keeps only 64%. The shear strength can fall below the demand first, and a shear failure gives little warning.",look:"Both limit states for every girder element: bending, Eq. (1), and shear, Eq. (2), each with its own remaining bar area from Eqs. (3) and (4).",ask:"The stirrup size and spacing from the drawings (here 10 mm every 200 mm), and the state of the stirrups wherever the cover has spalled."},
    {sev:"money",ref:"Value of information",err:"Monitoring recommended because more data is always better, without asking whether any result could change what the owner does.",cons:"In this study, for carbonation every measuring plan had a negative value: no result could trigger a repair, so the 10,000 to 28,000 euros of measurement, plus 30,000 euros for closing the road, could not change any decision.",look:"A pre-posterior analysis: which result would change the action, and when in the service life a measurement can still change it. For chlorides the study finds the highest value at about 40 years.",ask:"The actions the owner would take for each result, with their costs, and the service life left."},
    {sev:"both",ref:"fib MC2020",err:"One reliability target used for every decision, or a target for a 50-year period compared with a one-year reliability index.",cons:"A bridge upgraded only to the human-safety minimum has no margin left and falls below it again as corrosion goes on; a target for the wrong period makes the bridge look safer or less safe than it is.",look:"fib Model Code 2020 for the consequence class and the reference period. Here, class CC2 and one year: 3.3 from cost alone (plus 0.5 when several failure modes matter equally), 3.57 for human safety, and 4.2 for an upgrade.",ask:"The consequence class the owner assigns and the reference period of the assessment."}],
};
const SEVTXT={life:"Life safety",money:"Financial",both:"Life safety and financial"};
const sevRank=s=>s==='life'||s==='both'?2:s==='money'?1:0;
const partSev=k=>{const L=TRAPS[k]||[];const r=Math.max(0,...L.map(t=>sevRank(t.sev)));return r===2?'life':r===1?'money':'none'};
let mode='type';

const STRUCTURES = {
  bldg:{name:"Commercial and office building",status:"prog",phase:"Structure type 1 · checks written",
    lede:"A 12-story cast-in-place office with retail at the ground floor: special moment frames, shear walls on four grid lines, pan-joist floors and pile foundations, built from the FEMA P-751 design example. Every critical member and construction stage gets its own checks.",
    codes:["ACI 318-19","ASCE 7-16","IBC 2021","ACI 301-20","ACI 117-10","ACI 347"],
    parts:["footing","column","beam","oneway","flat","joint","wall","seismic","construction"],
    cam:[-250,210,-330], target:[0,70,0]},
  res:{name:"Residential tower",status:"plan",phase:"Structure type 2 · planned",
    lede:"A 22-story apartment tower with flat-plate floors and a core of four coupled L-shaped walls, built from the FEMA P-2192 design example. Slab deflection, wall and coupling-beam detailing and seismic analysis carry most of the risk.",
    codes:["ACI 318-19","ASCE 7-16","IBC 2021"],
    parts:["rmat","column","rslab","rshear","rcant","seismic","construction"],
    cam:[470,330,-360], target:[211,110,-52]},
  park:{name:"Public parking structure",status:"prog",phase:"Structure type 3 · review tasks written",
    lede:"Multi-level cast-in-place garage with ramps, open to weather and deicing salts. Durability, vehicle barriers and restraint cracking drive most failures. Five expert review tasks are set on this structure in Salt Lake City, under the 2024 IBC as adopted by Utah, ASCE 7-22 and ACI 318-19: submittals, a contractor's RFI and delegated designs that the engineer of record checks before signing. They were submitted to the micro1 Eval Hackathon in November 2026.",
    codes:["ACI 318-19","ASCE 7-22","2024 IBC as adopted by Utah","Utah Code 15A-3","ACI 362.1R"],
    scen:["s20","s21","s22","s23","s24"],
    checks:[["Table 19.3.1.1","Exposure classes F, S, C and the w/cm, air and strength limits they set"],["20.5.1.3","Cover for exposed decks"],["ASCE 7 4.5.3","Vehicle barrier loads"],["ASCE 7 4.10","Concentrated vehicle loads"],["24.4","Restraint from shrinkage and temperature on long decks"],["","Ramps, drainage slopes, expansion joints"]],
    cam:[480,150,440], target:[202,12,155]},
  wall:{name:"Foundations, basements and retaining walls",status:"plan",phase:"Structure type 4 · planned",
    lede:"Site work under and around the buildings: basement walls, mats, retaining walls and excavation support. Site supervision of foundation work is part of this set.",
    codes:["ACI 318-19 Ch. 11, 13","ASCE 7-16 Ch. 3","IBC 2021 Ch. 18"],
    checks:[["13.3","Footing and mat bearing, one-way and two-way shear"],["ASCE 7 3.2","Lateral soil loads and hydrostatic pressure"],["IBC 1807","Foundation and retaining walls"],["","Overturning and sliding stability, key design"],["","Buoyancy of basement slabs"],["","Excavation shoring next to existing buildings"]],
    cam:[-130,30,470], target:[-17,-18,360]},
  bridge:{name:"Railway bridge KW51",status:"plan",phase:"Structure type 5 · planned",
    lede:"A real bridge: a steel bowstring arch with a span of about 115 m that carries the two tracks of line 36N over the Leuven-Mechelen canal in Leuven, Belgium. KU Leuven published its drawings, a finite element model and monitoring data from before, during and after a retrofit. This model is built from the nodes of that finite element model, so computed and measured mode shapes can be drawn on it.",
    study:{href:"/notebook/inspection-monitoring/",label:"Worked module on this bridge: B11, inspection, rating and monitoring, in the review notebook"},
    codes:["EN 1990 Annex A2","EN 1991-2","EN 1993-2","EN 1993-1-9","EN 1337","CEN/TS 17440"],
    checks:[["EN 1991-2 6.3","Load Model 71 and SW/0 for the static checks, with the dynamic factor (6.4.5)"],["EN 1990 A2.4.4.2.1","Peak deck acceleration of a ballasted deck: 3.5 m/s² at most"],["EN 1993-1-9","Fatigue of the welded connections of the diagonals to the arches and the deck"],["EN 1337","Bearings N1 to N4: the directions each one holds, and the movements"],["","Damage detection from modal data, with the effect of temperature removed"],["","A retrofit in the model: the mass and stiffness it adds, before results from before and after are compared"]],
    cam:[-30,110,780], target:[-300,15,470]},
  mixed:{name:"Mixed-use podium building",status:"prog",phase:"Structure type 6 · in progress",
    lede:"A fictional mid-rise block: a grocery and retail podium over two below-grade parking levels, an amenity level whose ceiling holds the transfer girders, and eight floors of apartments on a 20 ft grid that does not line up with the 30 ft podium grid. Transfer girders, the tall retail story and garage durability carry most of the risk.",
    codes:["ACI 318-19","ASCE 7-16","IBC 2021 406, 510","ACI 362.1R"],
    parts:["footing","rmat","pgdeck","column","retail","xfer","flat","rslab","rshear","seismic","construction"],
    cam:[690,200,270], target:[405,30,-40]},
  rcb:{name:"Concrete girder road bridge",status:"plan",phase:"Structure type 7, planned",
    lede:"A real road bridge from a published study: a reinforced concrete slab on 14 reinforced concrete girders, in two symmetrical parts divided by a joint, 13 m long with a skew of 7°. Vereecken, Botte, Caspeele and Lombaert (IALCCE 2025) used it to ask when measuring a corroding bridge is worth its cost: strains under a proof load, or natural frequencies and mode shapes from ambient vibration. The paper does not name the bridge or its location. This model is built from the paper's Figure 1. In the town it carries the east-west street across a canal, from one quay to the other.",
    study:{href:"https://doi.org/10.1201/9781003595120-79",label:"The study this bridge comes from: Vereecken et al., IALCCE 2025, open access"},
    codes:["fib Model Code 2020","fib Bulletin 34 (2006)","fib Bulletin 80 (2016)","JCSS Probabilistic Model Code","DuraCrete (2000)"],
    checks:[["Eq. (1)","Bending of each girder element with the bar area left after corrosion, As(t), and the lever arm h - c - 0.5 As fy / (b fc)"],["Eq. (2)","Shear of each girder element with the stirrup area left after corrosion, Asw(t), and cot θ = 1.19"],["Eqs. (3), (4)","Bar area left: the radius shrinks by Vcorr each year once corrosion starts at Ti"],["fib MC2020","One-year targets for consequence class 2: 3.3 from cost alone (plus 0.5 when failure modes matter equally), 3.57 for human safety, 4.2 after an upgrade"],["fib Bulletin 34","Start of corrosion Ti by cover and mechanism: carbonation LN(41; 21) to LN(51; 21) years, chlorides LN(26; 23) to LN(33; 26) years, for 30 to 40 mm cover"],["","Value of information: measure only where a result can change the action; the costs of measuring and of closing the road below count"]],
    cam:[-95,55,-10], target:[-176,-9,-140]}
};

const PARTS = {
  footing:{name:"Footings and mat",status:"done",codes:["ACI 318-19 Ch. 13","Ch. 16","Ch. 22","ASCE 7-16 Ch. 27"],
    checks:[["13.3.1.1","Footing area sized for service loads and allowable bearing"],["13.2.7.2","One-way and two-way shear in footings"],["16.3.4.1","Minimum dowel area at column-to-footing interface"],["25.4","Development of column bars into the footing"],["Table 22.5.5.1","One-way shear without stirrups: row choice, ρw and λs"],["13.2.6.2","Size-effect waiver for foundations and its conditions"],["10.7.5.2","Compression laps at the column base only where bars stay in compression"]],
    plan:["Spread footings: two-way shear and dowels","Pile caps (strut-and-tie)","Mat thermal control and pour joints"],scen:["s10","s11","s17"]},
  column:{name:"Columns",status:"done",codes:["ACI 318-19 Ch. 10","Ch. 6","Ch. 22"],
    checks:[["10.6.1.1","Longitudinal reinforcement ratio 0.01 to 0.08"],["6.6.4","Slenderness and moment magnification"],["22.4","Axial and combined axial-flexural strength"],["25.7.2","Tie size and spacing"],["10.7.5","Column lap splices"],["18.7.5.2(f)","Crosstie support of every bar in special moment frame columns with high axial load"]],
    plan:["Second-order effects and slenderness","Bundled bars","Strong-column / weak-beam (seismic phase)"],scen:["s5","s16"]},
  beam:{name:"Beams and girders",status:"done",codes:["ACI 318-19 Ch. 9","Ch. 22","Ch. 24","Ch. 25"],
    checks:[["Table 22.5.5.1","One-way shear with size effect and longitudinal ratio"],["24.2.3.5","Effective moment of inertia for deflection"],["9.7.6.2.2","Stirrup spacing limits"],["25.5.2","Tension lap splice Class A / B"],["22.7","Torsion"],["18.6.5","Special moment frame beam design shear from Mpr, Vc = 0 when it applies"],["18.6.4.4","Hinge-zone hoop spacing, 5db for Grade 80 bars"]],
    plan:["One-way shear with size effect","Deflection and long-term multiplier","Transfer girders"],scen:["s1","s9","s15","s18"]},
  oneway:{name:"One-way slabs",status:"done",codes:["ACI 318-19 Ch. 7","Ch. 24"],
    checks:[["7.6.1.1","Minimum flexural reinforcement"],["24.4.3.2","Shrinkage and temperature reinforcement"],["24.3.2","Spacing for crack control"],["7.3.1.1","Minimum thickness without deflection calculation"],["7.7.2.3","Maximum bar spacing"]],
    plan:["Cover vs exposure class","Openings and penetrations through slabs"],scen:["s4"]},
  flat:{name:"Transfer slab / flat plate",status:"done",codes:["ACI 318-19 Ch. 8","Ch. 22"],
    checks:[["22.6.5","Two-way shear strength with size effect"],["8.4.4.2","Moment transfer by eccentric shear"],["22.6.4.3","Openings near the critical section"],["22.6.8","Headed shear stud reinforcement"],["8.7.4.2","Structural integrity reinforcement"]],
    plan:["Column and middle strips","Structural integrity steel","Post-tensioned flat plates"],scen:["s3"]},
  joint:{name:"Beam-column joints",status:"done",codes:["ACI 318-19 Ch. 15","Ch. 18","Ch. 25"],
    checks:[["25.4.3","Standard hook development length and its factors"],["15.4","Joint detailing and shear"],["18.4.4.7","Intermediate moment frame joints: Vu from beam Mn, Vn per Table 18.8.4.3"],["18.8","Joints of special moment frames"]],
    plan:["Special moment frame joints (seismic phase)","Headed bars in joints"],scen:["s2","s12"]},
  wall:{name:"Structural walls and core",status:"done",codes:["ACI 318-19 Ch. 11","Ch. 12","Ch. 18"],
    checks:[["11.5.3","Simplified design method limits"],["11.6","Minimum wall reinforcement"],["18.10.3.1","Shear amplification Ve = Ωv ωv Vu in special walls"],["18.10.6.2","Boundary elements: need, height, thickness and drift capacity"],["18.10.2.3(c)","No lap splices in boundary regions at the critical section"],["ASCE 7 12.10.2.1","Collector force with Ω0, largest of three cases"],["25.4.10.2(e)","No As,req/As,prov reduction of laps in seismic systems"],["18.12.7.7","Collector splice-zone spacing, cover or ties"]],
    plan:["Coupling beams","Diaphragm chords and shear transfer","Walls with openings and flanged sections"],scen:["s7","s8","s14","s25"]},
  seismic:{name:"Lateral system and seismic analysis",status:"done",codes:["ASCE 7-16 Ch. 11, 12","ACI 318-19 6.6.3, Ch. 18"],
    checks:[["ASCE 7 11.4","Site class and design spectral accelerations"],["ASCE 7 12.8.6","Story drift with Cd and Ie"],["ASCE 7 12.9.1.4","Scaling of modal results to ELF base shear"],["ACI 6.6.3.1.1","Cracked-section stiffness in the analysis model"],["ASCE 7 12.8.4","Accidental torsion and its amplification"],["ASCE 7 12.3.4","Redundancy factor ρ and the drift limit Δa/ρ"]],
    plan:["Drift and P-delta","Horizontal and vertical irregularities","Diaphragm forces"],scen:["s6"]},
  rmat:{name:"Mat foundation",status:"plan",codes:["ACI 318-19 Ch. 13","ACI 336.2R","ACI 301 mass concrete"],
    checks:[["13.3.4","Mats and combined footings"],["22.6.5.2","Two-way shear at heavy columns and wall ends"],["ACI 336.2R","Subgrade modulus and mat flexibility"],["ACI 301 Sec. 8","Thermal control of thick pours"]],
    plan:["Mat under the core","Pour sequence and joints","Thermal control plan review"],scen:[]},
  rslab:{name:"Two-way flat slabs",status:"plan",codes:["ACI 318-19 Ch. 8","Ch. 24"],
    checks:[["Table 8.3.1.1","Minimum thickness of slabs without interior beams"],["8.10.2","Limits of the direct design method"],["24.2.3","Long-term deflection"],["8.6.1","Minimum flexural reinforcement"],["8.7.4.2","Structural integrity reinforcement"]],
    plan:["Deflection with early construction loading","Column and middle strip moments","Slab edges at balconies"],scen:[]},
  rshear:{name:"Shear walls and coupling beams",status:"plan",codes:["ACI 318-19 Ch. 11","Ch. 18"],
    checks:[["18.10.1","Wall versus wall pier versus column"],["18.10.7","Coupling beams"],["18.12","Diaphragms and collectors"],["18.10.6","Boundary elements"]],
    plan:["Coupling beam diagonal bars","Openings in walls","Collector forces into the core"],scen:[]},
  rcant:{name:"Balconies and stairs",status:"plan",codes:["ACI 318-19 Ch. 7, 25","ASCE 7-16 Table 4.3-1","ACI 117-10"],
    checks:[["ASCE 7 Table 4.3-1","Balcony live load"],["25.4","Anchorage of cantilever top bars into the back span"],["ACI 117","Placement tolerance of top bars"],["","Stair-to-floor connections and seismic interaction"]],
    plan:["Cantilever balconies","Stair flights and landings","Long-term cantilever deflection"],scen:[]},
  construction:{name:"Construction and QA",status:"done",codes:["ACI 318-19 Ch. 26","ACI 301-20","ACI 347.2R","ACI 305R / 306R","ACI 228.1R"],
    checks:[["26.12.3","Strength acceptance of standard cylinders"],["26.12.6","Investigation of low-strength results, cores"],["26.11.2","Formwork removal"],["ACI 347.2R","Shoring and reshoring of multistory buildings"],["ACI 306R","Cold-weather protection"]],
    plan:["Early-age loading and reshoring","Hot and cold weather","Rebar substitution and field bending","Post-installed anchors (Ch. 17)","Repairs (ACI 562)"],scen:["s13"]},
  xfer:{name:"Transfer girders at Level 2",status:"plan",codes:["ACI 318-19 Ch. 9, 23","Ch. 24","ASCE 7-16 12.3.3.3"],
    checks:[["9.9.1.1","Deep beam test: clear span up to 4h, or a concentrated load within 2h of the support face"],["9.9.1.3","Strut-and-tie method of Chapter 23 for deep beam regions"],["9.9.2.1","Dimensional limit Vu ≤ φ10√f'c bw d"],["9.9.3.1","Distributed reinforcement of at least 0.0025 bw s in each direction"],["24.2.4","Long-term deflection under the residential floors and its effect on the floors above"],["ASCE 7 12.3.3.3","Overstrength combinations only where a wall or frame of the lateral system is discontinued"]],
    plan:["Strut-and-tie model of a girder with an offset column","Construction sequence and shoring under the transfer level","Column bearing on the girder (22.8)","Hanger reinforcement where secondary girders frame into primaries"],scen:[]},
  pgdeck:{name:"Garage decks, ramp and basement walls",status:"prog",codes:["ACI 318-19 Ch. 8, 11, 19, 20","ASCE 7-16 4.10","IBC 2021 406","ACI 362.1R"],
    checks:[["Table 8.3.1.1","Flat plate minimum thickness in the 30 ft garage bays"],["22.6.5.2","Punching shear with the size effect at the garage columns"],["19.3.1.1","Exposure classes: chlorides dripping from cars, freeze-thaw near the entrance"],["20.5.1.3","Specified cover for decks and for walls cast against earth"],["ASCE 7 4.10.1","3,000 lb wheel load on 4.5 x 4.5 in."],["IBC 406.2.2","Clear height 7 ft; 98 in. on van-accessible routes (ADA 502.5)"],["FHWA GEC 4 Fig. 24","Apparent earth pressure envelope for tied-back excavation shoring"],["FHWA GEC 4 5.6","Soldier pile support for the vertical component of inclined tiebacks"]],
    plan:["Ramp slope, transitions and clearance under the slab openings","Basement walls braced by the decks: at-rest pressure and construction sequence","Waterproofing, drainage and buoyancy of the P2 slab","Restraint cracking of long below-grade decks"],scen:["s19"]},
  retail:{name:"Podium long-span framing",status:"plan",codes:["ACI 318-19 Ch. 7, 9, 24","ASCE 7-16 Table 4.3-1, 3.1.4, 12.3","IBC 2021 510.2"],
    checks:[["Table 9.3.1.1","Minimum beam depth, only for beams not supporting construction likely to be damaged"],["Table 24.2.2","Deflection limits where glazing, partitions or finishes can be damaged"],["ASCE 7 Table 4.3-1","Retail first floor 100 psf; fitness and event hall 100 psf, not reducible; landscaped deck for assembly 100 psf"],["ASCE 7 3.1.4","Courtyard soil and drainage layers as dead load, saturated and dry"],["ASCE 7 Table 12.3-2","Soft or weak story at the 20 ft retail level"],["IBC 510.2","Horizontal building separation at the podium, only where the podium is treated as a separate building"]],
    plan:["Long-span beams over the grocery hall","Courtyard deck loads, drainage and waterproofing","Storefront openings and the soft-story check","Floor vibration under fitness and event use"],scen:[]}
};

/* ---------------- Panel rendering ---------------- */
const panel=document.getElementById('panel');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pill=s=>`<span class="pill ${s}">${s==='done'?'Checks written':s==='prog'?'In progress':'Planned'}</span>`;
let current={s:'bldg',p:null};

function header(){
  const parts=Object.keys(PARTS).length, cards=Object.values(TRAPS).reduce((n,l)=>n+l.length,0), sc=Object.keys(SCENARIOS).length;
  const chips=Object.entries(STRUCTURES).map(([k,v])=>`<button class="chip" data-s="${k}" aria-pressed="${k===current.s}"><i class="sw" style="background:var(--${v.status})"></i>${esc(v.name)}</button>`).join('');
  return `<div class="eyebrow">The check library</div>
  <div class="stats" style="margin-top:4px"><span><b>${Object.keys(STRUCTURES).length}</b> structure types</span><span><b>${parts}</b> member groups</span><span><b>${cards}</b> failure cards</span><span><b>${sc}</b> review scenarios</span></div>
  <div class="chips">${chips}</div>
  <div class="mode" role="group" aria-label="Color the model by"><button data-mode="type" aria-pressed="${mode==='type'}">Member type</button><button data-mode="status" aria-pressed="${mode==='status'}">Coverage</button><button data-mode="risk" aria-pressed="${mode==='risk'}">AI error risk</button></div><hr>`;
}
const SKEY={park:'park',wall:'wall2',bridge:'bridge',rcb:'rcb'};
function trapCards(list){
  if(!list||!list.length) return '';
  return list.map(x=>`<div class="trap ${x.sev==='both'?'life':x.sev}"><div class="th"><span class="sev">${esc(SEVTXT[x.sev])}</span><span class="ref">${esc(x.ref)}</span></div>
  <dl><dt>Error</dt><dd>${esc(x.err)}</dd><dt>Result</dt><dd>${esc(x.cons)}</dd><dt>Check</dt><dd>${esc(x.look)}</dd><dt>If missing</dt><dd class="ask">Ask the user for ${esc(x.ask.charAt(0).toLowerCase()+x.ask.slice(1))} Do not assume a value.</dd></dl></div>`).join('');
}
function sourcesBox(k){const M=MODEL_SOURCES[k]; if(!M) return ''; return `<p class="srcref">${esc(M.ref)}</p><table class="src">${M.rows.map(r=>`<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}</table>`}
function protocolBox(){return `<div class="protocol"><div class="eyebrow">Execution supervisor · standing rules</div><ol>${PROTOCOL.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></div>`}
function legend(){
  const L=document.getElementById('legend'); if(!L) return;
  L.innerHTML = mode==='type'
   ? KINDS.map(([k,n])=>`<span><i class="sw" style="background:var(--m-${k})"></i>${n}</span>`).join('')
   : mode==='status'
   ? `<span><i class="sw" style="background:var(--done)"></i>Checks written</span><span><i class="sw" style="background:var(--prog)"></i>In progress</span><span><i class="sw" style="background:var(--plan)"></i>Planned</span>`
   : `<span><i class="sw" style="background:var(--life)"></i>AI error can cost lives</span><span><i class="sw" style="background:var(--money)"></i>AI error costs money</span>`;
}
function checksList(rows){return `<ul class="checks">${rows.map(([r,t])=>`<li><span class="ref">${esc(r||'·')}</span><span>${esc(t)}</span></li>`).join('')}</ul>`}
function scenarioCards(ids){
  if(!ids.length) return `<p class="lede" style="color:var(--muted)">None written yet.</p>`;
  return ids.map(id=>{const t=SCENARIOS[id];return `<div class="task"><div class="t"><span>${esc(t.title)}</span></div><p>${esc(t.topic)}</p></div>`}).join('');
}
function render(){
  const S=STRUCTURES[current.s]; let h=header();
  if(current.p){
    const P=PARTS[current.p];
    h+=`<button class="back" data-back>← ${esc(S.name)}</button>
    <div class="eyebrow" style="margin-top:10px">Part</div><h2>${esc(P.name)}</h2>${pill(P.status)}
    <h3>Governing provisions</h3><div class="codes">${P.codes.map(c=>`<span class="code">${esc(c)}</span>`).join('')}</div>
    <h3>Critical checks</h3>${checksList(P.checks)}
    <h3>Where AI goes wrong</h3>${trapCards(TRAPS[current.p])}
    <h3>Review scenarios where a general AI model is likely to fail</h3>${scenarioCards(P.scen)}
    <h3>Planned topics</h3><ol class="plan">${P.plan.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`;
  } else {
    h+=`<div class="eyebrow">${esc(S.phase)}</div><h2>${esc(S.name)}</h2>${pill(S.status)}
    <p class="lede" style="margin-top:8px">${esc(S.lede)}</p>${S.study?`<p class="study"><a href="${esc(S.study.href)}" target="_blank" rel="noopener">${esc(S.study.label)} →</a></p>`:''}
    <h3>Codes</h3><div class="codes">${S.codes.map(c=>`<span class="code">${esc(c)}</span>`).join('')}</div>
    <h3>Model geometry and sources</h3>${sourcesBox(current.s)}<h3>Site, scale and people</h3>${sourcesBox('site')}`;
    if(S.parts){
      h+=`<h3>How the supervisor works</h3>${protocolBox()}<h3>Parts · click one here or in the model</h3><div class="parts">${S.parts.map(k=>{const P=PARTS[k];return `<button class="part" data-p="${k}"><i class="sw" style="background:var(--${P.status})"></i><span class="n">${esc(P.name)}</span><span class="s">${(TRAPS[k]||[]).length} failure cards</span></button>`}).join('')}</div>`;
    } else {
      h+=`<h3>Critical checks to cover</h3>${checksList(S.checks)}${S.scen&&S.scen.length?`<h3>Review scenarios where a general AI model is likely to fail</h3>${scenarioCards(S.scen)}<p class="note">Results of these tasks: <a href="/eval/" target="_blank" rel="noopener">the task pipeline</a>. Prompts, answer keys and traps stay private.</p>`:''}<h3>Where AI goes wrong</h3>${trapCards(TRAPS[SKEY[current.s]])}${S.status==='plan'?'<p class="note">Planned after the structure types before it.</p>':''}`;
    }
  }
  h+=`<p class="note">Clause numbers refer to ACI 318-19 unless another standard is named. General engineering content from the public codes. These are the checks Tnega's review agent is designed to run. Model geometry: see the source table of each structure.</p>`;
  panel.innerHTML=h; legend();
}
panel.addEventListener('click',e=>{
  const c=e.target.closest('[data-s]'), p=e.target.closest('[data-p]'), b=e.target.closest('[data-back]'), m=e.target.closest('[data-mode]');
  if(m){mode=m.dataset.mode; render(); applyTheme(); return}
  if(c){select(c.dataset.s,null,true)} else if(p){select(current.s,p.dataset.p,false)} else if(b){select(current.s,null,false)}
});

/* Model geometry: every dimension in the 3D model and where it comes from. "Not given" items are left out of the model or marked. */
const MODEL_SOURCES = {
  bldg:{ref:"FEMA P-751 (2009) NEHRP Design Examples, Ch. 7: 12-story reinforced concrete office, Berkeley configuration (pp. 7-3 to 7-76); foundations from Sec. 5.2 (deep foundations for a similar 12-story building).",
    rows:[
      ["Stories","12 above grade + 1 basement","p. 7-3"],
      ["Story heights","basement 15'-0\", first 18'-0\", 11 at 13'-0\"; roof at 161 ft","Fig. 7-2, p. 7-5"],
      ["Grids","1 to 8 at 30'-0\" (N-S); A, A', B, C, C', D at 20'-0\" (E-W); 212'-6\" x 102'-6\" overall","Fig. 7-1, p. 7-4"],
      ["Columns","36 columns, 30 x 30 in. at all levels; A' and C' only on grids 1 and 8","p. 7-12; p. 5-50"],
      ["Frame beams","24 in. wide x 32 in. deep on grids A-D (N-S) and 1-8 (E-W)","p. 7-12"],
      ["Shear walls","16 in. panels between the B and C columns on grids 3, 4, 5 and 6 (clear 17.5 ft; 22.5 ft overall)","pp. 7-12, 7-60, 7-61"],
      ["Floor","one-way pan joists spanning 30 ft N-S, 36 in. o.c., 6 in. web, 16 in. deep + 4 in. slab","p. 7-3"],
      ["Pile caps and piles","2x2 piles, 22 in. dia at 66 in.; caps 9'-2\" x 9'-2\" x 4'-0\"; piles 46 ft (corner) and 49 ft (side), Site Class C; shown at corner and side columns only","Sec. 5.2: pp. 5-33, 5-36, 5-43"],
      ["Not given (not modeled)","foundation of the Ch. 7 building itself, interior-column foundations, basement walls and slab, floor openings, parapet, cladding","p. 7-3; p. 5-47"],
      ["Construction stage","roof edge guardrails: top rail 42 in., midrail at mid-height, toeboard 3 1/2 in.","29 CFR 1926.502(b)(1), (b)(2)(i), (j)(3)"]]},
  res:{ref:"FEMA P-2192-V1 (2020) NEHRP Provisions Design Examples, Ch. 4.5: 22-story residential building, ductile coupled walls (pp. 142-167).",
    rows:[
      ["Stories and heights","22 stories: 16.25 ft, 15 ft, 13 ft, then 19 at 10 ft; roof 234.25 ft","Table 4-6, p. 149"],
      ["Floor plate","2nd-floor plan of Fig. 4-4b used for every floor (the text says the plan changes with height); outline scaled from the figure, 142.33 x 94.54 ft extents","Fig. 4-4b, p. 143"],
      ["Core","four L-shaped walls, 26 in. thick, legs 164 in. (x) and 152 in. (y); core 33.67 x 31.67 ft","pp. 143-144; Fig. 4-5, p. 151"],
      ["Coupling beams","76 in. clear x 28 in. deep x 26 in. wide, every floor, both axes","pp. 144, 166"],
      ["Slabs","flat plate 8 in. (floors 2-3), 7.5 in. (floor 4 and up)","p. 144"],
      ["Gravity columns","18 columns; positions and sizes (1.6 to 2.3 ft) scaled from Fig. 4-4b; the text gives \"various sizes\"","Fig. 4-4b; p. 144"],
      ["Not given (not modeled)","foundation, basement, plans above floor 2, core openings, balconies, stairs","p. 148"],
      ["Construction stage","roof-edge guardrails per OSHA 1926.502(b)","29 CFR 1926.502"]]},
  park:{ref:"The public parking structure of the five review tasks (fictional project, Salt Lake City): overall shape from the task drawings, layout after the CCDC Parking Structure Design Guidelines (Kimley-Horn, 2016). Member sizes, connection details and the numbers the reviews turn on are left out of the model while the tasks are under evaluation.",
    rows:[
      ["Grid","seven column lines west to east, eleven south to north at 27 ft; deck about 124 ft x 270 ft","task drawings (general notes, foundation plan)"],
      ["Levels","one level below grade and four decks at 10 ft steps; the top deck is parked","task drawings (general notes)"],
      ["Decks","cast-in-place two-way flat slabs with drop panels at the interior columns","task drawings (general notes)"],
      ["Ramp","two 62 ft modules; the west module slopes one level along most of its length, the east module is level","task outline; CCDC pp. 13, 16 (slope 5 % or less)"],
      ["Cores","two stair and elevator cores at the south end with shear walls; core heights above the top deck assumed","task drawings; heights assumed"],
      ["Upturned walls","perimeter vehicle barrier walls on the elevated decks, with an opening for the skybridge","task drawings"],
      ["Skybridge","pedestrian bridge from the second deck to the neighbouring office building on a bearing at the east edge; deck width assumed","task drawings; office building by others"],
      ["Screen panels","precast panels hung outside the east barrier wall at the top tier; extent along the face assumed","task drawings"],
      ["Stair","open precast stair tower on the west edge near the north end; flight positions approximate","task drawings"],
      ["Below grade","slab on grade and perimeter basement walls; footings and core foundations not modeled","task drawings"],
      ["Stalls and cars","9'-0\" x 18'-0\" stalls each side of a 26'-0\" aisle (east module drawn); AASHTO P design vehicle 7 ft x 19 ft","CCDC pp. 24-25; Green Book (2004)"],
      ["Not modeled","office building beyond the skybridge (outline only), ramp below the first deck, elevators, drainage slopes"," - "]]},
  wall:{ref:"FHWA LRFD Steel Girder Superstructure Bridge Design Example, Design Step 7: full-depth reinforced concrete cantilever abutment, used here as a cantilever retaining wall.",
    rows:[
      ["Retained height","22 ft (stem 15 ft + backwall 7 ft)","DS 7, Figs. 7-2, 7-8, 7-9"],
      ["Stem","3'-6\" thick; backwall 1'-3\" wide","Fig. 7-2"],
      ["Footing","10'-3\" wide (toe 2'-9\", heel 4'-0\"), 2'-6\" thick; length 46.875 ft","Fig. 7-2; DS 7"],
      ["Backfill","120 pcf, Ka = 0.3; drained (no detail given)","DS 7"],
      ["Not given","shear key (none), drainage detail; wall ends and end slopes (2H:1V shown)","DS 7"]]},
  bridge:{ref:"Railway bridge KW51, Leuven (Belgium): the finite element model by K. Maes, M. van de Velde and G. Lombaert, KU Leuven (Zenodo, 2025, doi:10.5281/zenodo.17366771), with its blueprints, published with the permission of Infrabel NV under CC BY-NC-SA 4.0. Node data in kw51.js under the same licence; metres turned into feet (1 ft = 0.3048 m).",
    rows:[
      ["Span","bearings 114.20 m (374.7 ft) apart; main girders 116.32 m (381.6 ft) long","model_kw51.m"],
      ["Main girders","2, 11.75 m (38.55 ft) apart; drawn from the bearings (z = -0.15 m) to the deck plate (1.156 m), 0.5 m wide (width display)","model_kw51.m"],
      ["Arches","neutral axis z = -0.005668x² + 0.6593x + 0.3417 m, 19.5 m (64 ft) at midspan; box about 1.1 m, estimated from the section (A = 0.210 m²)","model_kw51.m"],
      ["Diagonals","16 per arch in a W pattern, numbered 1 (Leuven end) to 16 (Brussels end); tubes about 0.33 m, estimated from A = 0.0209 m²","model_kw51.m; overview.pdf"],
      ["Wind braces","4 between the arches, about 0.72 m, estimated from A = 0.0329 m²","model_kw51.m"],
      ["Deck","orthotropic: 15 mm plate (drawn 50 mm), 12 U-shaped ribs at 750 mm, 33 transverse beams 1.155 m deep; porphyry ballast 0.6 m","model_kw51.m; KW51-06"],
      ["Tracks","2 ballasted tracks; the centre lines curve by 1.56 m and 1.57 m over the bridge and run straight beyond it; gauge 1435 mm; rails drawn at 60E1 size and sleepers at 0.6 m (display, not read from the drawings)","xrail_2_P.m"],
      ["Walkways","1.35 m wide outside each main girder, railing 1.048 m; level -0.110 on KW51-06, placed with the girder's neutral axis (-0.429 there, 0.272 m in the model)","KW51-06"],
      ["Bearings","N1 to N4 (overview.pdf); the support conditions are on KW51-13; blocks drawn at display size","overview.pdf; KW51-13"],
      ["Abutments","13.0 m wide, 3.80 m high, on a 1.20 m footing on piles; thickness along the bridge display; piles and wing walls not drawn","KW51-01A, section 51-1"],
      ["Height on the site","ballast top 1 ft above the ground, level with the track beds on both banks (display)",""],
      ["Not modeled","overhead line portals, cable trays, stairs to the walkways, ballast walls, the boxes added in the retrofit"," - "]]},
  mixed:{ref:"Fictional US mid-rise mixed-use block; no published design example: grid, levels and uses assumed for this concept, garage geometry from IBC 406, ADA 502 and the owner standards used for the parking structure; members sized for this model to ACI 318-19 minimums with first strength checks (calc_mixed.py, concept sizes, not a design).",
    rows:[
      ["Grid and levels", "podium and garage 7 x 30 ft = 210 ft (E-W) by 4 x 30 ft = 120 ft (N-S); P2 -22, P1 -11, L1 0 (20 ft), L2 +20 (14 ft), L3 +34, L3-L10 at 10 ft, roof +114 ft", "concept, assumed"],
      ["Live loads", "residential 40 psf; retail first floor 100 psf; garage 40 psf (+ 3,000 lb on 4.5 x 4.5 in., 4.10.1); fitness / event hall 100 psf (gymnasiums, ballrooms; not reducible, 4.7.5); courtyard 100 psf (landscaped roof used for assembly); roof 20 psf; no reduction used", "ASCE 7-16 Table 4.3-1, 4.7.5, 4.10.1"],
      ["Clear height (garage)", "11'-0\" story - 12 in. flat plate = 120 in. = 10'-0\" clear >= 98 in. (8'-2\", as the parking structure) >= 7 ft", "IBC 2021 406.2.2; 2010 ADA Standards 502.5 (98 in.)"],
      ["Ramps", "two stacked straight single-lane ramps (P2 to P1, P1 to grade), 14 ft wide, rise 11 ft over 150 ft = 7.33 % (<= 7.5 %), no parking, 10 ft clear between them; L1 slab open over the upper ramp except the first 25 ft from its low end (clearance would drop below 8'-2\"); one direction at a time (assumed)", "U-M SBA-E p. 3; Boise p. 14; lane width assumed"],
      ["Parking layout", "62 ft module (18 ft stalls + 26 ft aisle + 18 ft stalls, 44 to 106 ft from the north wall) plus a single-loaded 26 ft aisle along the north wall; 9.0 x 18.0 ft stalls, 3 per 30 ft bay; the 30 ft column lines stand 2 to 4 ft inside the stall rows, never in an aisle; west and east end bays are turning aisles", "Boise CCDC (2016) pp. 24-25; layout assumed"],
      ["Residential flat plate", "8 in.; ln = 20 ft - 18 in. = 222 in.: exterior panel without edge beams ln/30 = 7.4 in., interior ln/33 = 6.7 in. (fy 60 ksi)", "ACI 318-19 Table 8.3.1.1"],
      ["Garage decks (P1, L1)", "12 in. flat plate; ln = 30 ft - 30 in. = 330 in.: ln/30 = 11.0 in.; punching at an interior column, f'c 5,000 psi, d = 10 in.: phiVc = 339 k vs Vu = 222 k (P1, 40 psf) and 313 k (L1, retail 100 psf, 92 % before moment transfer: studs likely)", "ACI 318-19 Table 8.3.1.1, 22.6.5.2"],
      ["Podium framing at L2", "retail ceiling and amenity floor: slab 8 in. one-way over 15 ft (l/24 = 7.5 in., one end continuous, Table 7.3.1.1); beams 18 x 24 in. at 15 ft, 30 ft span: min. l/18.5 = 19.5 in.; wu = 4.92 klf, Mu = wu ln^2/10 = 386 k-ft, As = 4.3 in.^2 (rho 1.12 %); girders 24 x 36 in. on grid lines: P = 148 k at midspan, Mu = 1202 k-ft (simple span), As = 8.8 in.^2 (rho 1.11 %)", "ACI 318-19 Table 9.3.1.1, Table 7.3.1.1, 6.5.2; loads ASCE 7-16 Table 4.3-1 (100 psf)"],
      ["Courtyard deck at L3", "slab 10 in.; soil 2 ft saturated, 240 psf (assumed); beams 24 x 30 in. at 15 ft: wu = 9.93 klf, Mu = 751 k-ft, rho 0.99 %; girders 30 x 42 in.: P = 298 k, Mu = 2369 k-ft, rho 1.30 % (all above the l/18.5 = 19.5 in. minimum)", "ACI 318-19 Table 9.3.1.1; ASCE 7-16 3.1.4, Table 4.3-1 (100 psf)"],
      ["Residential columns", "18 x 18 in. on the 20 ft grid, f'c 5,000 psi, rho 1 %: phiPn,max = 810 k vs Pu = 676 k at L3 (D = 411 k from 7 floors + roof at 120 psf + column; L = 112 k; Lr = 8 k; 400 sq ft each)", "ACI 318-19 22.4.2; ASCE 7-16 2.3.1"],
      ["Transfer girder (typ.)", "secondary, 36 x 60 in., f'c 6,000 psi, span 30 ft between primary girders (ln = 312 in.), one residential column at midspan: Pu = 676 k + wu = 7.46 klf; Mu = PL/4 + wL^2/8 = 5,912 k-ft (simple span), As = 25.6 in.^2 (rho 1.28 %, tension-controlled: yes); Vu = 435 k <= phi10 sqrt(f'c) bd = 1161 k; ln/h = 5.2 > 4 and the load is 156 in. > 2h = 120 in. from the face: not a deep beam; bays where columns sit 5 ft from the support (load within 2h) are deep-beam regions, strut-and-tie; Table 9.3.1.1 l/16 = 22.5 in. does not govern", "ACI 318-19 9.9.1.1, 9.9.2.1, Ch. 23, Table 9.3.1.1"],
      ["Primary transfer girder", "48 x 72 in., spans 30 ft between podium columns (ln = 330 in., ln/h = 4.6); each secondary delivers P = 1238 k; Mu = 9,774 k-ft (secondary at midspan, simple span), As = 34.3 in.^2 (rho 1.06 %); Vu = 1298 k <= 1882 k; spans with secondaries 5 ft from the columns (load 45 in. from the face < 2h) are deep beams: strut-and-tie; concept size (assumed proportions)", "ACI 318-19 9.9.1.1(b), 9.9.2.1, Ch. 23"],
      ["Transfer slab zone", "48 in. under the two side wings, f'c 6,000 psi, d = 44 in., lambda_s = 0.61; residential column: phiVc = 1,543 k vs Pu = 676 k; podium column (30 x 30 ft tributary): Vu = 2,167 k (column self-weight above and Lr neglected; about 2,249 k with them) > phiVc = 1,842 k, so headed shear studs (limit phi8 sqrt(f'c) b0 d = 6,053 k) or a thicker slab; thickness assumed for the concept", "ACI 318-19 22.6.5.2, Table 22.6.6.3, 22.6.8"],
      ["Podium columns", "podium and garage, 30 x 30 in., f'c 8,000 psi, rho 2 %: phiPn,max = 3,680 k vs Pu = 2,938 k at P2 (interior column under the north wing: 1,987 k from the transfer girders + L2 at 187 psf / 100 psf, L1 160 / 100, P1 155 / 40, column 52 k)", "ACI 318-19 22.4.2; ASCE 7-16 Table 4.3-1"],
      ["Shear walls (cores)", "two 20 x 20 ft stair and elevator cores, 16 in., special reinforced concrete shear walls continuous P2 to roof: boundary-element width >= hu/16 = 228/16 = 14.2 in. at the 20 ft retail story, and >= 12 in. where 18.10.6.4(c) applies (hw/lw >= 2, continuous, single critical section, c/lw >= 3/8); (Table 11.3.1.1 hu/25 = 9.1 in. applies only with the simplified method of 11.5.3, not to these Chapter 18 walls); no wall or frame of the lateral system stops at the transfer level, so 12.3.3.3 is not triggered (gravity transfer only)", "ACI 318-19 18.10.6.4(b), (c), Table 11.3.1.1; ASCE 7-16 Table 12.2-1 (B4, 160 ft limit in SDC D), 12.3.3.3"],
      ["Basement walls", "14 in. around P2 and P1, 22 ft retained, braced by the P1 and L1 decks (at-rest pressure); P2 slab on grade 6 in.; thicknesses assumed (no geotechnical data); Table 11.3.1.1(e) 7.5 in. applies only with the simplified method", "assumed; ACI 318-19 Table 11.3.1.1"],
      ["Foundations", "spread footings 12 x 12 x 4 ft under the podium columns and 5 ft mats under the cores: display only, sizes assumed (no geotechnical report)", "assumed"],
      ["Guards", "roof (+114 ft) and exposed podium-deck edges (+34 ft) under construction: top rail 42 in., midrail, toeboard 3 1/2 in.", "29 CFR 1926.502(b)(1), (b)(2)(i), (j)(3)"],
      ["Not given (not modeled)", "stairs and elevators inside the cores, apartment layouts, facade, MEP, drainage slopes, entry ramp details and signals, foundation design", " - "]]},
  rcb:{ref:"Vereecken, Botte, Caspeele and Lombaert (2025), Value of information of static and modal data for a concrete bridge exposed to reinforcement corrosion, IALCCE 2025, pp. 653-660, doi:10.1201/9781003595120-79, open access (CC BY-NC-ND 4.0). The paper does not name the bridge or give its location; the model follows its Figure 1.",
    rows:[
      ["Length and skew","13 m (42.65 ft) along the girders; skew 7°, drawn as the angle between the abutments and the road below","§2"],
      ["Parts and girders","two symmetrical parts divided by a joint, 7 girders each, 14 in all; about 29.0 m (95 ft) wide in all","§2; Fig. 1(a)"],
      ["Slab","0.200 m (7.9 in.)","Fig. 1(a)"],
      ["Girders","0.885 m (2.90 ft) below the slab; edge girder 0.570 m wide, five inner girders 0.500 m, a 0.200 m member at the joint","Fig. 1(a)"],
      ["Clear gaps","2.750 m, then 4 x 1.833 m, then 0.716 m to the joint member; inner girders 2.333 m centre to centre","Fig. 1(a)"],
      ["Reinforcement (not drawn)","edge girder 8 bars of 40 mm in two rows, inner girders 10 bars of 40 mm in two rows, stirrups 10 mm every 200 mm; 14 mm bars in the joint member","Fig. 1(b)"],
      ["Transverse girders","the girders are split into four elements by transverse girders; drawn at the ends and quarter points, 0.30 m wide and 0.60 m deep (display)","§2"],
      ["Not dimensioned","slab overhang outside the edge girder about 0.43 m and joint member about 0.48 m deep, both scaled from Fig. 1(a); the joint drawn 20 mm wide (display)","Fig. 1(a), scaled"],
      ["Abutments","not given in the paper: part of the quay walls of the canal, 1.2 m thick, with girder seats, backwalls and footings 3.0 m wide (display)",""],
      ["Street and canal","the paper says a road runs under the bridge and may have to be closed for monitoring. In the town the bridge carries the east-west street across a canal instead, with sidewalks over the rest of the deck and parapets; the canal is 38.4 ft between its quay walls, the water 11 ft below the street (2.2 m clear under the girders), and at the valley bank it drops over a weir and runs on to the canal under the railway bridge. All of this is display","§3.3"],
      ["Corrosion and cost inputs","Ti and Vcorr for carbonation and chlorides; Table 1; bridge and removal 1,700,000 euros; measurement and road-closure costs","§3.1 to 3.3; Table 1"]]},
  site:{ref:"Town-wide elements",
    rows:[
      ["Scale","1 model unit = 1 ft; true scale throughout",""],
      ["People","mean US adult height: men 68.9 in., women 63.5 in.; shoulder breadth 20.1 / 17.9 in. (body proportions schematic)","NCHS Vital Health Stat 3(50), 2025, Tables 7-8; FAA HFDS App. B, Table 2"],
      ["Lanes","12.0 ft","AASHTO LRFD 3.6.1.1.1"],
      ["Pavement markings","broken lines 10 ft / 30 ft gaps, 4 in. wide; yellow left edge on one-way roadways","MUTCD 2009 (rev. 2012) 3A.06, 3B.06"],
      ["Sidewalks","4.0 ft (minimum pedestrian access route)","PROWAG R302.3 (2013 SNPRM text; 2023 final rule to confirm)"],
      ["Layout","positions of the structures on the site, the valley and its 2H:1V banks, the canal, the railway line, the end of the street at the valley and the canal under the concrete girder bridge are display choices, not from a source",""],
      ["Passenger vehicles","eighteen real models, most often Mercedes-Benz, BMW and Porsche, then Audi, Lamborghini and Ferrari, and now and then Toyota, Hyundai and Ford. Length x width x height and wheelbase in cm as listed for each: Mercedes-Benz E-Class W214 (494.9 x 188 x 146.8, 296.1); S-Class W223 (517.9 x 195.4 x 150.3, 310.6); GLE V167 (492.4 x 194.7 x 177.2, 299.5); G-Class W463 (481.7 x 193.1 x 196.9, 289); BMW 3 Series G20 (471.3 x 182.7 x 144, 285.1); 5 Series G60 (506 x 190 x 151.5, 299.5); X5 G05 (492.2 x 200.4 x 174.5, 297.5); Porsche 911 (992) (451.9 x 185.2 x 129.8, 245); Cayenne 9YA (493 x 198.3 x 169.8, 289.5); Audi A6 C8 (493.3 x 188.6 x 145.7, 292.4); Q7 4M (506.3 x 197 x 174.1, 299.5); Lamborghini Huracán (445.9 x 192.4 x 116.5, 262); Urus (511.2 x 201.6 x 163.8, 300.3); Ferrari Roma (465.6 x 197.4 x 130.1, 267); Toyota Camry XV80 (491.5 x 183.9 x 144.5, 282.5); RAV4 XA50 (460 x 185.5 x 168.5, 269); Hyundai Tucson NX4 (450 x 186.5 x 165, 268); Ford F-150 SuperCrew 5.5 ft (589.3 x 202.9 x 191.5, 369.3). Each body is lofted in 3D: its side outline traced from the model's true-scale side photo and its cross-section from its front photo, scaled to its length, width and height; axles placed by the wheelbase. Window line, window ends and tyre size read off the photos; rounded corners in plan, B-pillars, mirrors, lamps, rims and paint display","carsized.com model pages, side and front photos (read in Chrome)"],
      ["Truck and bus","single-unit truck 8.0 x 30 ft (SU) and city bus 8.5 x 40 ft (BUS-40); heights and shapes display","AASHTO Green Book (2004) design vehicles, as listed by Chester County Planning Commission"],
      ["Ground grid","lines every 20 ft, heavier every 100 ft: a scale aid, not a survey grid",""],
      ["Colors and line work","member-type colors, edge lines and name tags are display choices; the grid marks at the office building (A to D, 1 to 8) follow its source","FEMA P-751 (2009) Ch. 7"]]}
};

/* ---------------- 3D scene (v4: true scale, 1 unit = 1 ft; every dimension from MODEL_SOURCES) ---------------- */
let renderer,scene,camera,controls,pickables=[],matCache={},tween=null,terrain=null,belowGrade=[],sky=null;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const css=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const IN=1/12, D2R=Math.PI/180;

function init(){
  const canvas=document.getElementById('c');
  try{renderer=new THREE.WebGLRenderer({canvas,antialias:true})}catch(e){document.getElementById('fallback').hidden=false;return}
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  scene=new THREE.Scene();
  camera=new THREE.PerspectiveCamera(38,1,1,6000);
  camera.position.set(-640,410,880);
  controls=new THREE.OrbitControls(camera,canvas);
  controls.enableDamping=true; controls.maxPolarAngle=Math.PI*0.495; controls.minDistance=8; controls.maxDistance=2600;
  controls.target.set(30,30,280);
  scene.add(new THREE.HemisphereLight(0xf3f6fa,0x8a8474,0.5));
  /* a weak second light from the south-east, so faces turned away from the sun keep their shape */
  const fill=new THREE.DirectionalLight(0xdfe8f5,0.17); fill.position.set(420,260,520); scene.add(fill);
  sky=new THREE.CanvasTexture(document.createElement('canvas'));
  const sun=new THREE.DirectionalLight(0xfff7ea,0.6); sun.position.set(-300,600,-200); sun.castShadow=true;
  sun.shadow.mapSize.set(4096,4096); sun.shadow.normalBias=0.4; /* a road laid on a deck sits a few inches above its slab: without the bias it speckles */ Object.assign(sun.shadow.camera,{left:-650,right:650,top:650,bottom:-650,near:50,far:1600});
  sun.target.position.set(60,0,150); scene.add(sun.target); scene.add(sun);
  build(); applyTheme(); resize();
  addEventListener('resize',resize);
  new MutationObserver(applyTheme).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change',applyTheme);
  setupPicking(canvas); loop();
}
function resize(){
  const r=renderer.domElement.parentElement.getBoundingClientRect();
  renderer.setSize(r.width,r.height,false); camera.aspect=r.width/Math.max(r.height,1); camera.updateProjectionMatrix();
  /* on a narrow stage the legend needs the whole bottom edge, so the hint steps aside */
  document.documentElement.classList.toggle('tight',r.width<900);
  /* name tags keep one size on screen; on a narrow stage they shrink so they still fit */
  const k=Math.max(.6,Math.min(1,camera.aspect/1.25)); LABELS.forEach(l=>{ if(l.fixed){ l.k=k; l.fit() } });
}
/* members whose top sits flush with the slab or deck they support (beams, joints, transfer girders, the transfer slab zone)
   are pushed slightly back in depth, so the slab's face wins where the two are coplanar instead of the two flickering */
const FLUSH_BELOW=new Set(['beam','joint','xfer','flat']);
/* Member type of each material, for the "Member type" colors. A key may name its type after a dot ('park.col'): the part
   before the dot is the member group or structure (coverage, risk and selection follow it), the part after is the type. */
const KINDS=[['col','Columns'],['beam','Beams and girders'],['slab','Slabs and decks'],['wall','Walls and cores'],['fdn','Foundations'],['xfer','Transfer girders'],['guard','Guards']];
const KIND={footing:'fdn',rmat:'fdn',column:'col',joint:'col',beam:'beam',retail:'beam',xfer:'xfer',oneway:'slab',flat:'slab',rslab:'slab',rcant:'slab',pgdeck:'slab',wall:'wall',rshear:'wall',rwall:'wall',construction:'guard',park:'slab',bridge:'slab',rcb:'slab'};
const baseOf=k=>k.split('.')[0], kindOf=k=>k.split('.')[1]||KIND[k];
/* Where two members share a plane (a slab edge on a column face, a wall top under a roof slab) the two colors would
   flicker. Each member type gets its own small push back in depth, so the same one always wins: slab, then beam,
   column, wall, foundation, and the ground last. Faces also sit a little behind their own edge lines. */
const DEPTH={guard:0,slab:1,beam:2,xfer:3,col:5,wall:7,fdn:8}; /* a flush member (FLUSH_BELOW) sits half a step further back */
function mat(key){ if(!matCache[key]){ const b=baseOf(key), o={roughness:.85,metalness:0};
  if(b in KIND){ const d=DEPTH[kindOf(key)]+(FLUSH_BELOW.has(b)?0.5:0); if(d) Object.assign(o,{polygonOffset:true,polygonOffsetFactor:d*0.5,polygonOffsetUnits:d*2}) }
  matCache[key]=new THREE.MeshStandardMaterial(o); } return matCache[key]; }
function tagMesh(m,tag,below){ m.castShadow=true; m.receiveShadow=true; if(tag){m.userData=tag; pickables.push(m)} if(below){ belowGrade.push(m); m.visible=false } scene.add(m); return m; }
/* Edge lines: every structural member is outlined, as on a drawing. Thin secondary pieces (joists, rails) are left out
   so the lines stay readable. All edges go into one buffer, built once at the end of build(). */
const INK=[], INKB=[], _c=new Float32Array(24), _v=new THREE.Vector3(); let ink=INK; /* INKB: edges of below-grade members */
const BOX_E=[0,1,1,3,3,2,2,0,4,5,5,7,7,6,6,4,0,4,1,5,2,6,3,7];
const inked=k=>{const b=baseOf(k); return (b in KIND)&&kindOf(k)!=='guard'};
function inkBox(M,w,h,d){
  const a=[w,h,d].sort((p,q)=>p-q); if(a[0]<0.75&&a[1]<1.5) return;
  for(let i=0;i<8;i++){ _v.set(i&1?.5:-.5,i&2?.5:-.5,i&4?.5:-.5).applyMatrix4(M); _c[i*3]=_v.x; _c[i*3+1]=_v.y; _c[i*3+2]=_v.z }
  for(const i of BOX_E) ink.push(_c[i*3],_c[i*3+1],_c[i*3+2]);
}
function inkGeo(g,M){ const e=new THREE.EdgesGeometry(g,25), p=e.attributes.position;
  for(let i=0;i<p.count;i++){ _v.fromBufferAttribute(p,i); if(M) _v.applyMatrix4(M); ink.push(_v.x,_v.y,_v.z) } e.dispose(); }
function inkMesh(m){ m.updateMatrix(); inkGeo(m.geometry,m.matrix) }
function inkCyl(M,seg){ for(const y of [-.5,.5]) for(let i=0;i<seg;i++) for(const j of [i,i+1]){ const a=j/seg*Math.PI*2; _v.set(.5*Math.cos(a),y,.5*Math.sin(a)).applyMatrix4(M); ink.push(_v.x,_v.y,_v.z) } }
let inkLines=null, inkBelow=null;
function buildInk(){
  /* far away the lines thin out, so a distant building reads as its colors and does not shimmer when the view turns */
  const m=new THREE.LineBasicMaterial({transparent:true,opacity:.5});
  m.onBeforeCompile=sh=>{ sh.fragmentShader=sh.fragmentShader.replace('#include <fog_fragment>','#include <fog_fragment>\n#ifdef USE_FOG\n\tgl_FragColor.a *= mix( 1.0, 0.22, smoothstep( 380.0, 1250.0, fogDepth ) );\n#endif') };
  const mk=a=>{ const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(a,3)); const l=new THREE.LineSegments(g,m); scene.add(l); return l };
  inkLines=mk(INK); inkBelow=mk(INKB); inkBelow.visible=false;
}
/* single box: x,z = centre in plan, y0 = bottom; ry = rotation about vertical (rad) */
const _o=new THREE.Object3D();
function box(w,h,d,x,y0,z,mkey,tag,ry=0,below=false){
  const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(mkey)); m.position.set(x,y0+h/2,z); m.rotation.y=ry;
  if(inked(mkey)){ ink=below?INKB:INK; _o.position.copy(m.position); _o.rotation.set(0,ry,0); _o.scale.set(w,h,d); _o.updateMatrix(); inkBox(_o.matrix,w,h,d); ink=INK }
  return tagMesh(m,tag,below);
}
/* many boxes in one instanced mesh: items {x,yc,z,w,h,d,ry,rx} (yc = centre) */
function boxes(items,mkey,tag,below=false){
  if(!items.length) return null;
  const m=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),mat(mkey),items.length), on=inked(mkey); ink=below?INKB:INK;
  items.forEach((b,i)=>{_o.position.set(b.x,b.yc,b.z); _o.rotation.set(b.rx||0,b.ry||0,0); _o.scale.set(b.w,b.h,b.d); _o.updateMatrix(); m.setMatrixAt(i,_o.matrix); if(on) inkBox(_o.matrix,b.w,b.h,b.d)}); ink=INK;
  return tagMesh(m,tag,below);
}
function cyls(items,mkey,tag,below=false,seg=24){
  if(!items.length) return null;
  const m=new THREE.InstancedMesh(new THREE.CylinderGeometry(0.5,0.5,1,seg),mat(mkey),items.length), on=inked(mkey); ink=below?INKB:INK;
  items.forEach((c,i)=>{_o.position.set(c.x,c.yc,c.z); _o.rotation.set(c.rx||0,0,c.rz||0); _o.scale.set(c.dia,c.h,c.dia); _o.updateMatrix(); m.setMatrixAt(i,_o.matrix); if(on) inkCyl(_o.matrix,seg)}); ink=INK;
  return tagMesh(m,tag,below);
}
/* plan polygon slab: pts [[x,z]...] world, top at yTop, thickness t */
function slab(pts,yTop,t,mkey,tag){
  const s=new THREE.Shape(); pts.forEach((p,i)=>i?s.lineTo(p[0],-p[1]):s.moveTo(p[0],-p[1]));
  const g=new THREE.ExtrudeGeometry(s,{depth:t,bevelEnabled:false}); g.rotateX(-Math.PI/2); g.translate(0,yTop-t,0);
  if(inked(mkey)) inkGeo(g);
  return tagMesh(new THREE.Mesh(g,mat(mkey)),tag);
}
/* profile (s,y) extruded along a horizontal axis: profile in local (s = along axis 'u', y up), width w across, centred at (x,z), axis angle ang */
function profileExtrude(prof,w,x,z,ang,mkey,tag,below=false){
  const s=new THREE.Shape(); prof.forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));
  const g=new THREE.ExtrudeGeometry(s,{depth:w,bevelEnabled:false}); g.translate(0,0,-w/2);
  const m=new THREE.Mesh(g,mat(mkey)); m.position.set(x,0,z); m.rotation.y=ang; if(inked(mkey)){ ink=below?INKB:INK; inkMesh(m); ink=INK } return tagMesh(m,tag,below);
}
const T=(s,p)=>({s,p});

/* ===== Terrain (town at EL 0; valley for the bridge) =====
   The south bank sits as far from bearings N3 and N4 of railway bridge KW51 as the north bank from N1 and N2 (7.53 ft). */
const VAL={zTopN:291.0, zToeN:349.31, zToeS:592.30, zTopS:650.61, floor:-29.155};
function groundY(z){
  if(z<=VAL.zTopN||z>=VAL.zTopS) return 0;
  if(z<VAL.zToeN) return -(z-VAL.zTopN)/2;
  if(z>VAL.zToeS) return -(VAL.zTopS-z)/2;
  return VAL.floor;
}
/* the ground is a drawing sheet: one 100 ft tile, lines every 20 ft, heavier on the 100 ft lines */
let sheet=null;
function paintSheet(){
  const S=512, c=sheet.image, g=c.getContext('2d'); c.width=c.height=S;
  g.fillStyle=css('--ground'); g.fillRect(0,0,S,S);
  g.strokeStyle=css('--grid'); g.lineWidth=2; g.beginPath();
  for(let i=1;i<5;i++){const q=i*S/5; g.moveTo(q,0); g.lineTo(q,S); g.moveTo(0,q); g.lineTo(S,q)} g.stroke();
  g.strokeStyle=css('--gridMajor'); g.lineWidth=6; g.strokeRect(0,0,S,S);
  sheet.needsUpdate=true;
}
/* five flat strips across the site: town, north bank, valley floor, south bank, far side. They run well past the fog
   (far = 3600 ft), so the ground has no visible end from any view. */
function buildTerrain(){
  /* the strips that the canal under the concrete girder bridge passes through leave its width open (see CUT) */
  const X0=-4200, X1=4400, rows=[[-4200,VAL.zTopN,1,1],[VAL.zTopN,VAL.zToeN,0.84,1],[VAL.zToeN,VAL.zToeS,0.93],[VAL.zToeS,VAL.zTopS,0.84],[VAL.zTopS,4600,1]];
  const pos=[],uv=[],col=[];
  rows.forEach(([z0,z1,f,cut])=>{ const y0=groundY(z0), y1=groundY(z1);
    const pieces=cut?[[()=>X0,z=>CUT.xc(z)-CUT.out],[z=>CUT.xc(z)+CUT.out,()=>X1]]:[[()=>X0,()=>X1]];
    pieces.forEach(([a,b])=>[[a(z0),y0,z0],[a(z1),y1,z1],[b(z1),y1,z1],[a(z0),y0,z0],[b(z1),y1,z1],[b(z0),y0,z0]].forEach(([x,y,z])=>{ pos.push(x,y,z); uv.push((x-80)/100,-z/100); col.push(f,f,f) })) });
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2)); g.setAttribute('color',new THREE.Float32BufferAttribute(col,3)); g.computeVertexNormals();
  sheet=new THREE.CanvasTexture(document.createElement('canvas')); sheet.wrapS=sheet.wrapT=THREE.RepeatWrapping; sheet.anisotropy=renderer.capabilities.getMaxAnisotropy();
  /* the ground is pushed back in depth so the faces that sit exactly on it (ground-floor slabs, beams and joints at EL 0) never flicker against it */
  terrain=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:sheet,roughness:1,metalness:0,transparent:false,opacity:1,vertexColors:true,polygonOffset:true,polygonOffsetFactor:6,polygonOffsetUnits:24}));
  terrain.receiveShadow=true; scene.add(terrain);
}
function strip(x0,x1,z0,z1,mkey,y=0.03){const m=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,z1-z0),mat(mkey));m.rotation.x=-Math.PI/2;m.position.set((x0+x1)/2,y,(z0+z1)/2);m.receiveShadow=true;scene.add(m);return m}
/* MUTCD 3A.05/3B: broken line 10 ft segments, 30 ft gaps; normal line width 4 to 6 in (4 in used) */
function dashedZ(x,z0,z1,mkey,y=0.05){const L=[];for(let z=z0;z+10<=z1;z+=40)L.push({x,yc:y,z:z+5,w:4*IN,h:0.01,d:10});boxes(L,mkey,null)}
function dashedX(z,x0,x1,mkey,y=0.05){const L=[];for(let x=x0;x+10<=x1;x+=40)L.push({x:x+5,yc:y,z,w:10,h:0.01,d:4*IN});boxes(L,mkey,null)}
function solidZ(x,z0,z1,mkey,y=0.05){box(4*IN,0.01,z1-z0,x,y,(z0+z1)/2,mkey,null)}
function solidX(z,x0,x1,mkey,y=0.05){box(x1-x0,0.01,4*IN,(x0+x1)/2,y,z,mkey,null)}

/* ===== People: mean US adult height, men 68.9 in, women 63.5 in (NCHS 3(50), 2021-2023); shoulder breadth 20.1 / 17.9 in (FAA HFDS App. B) ===== */
const PEOPLE=[];
function person(x,y,z,sex){PEOPLE.push({x,y,z,sex})}
function buildPeople(){
  const body=[],head=[];
  PEOPLE.forEach(p=>{const H=p.sex==='m'?68.9*IN:63.5*IN, S=p.sex==='m'?20.1*IN:17.9*IN;
    const hh=0.13*H; /* head: display proportion only */
    body.push({x:p.x,yc:p.y+(H-hh)/2,z:p.z,dia:S,h:H-hh}); head.push({x:p.x,yc:p.y+H-hh/2,z:p.z,dia:hh*0.85,h:hh});});
  cyls(body,'people',null,false,10); cyls(head,'people',null,false,10);
}
/* ===== Vehicles: eighteen real passenger cars, and a single-unit truck and a city bus at the plan sizes of AASHTO design
   vehicles SU (8.0 x 30 ft) and BUS-40 (8.5 x 40 ft). Each vehicle is drawn in its own frame: l along its length (front
   at +L/2), w across it, y up from the road. ===== */
/* the cars: length, width, height and wheelbase as specified for each model. st: stations along the car, front to back,
   [l, underside, bottom of the side (over the wheel arches), top], traced from the model's true-scale side photo and
   scaled to its length and height; hw: [height, half-width] traced from its front photo; belt: the window line; la, lc:
   where the windows start and end; bp: four doors, so a B-pillar; axles placed by the wheelbase, tyres as large as in
   the photo (see MODEL_SOURCES, site). */
const VEH={
  p911:{L:14.826,W:6.076,whs:[2.39,2.54],ax:[4.22,-3.82],lampF:1.72,lampR:2.35,belt:2.85,la:2.4,lc:-3.51,bp:0,brand:'porsche', /* Porsche 911 (992) Coupe 2019 */
    st:[[7.413,1.534,1.534,1.565],[6.994,0.669,0.669,2.025],[6.575,0.558,0.558,2.212],[6.155,0.528,0.528,2.426],[5.736,0.439,0.439,2.664],[5.552,0.492,0.492,2.698],[5.45,0.499,1.704,2.717],[5.317,0.499,1.949,2.741],[5.16,0.499,2.138,2.763],[4.898,0.499,2.342,2.792],[4.727,0.499,2.427,2.81],[4.479,0.499,2.503,2.882],[4.215,0.499,2.529,2.933],[4.09,0.499,2.523,2.963],[3.752,0.499,2.446,3.001],[3.704,0.499,2.427,3.007],[3.415,0.499,2.263,3.044],[3.271,0.499,2.138,3.058],[3.077,0.499,1.893,3.082],[2.981,0.499,1.705,3.094],[2.879,0.499,0.499,3.105],[2.739,0.499,0.499,3.112],[2.402,0.49,0.49,3.24],[2.064,0.499,0.499,3.432],[1.726,0.499,0.499,3.611],[1.389,0.499,0.499,3.768],[1.051,0.499,0.499,3.939],[0.713,0.499,0.499,4.088],[0.376,0.499,0.499,4.19],[0.038,0.507,0.507,4.229],[-0.299,0.507,0.507,4.25],[-0.637,0.507,0.507,4.259],[-0.975,0.507,0.507,4.25],[-1.312,0.507,0.507,4.229],[-1.65,0.499,0.499,4.19],[-1.988,0.49,0.49,4.139],[-2.325,0.499,0.499,4.088],[-2.398,0.499,1.288,4.068],[-2.506,0.499,1.816,4.038],[-2.663,0.499,2.1,3.998],[-2.815,0.499,2.279,3.964],[-3.001,0.499,2.436,3.917],[-3.277,0.499,2.588,3.843],[-3.338,0.499,2.612,3.828],[-3.507,0.499,2.661,3.781],[-3.676,0.499,2.689,3.73],[-3.823,0.499,2.697,3.687],[-4.06,0.499,2.677,3.632],[-4.368,0.499,2.588,3.557],[-4.479,0.499,2.537,3.53],[-4.83,0.499,2.28,3.435],[-4.898,0.499,2.207,3.419],[-5.139,0.499,1.817,3.364],[-5.247,0.499,1.303,3.338],[-5.317,0.499,0.499,3.321],[-5.736,0.708,0.708,3.201],[-6.155,0.767,0.767,3.082],[-6.575,0.827,0.827,2.933],[-6.994,0.9,0.9,2.702],[-7.413,1.445,1.445,1.488]],
    hw:[[0,2.504],[0.087,2.933],[0.348,3.038],[0.608,3.038],[0.869,3.038],[1.13,3.038],[1.391,3.038],[1.651,3.038],[1.912,3.038],[2.173,3.038],[2.433,3.038],[2.694,2.939],[2.955,2.511],[3.216,2.93],[3.476,2.351],[3.737,1.913],[3.998,1.743],[4.259,1.324]]},
  cayenne:{L:16.175,W:6.506,whs:[2.79,2.79],ax:[4.76,-4.74],lampF:2.95,lampR:3.55,belt:3.79,la:3.16,lc:-5.54,bp:1,brand:'porsche', /* Porsche Cayenne (9YA) 2023 */
    st:[[8.087,1.756,1.756,1.769],[7.625,1.327,1.327,3.245],[7.162,1.082,1.082,3.513],[6.699,0.864,0.864,3.658],[6.316,0.785,0.785,3.738],[6.237,0.831,1.883,3.753],[6.197,0.831,1.99,3.76],[5.859,0.831,2.496,3.813],[5.774,0.831,2.575,3.825],[5.352,0.831,2.835,3.872],[5.311,0.831,2.851,3.876],[4.849,0.831,2.951,3.915],[4.755,0.831,2.954,3.93],[4.459,0.831,2.925,3.976],[4.158,0.831,2.835,4.012],[4.087,0.831,2.803,4.021],[3.716,0.831,2.557,4.06],[3.652,0.831,2.497,4.067],[3.344,0.831,2.059,4.099],[3.314,0.831,1.992,4.098],[3.195,0.831,1.422,4.094],[3.159,0.831,0.831,4.093],[2.973,0.82,0.82,4.121],[2.601,0.82,0.82,4.361],[2.23,0.82,0.82,4.584],[1.859,0.82,0.82,4.812],[1.487,0.82,0.82,5.024],[1.116,0.82,0.82,5.219],[0.744,0.831,0.831,5.376],[0.373,0.831,0.831,5.47],[0.001,0.831,0.831,5.51],[-0.37,0.842,0.842,5.537],[-0.742,0.831,0.831,5.56],[-1.113,0.831,0.831,5.56],[-1.485,0.831,0.831,5.571],[-1.856,0.814,0.814,5.56],[-2.228,0.803,0.803,5.56],[-2.599,0.842,0.842,5.537],[-2.971,0.842,0.842,5.521],[-3.182,0.831,0.831,5.508],[-3.301,0.831,1.99,5.501],[-3.342,0.831,2.081,5.498],[-3.639,0.831,2.496,5.481],[-3.713,0.831,2.566,5.476],[-4.085,0.831,2.808,5.448],[-4.146,0.831,2.835,5.441],[-4.456,0.831,2.927,5.409],[-4.743,0.831,2.954,5.371],[-4.849,0.831,2.95,5.353],[-5.311,0.831,2.847,5.303],[-5.34,0.831,2.835,5.3],[-5.543,0.831,2.733,5.275],[-5.774,0.831,2.565,5.253],[-5.846,0.831,2.497,5.246],[-6.185,0.831,1.989,4.841],[-6.237,0.831,1.843,4.729],[-6.303,0.855,1.424,4.69],[-6.699,0.937,0.937,4.45],[-7.162,0.987,0.987,4.16],[-7.625,1.11,1.11,3.903],[-8.087,1.45,1.45,2.644]],
    hw:[[0,2.909],[0.114,3.253],[0.455,3.253],[0.796,3.253],[1.137,3.253],[1.478,3.253],[1.819,3.253],[2.16,3.253],[2.501,3.253],[2.842,3.253],[3.183,3.253],[3.524,3.253],[3.865,3.189],[4.207,3.253],[4.548,3.128],[4.889,2.369],[5.23,2.182],[5.571,1.822]]},
  eclass:{L:16.237,W:6.168,whs:[2.53,2.53],ax:[5.47,-4.25],lampF:2.44,lampR:2.76,belt:3.2,la:3.32,lc:-4.05,bp:1,brand:'std', /* Mercedes-Benz E-Class (W214) Sedan 2023 */
    st:[[8.118,0.815,0.815,1.261],[7.662,0.694,0.694,2.739],[7.207,0.636,0.636,2.921],[6.885,0.704,1.299,3.014],[6.777,0.704,1.81,3.037],[6.751,0.704,1.868,3.042],[6.47,0.704,2.269,3.116],[6.295,0.704,2.417,3.153],[6.01,0.704,2.576,3.204],[5.839,0.704,2.634,3.225],[5.468,0.704,2.684,3.28],[5.397,0.704,2.682,3.293],[5.019,0.704,2.611,3.346],[4.925,0.704,2.576,3.36],[4.641,0.704,2.418,3.394],[4.465,0.704,2.268,3.412],[4.263,0.704,2.013,3.437],[4.158,0.704,1.809,3.443],[4.05,0.698,1.286,3.45],[3.885,0.656,0.656,3.466],[3.507,0.656,0.656,3.486],[3.318,0.665,0.665,3.495],[3.129,0.665,0.665,3.505],[2.751,0.675,0.675,3.678],[2.373,0.675,0.675,3.9],[1.995,0.685,0.685,4.122],[1.617,0.694,0.694,4.324],[1.238,0.694,0.694,4.513],[0.86,0.694,0.694,4.657],[0.482,0.704,0.704,4.715],[0.104,0.704,0.704,4.754],[-0.274,0.704,0.704,4.787],[-0.652,0.704,0.704,4.797],[-1.03,0.704,0.704,4.816],[-1.408,0.704,0.704,4.816],[-1.786,0.704,0.704,4.807],[-2.164,0.704,0.704,4.787],[-2.542,0.704,0.704,4.744],[-2.829,0.704,0.704,4.71],[-2.92,0.704,1.765,4.696],[-2.937,0.704,1.808,4.692],[-3.244,0.704,2.268,4.626],[-3.298,0.704,2.319,4.614],[-3.676,0.704,2.564,4.503],[-3.704,0.704,2.576,4.494],[-4.054,0.704,2.67,4.373],[-4.247,0.704,2.684,4.299],[-4.471,0.704,2.666,4.233],[-4.789,0.704,2.576,4.119],[-4.927,0.704,2.51,4.069],[-5.249,0.704,2.269,3.954],[-5.383,0.704,2.114,3.9],[-5.557,0.704,1.808,3.823],[-5.665,0.73,0.73,3.777],[-5.839,0.815,0.815,3.707],[-6.295,0.897,0.897,3.625],[-6.751,0.988,0.988,3.548],[-7.207,1.07,1.07,3.514],[-7.662,1.138,1.138,3.115],[-8.118,1.412,1.412,1.473]],
    hw:[[0,0.112],[0.098,3.066],[0.393,3.084],[0.688,3.084],[0.983,3.084],[1.278,3.084],[1.573,3.084],[1.868,3.084],[2.162,3.084],[2.457,3.084],[2.752,3.084],[3.047,2.89],[3.342,2.583],[3.637,3.019],[3.932,2.752],[4.227,2.101],[4.521,1.909],[4.816,1.605]]},
  sclass:{L:16.991,W:6.411,whs:[2.66,2.66],ax:[5.78,-4.41],lampF:2.46,lampR:2.67,belt:3.3,la:3.68,lc:-4.25,bp:1,brand:'std', /* Mercedes-Benz S-Class (W223) Sedan 2020 */
    st:[[8.496,1.599,1.599,1.629],[8.02,0.745,0.745,2.764],[7.545,0.573,0.573,2.932],[7.273,0.671,1.367,3.199],[7.16,0.671,1.899,3.12],[7.069,0.671,2.082,3.055],[6.837,0.671,2.382,3.104],[6.593,0.671,2.579,3.144],[6.354,0.671,2.705,3.184],[6.118,0.671,2.78,3.223],[5.785,0.671,2.818,3.266],[5.666,0.671,2.813,3.282],[5.269,0.671,2.726,3.332],[5.215,0.671,2.705,3.341],[4.873,0.671,2.506,3.386],[4.732,0.671,2.382,3.4],[4.476,0.671,2.039,3.426],[4.409,0.671,1.898,3.429],[4.296,0.671,0.671,3.435],[4.08,0.592,0.592,3.455],[3.683,0.592,0.592,3.485],[3.287,0.622,0.622,3.534],[2.89,0.642,0.642,3.776],[2.494,0.652,0.652,4.008],[2.097,0.661,0.661,4.24],[1.701,0.661,0.661,4.437],[1.304,0.671,0.671,4.63],[0.908,0.671,0.671,4.758],[0.511,0.681,0.681,4.832],[0.115,0.681,0.681,4.872],[-0.282,0.691,0.691,4.901],[-0.678,0.691,0.691,4.921],[-1.075,0.691,0.691,4.931],[-1.471,0.691,0.691,4.921],[-1.868,0.661,0.661,4.911],[-2.264,0.681,0.681,4.892],[-2.661,0.661,0.661,4.842],[-2.917,0.671,1.354,4.81],[-3.03,0.671,1.899,4.784],[-3.057,0.671,1.96,4.778],[-3.353,0.671,2.382,4.714],[-3.454,0.671,2.474,4.689],[-3.836,0.671,2.705,4.557],[-3.85,0.671,2.71,4.551],[-4.247,0.671,2.809,4.388],[-4.406,0.671,2.818,4.327],[-4.691,0.671,2.79,4.22],[-4.975,0.671,2.705,4.107],[-5.166,0.671,2.609,4.028],[-5.458,0.671,2.382,3.918],[-5.642,0.671,2.158,3.845],[-5.781,0.671,1.899,3.816],[-5.894,0.678,1.355,3.794],[-6.118,0.785,0.785,3.766],[-6.593,0.874,0.874,3.707],[-7.069,0.963,0.963,3.623],[-7.545,1.056,1.056,3.563],[-8.02,1.125,1.125,3.021],[-8.496,1.308,1.308,1.387]],
    hw:[[0,0.061],[0.101,3.124],[0.403,3.205],[0.704,3.205],[1.006,3.205],[1.308,3.205],[1.61,3.205],[1.912,3.205],[2.214,3.205],[2.516,3.205],[2.818,3.205],[3.12,2.956],[3.422,2.714],[3.723,2.875],[4.025,2.711],[4.327,2.159],[4.629,1.934],[4.931,1.581]]},
  gle:{L:16.155,W:6.388,whs:[2.92,2.92],ax:[5.12,-4.71],lampF:3.07,lampR:3.54,belt:4.07,la:2.67,lc:-6.94,bp:1,brand:'std', /* Mercedes-Benz GLE (V167) 2019 */
    st:[[8.077,1.292,1.292,1.406],[7.62,1.071,1.071,3.37],[7.164,0.972,0.972,3.538],[6.753,0.861,0.861,3.654],[6.707,0.856,1.846,3.666],[6.628,0.855,2.089,3.684],[6.273,0.855,2.619,3.755],[6.25,0.855,2.642,3.759],[5.793,0.855,2.952,3.835],[5.742,0.855,2.974,3.841],[5.336,0.855,3.084,3.893],[5.116,0.855,3.098,3.927],[4.921,0.855,3.087,3.957],[4.545,0.855,2.996,3.992],[4.49,0.855,2.974,4.002],[4.169,0.855,2.797,4.045],[3.958,0.855,2.619,4.066],[3.794,0.855,2.427,4.097],[3.604,0.855,2.089,4.086],[3.479,0.855,0.855,4.105],[3.418,0.855,0.855,4.114],[3.042,0.844,0.844,4.295],[2.666,0.832,0.832,4.551],[2.291,0.832,0.832,4.789],[1.915,0.832,0.832,5.028],[1.539,0.844,0.844,5.249],[1.163,0.844,0.844,5.418],[0.788,0.855,0.855,5.592],[0.412,0.855,0.855,5.703],[0.036,0.867,0.867,5.761],[-0.34,0.867,0.867,5.785],[-0.715,0.873,0.873,5.796],[-1.091,0.873,0.873,5.802],[-1.467,0.885,0.885,5.814],[-1.843,0.896,0.896,5.814],[-2.219,0.896,0.896,5.802],[-2.594,0.902,0.902,5.802],[-2.97,0.855,0.855,5.796],[-3.073,0.855,0.855,5.79],[-3.198,0.855,2.088,5.782],[-3.346,0.855,2.366,5.773],[-3.553,0.855,2.619,5.772],[-3.722,0.855,2.766,5.761],[-4.084,0.855,2.974,5.733],[-4.097,0.855,2.979,5.732],[-4.473,0.855,3.081,5.703],[-4.71,0.855,3.098,5.676],[-4.879,0.855,3.09,5.645],[-5.336,0.855,2.974,5.488],[-5.337,0.855,2.974,5.487],[-5.793,0.855,2.689,5.406],[-5.868,0.855,2.619,5.393],[-6.222,0.855,2.089,5.33],[-6.25,0.855,2.017,5.324],[-6.347,0.855,1.477,5.156],[-6.707,1.024,1.024,4.702],[-6.935,1.082,1.082,4.469],[-7.164,1.135,1.135,4.265],[-7.62,1.292,1.292,3.894],[-8.077,1.995,1.995,2.672]],
    hw:[[0,0.035],[0.116,3.194],[0.465,3.194],[0.814,3.194],[1.163,3.194],[1.512,3.194],[1.86,3.194],[2.209,3.194],[2.558,3.194],[2.907,3.194],[3.256,3.194],[3.604,3.09],[3.953,2.799],[4.302,3.016],[4.651,2.799],[5,2.283],[5.349,2.09],[5.697,1.806],[5.814,1.666]]},
  gclass:{L:15.804,W:6.335,whs:[2.84,2.84],ax:[4.88,-4.6],lampF:2.16,lampR:4.68,belt:3.87,la:2.57,lc:-6.99,bp:1,brand:'std', /* Mercedes-Benz G-Class (W463) 2018 */
    st:[[7.902,2.192,2.192,2.296],[7.445,1.52,1.52,2.457],[6.988,1.242,1.242,3.789],[6.531,1.242,1.242,3.945],[6.471,1.242,1.242,3.955],[6.35,1.242,2.03,3.975],[6.074,1.242,2.473,4.003],[6.005,1.242,2.547,4.013],[5.617,1.242,2.832,4.054],[5.488,1.242,2.892,4.065],[5.16,1.242,2.989,4.093],[4.879,1.242,3.014,4.121],[4.74,1.242,3.007,4.126],[4.377,1.242,2.932,4.158],[4.27,1.242,2.893,4.162],[4.015,1.242,2.759,4.19],[3.753,1.242,2.547,4.202],[3.653,1.242,2.437,4.21],[3.408,1.242,2.031,4.223],[3.29,1.242,1.524,4.236],[3.287,1.241,1.451,4.236],[2.928,1.183,1.183,4.248],[2.565,1.203,1.203,4.527],[2.203,1.235,1.235,5.115],[1.841,1.235,1.235,5.703],[1.478,1.235,1.235,6.234],[1.116,1.235,1.235,6.305],[0.753,1.235,1.235,6.35],[0.391,1.242,1.242,6.376],[0.029,1.242,1.242,6.408],[-0.334,1.242,1.242,6.428],[-0.696,1.242,1.242,6.441],[-1.059,1.242,1.242,6.447],[-1.421,1.242,1.242,6.46],[-1.783,1.254,1.254,6.46],[-2.146,1.254,1.254,6.46],[-2.508,1.235,1.235,6.46],[-2.871,1.242,1.242,6.46],[-3.011,1.242,1.449,6.46],[-3.132,1.242,2.031,6.46],[-3.233,1.242,2.233,6.46],[-3.477,1.242,2.547,6.46],[-3.595,1.242,2.654,6.46],[-3.958,1.242,2.877,6.46],[-3.994,1.242,2.893,6.46],[-4.32,1.242,2.988,6.46],[-4.603,1.242,3.014,6.447],[-4.703,1.242,3.01,6.447],[-5.16,1.242,2.913,6.441],[-5.212,1.242,2.892,6.438],[-5.617,1.242,2.649,6.428],[-5.729,1.242,2.547,6.424],[-6.074,1.242,2.03,6.421],[-6.195,1.242,1.242,6.411],[-6.531,1.429,1.429,6.376],[-6.988,1.436,1.436,5.296],[-7.445,1.507,1.507,5.031],[-7.902,3.854,3.854,4.087]],
    hw:[[0,2.782],[0.132,3.168],[0.527,3.168],[0.923,3.168],[1.318,3.168],[1.714,3.168],[2.109,3.168],[2.505,3.168],[2.9,3.168],[3.296,3.168],[3.691,3.162],[4.087,3.021],[4.482,2.84],[4.878,3.168],[5.273,2.685],[5.669,2.598],[6.064,2.504],[6.46,2.284]]},
  bmw3:{L:15.463,W:5.994,whs:[2.44,2.44],ax:[5.13,-4.22],lampF:2.22,lampR:3.09,belt:3.16,la:2.97,lc:-4.49,bp:1,brand:'std', /* BMW 3 Series (G20) Sedan 2022 */
    st:[[7.731,1.399,1.399,1.453],[7.3,0.587,0.587,2.515],[6.868,0.558,0.558,2.729],[6.495,0.56,0.56,2.861],[6.436,0.577,1.615,2.88],[6.391,0.577,1.741,2.895],[6.095,0.577,2.184,2.987],[6.005,0.577,2.266,3.012],[5.652,0.577,2.48,3.077],[5.573,0.577,2.51,3.093],[5.141,0.577,2.583,3.164],[5.13,0.577,2.583,3.166],[4.778,0.577,2.537,3.216],[4.608,0.577,2.48,3.242],[4.416,0.577,2.382,3.263],[4.165,0.577,2.184,3.282],[4.054,0.577,2.058,3.296],[3.869,0.577,1.741,3.315],[3.765,0.577,0.577,3.321],[3.692,0.577,0.577,3.325],[3.33,0.525,0.525,3.358],[2.968,0.539,0.539,3.405],[2.606,0.549,0.549,3.519],[2.245,0.558,0.558,3.74],[1.883,0.567,0.567,3.953],[1.521,0.567,0.567,4.157],[1.159,0.577,0.577,4.351],[0.797,0.577,0.577,4.512],[0.435,0.577,0.577,4.601],[0.073,0.577,0.577,4.663],[-0.289,0.577,0.577,4.696],[-0.65,0.577,0.577,4.715],[-1.012,0.586,0.586,4.724],[-1.374,0.586,0.586,4.724],[-1.736,0.586,0.586,4.715],[-2.098,0.586,0.586,4.705],[-2.46,0.586,0.586,4.663],[-2.822,0.577,0.577,4.682],[-2.859,0.577,1.247,4.682],[-2.963,0.577,1.742,4.682],[-3.184,0.577,2.103,4.573],[-3.258,0.577,2.183,4.548],[-3.546,0.577,2.403,4.459],[-3.701,0.577,2.479,4.399],[-3.907,0.577,2.546,4.327],[-4.224,0.577,2.583,4.199],[-4.278,0.577,2.582,4.176],[-4.494,0.577,2.556,4.105],[-4.71,0.577,2.494,4.024],[-4.746,0.577,2.48,4.011],[-5.141,0.577,2.229,3.864],[-5.189,0.577,2.183,3.843],[-5.485,0.577,1.74,3.722],[-5.573,0.577,1.423,3.689],[-5.588,0.59,1.252,3.684],[-6.005,0.79,0.79,3.599],[-6.436,0.861,0.861,3.528],[-6.868,0.941,0.941,3.528],[-7.3,1.003,1.003,3.436],[-7.731,1.782,1.782,2.006]],
    hw:[[0,2.693],[0.096,2.997],[0.386,2.997],[0.675,2.997],[0.964,2.997],[1.253,2.997],[1.543,2.997],[1.832,2.997],[2.121,2.997],[2.41,2.997],[2.7,2.997],[2.989,2.719],[3.278,2.492],[3.567,2.997],[3.857,2.799],[4.146,2.007],[4.435,1.823],[4.724,1.503]]},
  bmw5:{L:16.601,W:6.234,whs:[2.63,2.63],ax:[5.38,-4.45],lampF:2.53,lampR:3.08,belt:3.34,la:2.99,lc:-4.63,bp:1,brand:'std', /* BMW 5 Series (G60) Sedan 2023 */
    st:[[8.301,0.912,0.912,0.922],[7.842,0.738,0.738,2.827],[7.384,0.668,0.668,2.976],[6.925,0.618,0.618,3.096],[6.851,0.618,1.341,3.109],[6.739,0.618,1.876,3.128],[6.467,0.618,2.304,3.181],[6.421,0.618,2.352,3.189],[6.009,0.618,2.642,3.26],[5.944,0.618,2.671,3.269],[5.55,0.618,2.773,3.32],[5.381,0.618,2.783,3.343],[5.135,0.618,2.762,3.38],[4.818,0.618,2.671,3.429],[4.746,0.618,2.639,3.44],[4.356,0.618,2.366,3.495],[4.342,0.618,2.353,3.496],[4.023,0.618,1.876,3.529],[3.966,0.618,1.711,3.535],[3.911,0.618,1.326,3.54],[3.577,0.598,0.598,3.575],[3.187,0.598,0.598,3.614],[2.992,0.598,0.598,3.625],[2.798,0.608,0.608,3.684],[2.408,0.608,0.608,3.918],[2.018,0.618,0.618,4.163],[1.629,0.618,0.618,4.382],[1.239,0.618,0.618,4.577],[0.849,0.618,0.618,4.746],[0.46,0.618,0.618,4.841],[0.07,0.618,0.618,4.901],[-0.319,0.618,0.618,4.941],[-0.709,0.618,0.618,4.961],[-1.099,0.618,0.618,4.97],[-1.488,0.618,0.618,4.97],[-1.878,0.618,0.618,4.97],[-2.267,0.618,0.618,4.951],[-2.657,0.618,0.618,4.921],[-2.975,0.618,1.334,4.937],[-3.047,0.618,1.768,4.941],[-3.087,0.618,1.876,4.936],[-3.405,0.618,2.352,4.824],[-3.436,0.618,2.382,4.806],[-3.826,0.618,2.646,4.686],[-3.882,0.618,2.671,4.666],[-4.216,0.618,2.765,4.547],[-4.445,0.618,2.783,4.45],[-4.633,0.618,2.771,4.382],[-5.008,0.618,2.671,4.245],[-5.092,0.618,2.633,4.213],[-5.485,0.618,2.352,4.064],[-5.55,0.618,2.282,4.038],[-5.803,0.618,1.876,3.941],[-5.915,0.618,1.336,3.907],[-6.009,0.619,0.619,3.879],[-6.467,0.853,0.853,3.804],[-6.925,0.912,0.912,3.714],[-7.384,0.972,0.972,3.644],[-7.842,1.042,1.042,3.43],[-8.301,1.406,1.406,1.416]],
    hw:[[0,2.678],[0.101,3.117],[0.406,3.117],[0.71,3.117],[1.014,3.117],[1.319,3.117],[1.623,3.117],[1.927,3.117],[2.232,3.117],[2.536,3.117],[2.84,3.117],[3.145,3.013],[3.449,2.76],[3.753,3.002],[4.058,2.695],[4.362,2.178],[4.666,1.977],[4.97,1.508]]},
  x5:{L:16.148,W:6.575,whs:[2.72,2.72],ax:[5.31,-4.45],lampF:2.99,lampR:3.79,belt:3.89,la:2.89,lc:-6.93,bp:1,brand:'std', /* BMW X5 (G05) 2018 */
    st:[[8.074,1.896,1.896,1.961],[7.615,0.905,0.905,3.289],[7.156,0.716,0.716,3.461],[6.836,0.842,0.842,3.539],[6.72,0.842,1.946,3.565],[6.697,0.842,1.998,3.57],[6.389,0.842,2.441,3.624],[6.238,0.842,2.573,3.65],[5.894,0.842,2.772,3.702],[5.779,0.842,2.814,3.719],[5.32,0.842,2.888,3.765],[5.31,0.842,2.888,3.766],[4.944,0.842,2.843,3.817],[4.727,0.842,2.772,3.838],[4.57,0.842,2.696,3.857],[4.232,0.842,2.441,3.892],[4.195,0.842,2.403,3.897],[3.901,0.842,1.946,3.918],[3.821,0.842,1.693,3.926],[3.785,0.828,1.389,3.931],[3.447,0.785,0.785,3.954],[3.073,0.814,0.814,4.126],[2.886,0.825,0.825,4.246],[2.699,0.837,0.837,4.372],[2.325,0.837,0.837,4.619],[1.95,0.837,0.837,4.848],[1.576,0.837,0.837,5.078],[1.202,0.842,0.842,5.278],[0.828,0.842,0.842,5.438],[0.454,0.842,0.842,5.559],[0.08,0.854,0.854,5.616],[-0.295,0.854,0.854,5.656],[-0.669,0.854,0.854,5.685],[-1.043,0.842,0.842,5.696],[-1.417,0.802,0.802,5.714],[-1.791,0.837,0.837,5.725],[-2.165,0.842,0.842,5.725],[-2.54,0.837,0.837,5.714],[-2.914,0.842,0.842,5.714],[-2.925,0.842,1.401,5.713],[-3.041,0.842,1.947,5.71],[-3.288,0.842,2.351,5.696],[-3.371,0.842,2.441,5.696],[-3.662,0.842,2.668,5.685],[-3.866,0.842,2.772,5.673],[-4.036,0.842,2.83,5.668],[-4.41,0.842,2.887,5.633],[-4.45,0.842,2.888,5.63],[-4.86,0.842,2.832,5.588],[-5.034,0.842,2.772,5.566],[-5.32,0.842,2.615,5.496],[-5.529,0.842,2.441,5.433],[-5.779,0.842,2.112,5.404],[-5.86,0.842,1.945,5.394],[-5.976,0.842,0.842,5.38],[-6.238,1.026,1.026,5.347],[-6.697,1.083,1.083,4.911],[-6.926,1.112,1.112,4.7],[-7.156,1.14,1.14,4.481],[-7.615,1.215,1.215,4.143],[-8.074,1.811,1.811,1.978]],
    hw:[[0,2.857],[0.117,3.287],[0.467,3.287],[0.818,3.287],[1.168,3.287],[1.519,3.287],[1.869,3.287],[2.22,3.287],[2.57,3.287],[2.921,3.287],[3.271,3.287],[3.622,3.074],[3.972,2.828],[4.323,3.053],[4.674,2.465],[5.024,2.29],[5.375,2.094],[5.725,1.799]]},
  a6:{L:16.184,W:6.188,whs:[2.67,2.67],ax:[5.15,-4.45],lampF:2.36,lampR:2.94,belt:3.21,la:2.88,lc:-4.45,bp:1,brand:'std', /* Audi A6 (C8) Sedan 2018 */
    st:[[8.092,0.944,0.944,0.975],[7.637,0.638,0.638,2.656],[7.182,0.556,0.556,2.853],[6.727,0.575,0.575,2.997],[6.643,0.575,1.372,3.018],[6.53,0.575,1.907,3.046],[6.272,0.575,2.322,3.097],[6.205,0.575,2.393,3.113],[5.817,0.575,2.673,3.179],[5.72,0.575,2.717,3.193],[5.361,0.575,2.815,3.251],[5.148,0.575,2.831,3.283],[4.948,0.575,2.817,3.304],[4.576,0.575,2.717,3.356],[4.572,0.575,2.715,3.356],[4.196,0.575,2.488,3.395],[4.091,0.575,2.393,3.4],[3.821,0.575,2.024,3.414],[3.767,0.575,1.909,3.421],[3.653,0.575,1.365,3.435],[3.445,0.532,0.532,3.447],[3.069,0.556,0.556,3.581],[2.881,0.566,0.566,3.682],[2.693,0.566,0.566,3.792],[2.317,0.575,0.575,3.999],[1.941,0.575,0.575,4.205],[1.565,0.575,0.575,4.392],[1.189,0.585,0.585,4.555],[0.813,0.585,0.585,4.646],[0.437,0.575,0.575,4.708],[0.061,0.575,0.575,4.747],[-0.315,0.575,0.575,4.771],[-0.691,0.575,0.575,4.78],[-1.067,0.575,0.575,4.78],[-1.443,0.575,0.575,4.78],[-1.819,0.575,0.575,4.761],[-2.194,0.604,0.604,4.737],[-2.57,0.595,0.595,4.699],[-2.946,0.575,0.575,4.689],[-2.95,0.575,1.364,4.691],[-3.064,0.575,1.908,4.746],[-3.322,0.575,2.322,4.565],[-3.388,0.575,2.393,4.546],[-3.698,0.575,2.631,4.44],[-3.873,0.575,2.717,4.382],[-4.074,0.575,2.784,4.32],[-4.445,0.575,2.831,4.169],[-4.451,0.575,2.831,4.167],[-4.906,0.575,2.758,4.008],[-5.017,0.575,2.717,3.969],[-5.361,0.575,2.517,3.855],[-5.502,0.575,2.393,3.804],[-5.817,0.575,1.93,3.711],[-5.827,0.575,1.907,3.709],[-5.94,0.575,1.373,3.69],[-6.272,0.695,0.695,3.653],[-6.727,0.767,0.767,3.62],[-7.182,0.873,0.873,3.601],[-7.637,0.973,0.973,3.294],[-8.092,1.486,1.486,1.549]],
    hw:[[0,2.606],[0.098,3.094],[0.39,3.094],[0.683,3.094],[0.976,3.094],[1.268,3.094],[1.561,3.094],[1.854,3.094],[2.146,3.094],[2.439,3.094],[2.732,3.094],[3.024,3.007],[3.317,2.663],[3.61,2.903],[3.902,2.653],[4.195,2.136],[4.488,1.927],[4.78,1.637]]},
  q7:{L:16.611,W:6.463,whs:[2.9,2.9],ax:[5.12,-4.7],lampF:2.89,lampR:3.52,belt:3.88,la:3.13,lc:-6.91,bp:1,brand:'std', /* Audi Q7 (4M) 2019 */
    st:[[8.305,1.229,1.229,1.261],[7.84,0.972,0.972,3.19],[7.374,0.857,0.857,3.396],[6.909,0.68,0.68,3.522],[6.748,0.759,0.759,3.558],[6.624,0.795,2.072,3.582],[6.443,0.795,2.397,3.614],[6.272,0.795,2.598,3.647],[5.977,0.795,2.832,3.699],[5.746,0.795,2.95,3.728],[5.512,0.795,3.027,3.768],[5.124,0.795,3.074,3.822],[5.06,0.795,3.072,3.831],[4.673,0.795,3.01,3.894],[4.503,0.795,2.95,3.914],[4.287,0.795,2.841,3.934],[3.976,0.795,2.598,3.971],[3.9,0.795,2.517,3.979],[3.624,0.795,2.071,3.985],[3.514,0.795,1.659,3.985],[3.5,0.793,0.793,3.991],[3.127,0.772,0.772,4.191],[2.741,0.72,0.72,4.454],[2.354,0.72,0.72,4.689],[1.968,0.743,0.743,4.917],[1.582,0.772,0.772,5.146],[1.195,0.795,0.795,5.352],[0.809,0.806,0.806,5.472],[0.422,0.806,0.806,5.546],[0.036,0.806,0.806,5.649],[-0.351,0.783,0.783,5.683],[-0.737,0.755,0.755,5.689],[-1.123,0.806,0.806,5.701],[-1.51,0.743,0.743,5.712],[-1.896,0.732,0.732,5.712],[-2.283,0.743,0.743,5.701],[-2.669,0.783,0.783,5.689],[-3.056,0.795,0.795,5.672],[-3.078,0.795,0.795,5.671],[-3.202,0.795,2.072,5.663],[-3.442,0.795,2.474,5.649],[-3.554,0.795,2.598,5.642],[-3.828,0.795,2.818,5.632],[-4.081,0.795,2.95,5.606],[-4.215,0.795,2.999,5.598],[-4.601,0.795,3.07,5.558],[-4.702,0.795,3.074,5.541],[-5.046,0.795,3.037,5.472],[-5.323,0.795,2.95,5.415],[-5.512,0.795,2.857,5.392],[-5.85,0.795,2.598,5.348],[-5.977,0.795,2.455,5.329],[-6.202,0.795,2.071,5.312],[-6.326,0.795,0.795,5.09],[-6.443,0.795,0.795,4.866],[-6.909,1.075,1.075,4.522],[-7.374,1.149,1.149,4.14],[-7.84,1.229,1.229,3.864],[-8.305,1.703,1.703,1.78]],
    hw:[[0,0.142],[0.117,3.232],[0.466,3.232],[0.816,3.232],[1.166,3.232],[1.515,3.232],[1.865,3.232],[2.215,3.232],[2.565,3.232],[2.914,3.232],[3.264,3.232],[3.614,3.232],[3.963,2.958],[4.313,3.232],[4.663,2.55],[5.013,2.387],[5.362,2.19],[5.712,1.91]]},
  huracan:{L:14.629,W:6.312,whs:[2.3,2.49],ax:[3.82,-4.78],lampF:1.6,lampR:2.55,belt:2.56,la:3.1,lc:-3.12,bp:0,brand:'lambo',dark:[[-7.11,-5.44,3.65,3.76,0.25],[-6.39,-6.15,3,3.65,2.86]], /* Lamborghini Huracan (LB724) Coupe 2014 */
    st:[[7.315,0.666,0.666,0.704],[6.897,0.505,0.505,1.618],[6.48,0.398,0.398,1.875],[6.062,0.386,0.386,2.055],[5.645,0.356,0.356,2.223],[5.227,0.436,0.436,2.365],[5.105,0.436,1.168,2.398],[5.007,0.436,1.642,2.426],[4.81,0.436,1.969,2.491],[4.728,0.436,2.059,2.515],[4.392,0.436,2.3,2.609],[4.311,0.436,2.337,2.633],[3.975,0.436,2.426,2.732],[3.819,0.436,2.435,2.753],[3.608,0.436,2.418,2.782],[3.326,0.436,2.337,2.849],[3.272,0.436,2.313,2.858],[3.103,0.436,2.218,2.927],[2.935,0.436,2.084,3],[2.909,0.436,2.058,3.01],[2.63,0.436,1.641,3.124],[2.599,0.436,1.558,3.137],[2.532,0.436,0.436,3.165],[2.262,0.406,0.406,3.275],[1.926,0.417,0.417,3.394],[1.589,0.417,0.417,3.524],[1.253,0.417,0.417,3.642],[0.916,0.417,0.417,3.723],[0.58,0.429,0.429,3.784],[0.243,0.429,0.429,3.811],[-0.093,0.429,0.429,3.822],[-0.429,0.436,0.436,3.822],[-0.766,0.436,0.436,3.811],[-1.102,0.436,0.436,3.792],[-1.439,0.436,0.436,3.761],[-1.775,0.436,0.436,3.723],[-2.112,0.448,0.448,3.661],[-2.448,0.448,0.448,3.616],[-2.785,0.455,0.455,3.554],[-3.121,0.455,0.455,3.493],[-3.382,0.436,0.436,3.463],[-3.458,0.436,1.699,3.455],[-3.488,0.436,1.778,3.451],[-3.791,0.436,2.232,3.406],[-3.794,0.436,2.235,3.405],[-4.13,0.436,2.481,3.355],[-4.243,0.436,2.534,3.343],[-4.467,0.436,2.605,3.306],[-4.777,0.436,2.64,3.262],[-4.81,0.436,2.64,3.256],[-5.227,0.436,2.566,3.176],[-5.311,0.436,2.534,3.162],[-5.645,0.436,2.337,3.107],[-5.763,0.436,2.232,3.087],[-6.062,0.436,1.788,3.038],[-6.066,0.436,1.779,3.037],[-6.172,0.436,0.436,3.018],[-6.48,0.784,0.784,2.965],[-6.897,1.033,1.033,2.896],[-7.315,1.905,1.905,2.154]],
    hw:[[0,0.734],[0.078,2.136],[0.312,3.036],[0.546,3.094],[0.78,3.124],[1.014,3.127],[1.248,3.143],[1.482,3.146],[1.716,3.153],[1.95,3.143],[2.184,3.117],[2.418,3.075],[2.652,2.757],[2.886,3.156],[3.12,2.299],[3.354,2.117],[3.588,1.906],[3.822,1.458]]},
  urus:{L:16.772,W:6.614,whs:[2.73,2.73],ax:[5.15,-4.7],lampF:2.69,lampR:3.87,belt:3.76,la:3.27,lc:-5.92,bp:1,brand:'lambo', /* Lamborghini Urus 2018 */
    st:[[8.386,1.748,1.748,1.937],[7.892,0.984,0.984,2.985],[7.398,0.882,0.882,3.254],[6.904,0.732,0.732,3.394],[6.68,0.814,0.814,3.448],[6.564,0.823,1.949,3.47],[6.41,0.823,2.232,3.497],[6.232,0.823,2.446,3.531],[5.916,0.823,2.689,3.588],[5.736,0.823,2.777,3.615],[5.422,0.823,2.869,3.669],[5.151,0.823,2.894,3.71],[4.98,0.823,2.884,3.739],[4.601,0.823,2.791,3.798],[4.566,0.823,2.777,3.802],[4.222,0.823,2.579,3.835],[4.07,0.823,2.446,3.853],[3.843,0.823,2.156,3.879],[3.739,0.823,1.95,3.89],[3.622,0.819,0.819,3.9],[3.464,0.796,0.796,3.9],[3.274,0.796,0.796,4.019],[3.085,0.796,0.796,4.147],[2.706,0.753,0.753,4.379],[2.327,0.764,0.764,4.61],[1.948,0.775,0.775,4.82],[1.568,0.796,0.796,5.014],[1.189,0.823,0.823,5.186],[0.81,0.834,0.834,5.261],[0.431,0.834,0.834,5.315],[0.052,0.845,0.845,5.342],[-0.327,0.812,0.812,5.353],[-0.706,0.785,0.785,5.363],[-1.085,0.834,0.834,5.374],[-1.464,0.764,0.764,5.352],[-1.843,0.775,0.775,5.342],[-2.222,0.785,0.785,5.326],[-2.601,0.834,0.834,5.293],[-2.98,0.834,0.834,5.261],[-3.172,0.823,0.823,5.255],[-3.289,0.823,1.95,5.242],[-3.359,0.823,2.097,5.234],[-3.62,0.823,2.446,5.275],[-3.738,0.823,2.552,5.342],[-4.116,0.823,2.777,5.154],[-4.117,0.823,2.778,5.153],[-4.496,0.823,2.88,5.105],[-4.701,0.823,2.894,5.073],[-4.928,0.823,2.877,5.073],[-5.286,0.823,2.777,5.019],[-5.422,0.823,2.713,4.992],[-5.782,0.823,2.446,4.723],[-5.916,0.823,2.293,4.691],[-6.114,0.823,1.949,4.626],[-6.23,0.892,0.892,4.591],[-6.41,1.076,1.076,4.54],[-6.904,1.087,1.087,4.39],[-7.398,1.124,1.124,4.26],[-7.892,1.248,1.248,4.216],[-8.386,2.119,2.119,2.292]],
    hw:[[0,2.848],[0.11,3.307],[0.439,3.307],[0.768,3.307],[1.097,3.307],[1.426,3.307],[1.755,3.307],[2.084,3.307],[2.413,3.307],[2.742,3.307],[3.071,3.307],[3.4,3.307],[3.729,3.12],[4.058,2.759],[4.387,3.048],[4.716,2.598],[5.045,2.123],[5.374,1.797]]},
  roma:{L:15.276,W:6.476,whs:[2.52,2.52],ax:[4.27,-4.49],lampF:1.81,lampR:2.7,belt:2.92,la:2.4,lc:-4.01,bp:0,brand:'ferrari', /* Ferrari Roma (F169) 2020 */
    st:[[7.638,1.854,1.854,1.914],[7.196,0.654,0.654,2.115],[6.754,0.534,0.534,2.273],[6.312,0.453,0.453,2.427],[5.87,0.402,0.402,2.589],[5.682,0.471,1.289,2.648],[5.575,0.483,1.801,2.678],[5.429,0.483,2.069,2.717],[5.268,0.483,2.261,2.755],[4.987,0.483,2.478,2.82],[4.81,0.483,2.567,2.851],[4.545,0.483,2.647,2.901],[4.27,0.483,2.674,2.948],[4.139,0.483,2.668,2.969],[3.792,0.483,2.591,3.072],[3.729,0.483,2.567,3.083],[3.445,0.483,2.409,3.132],[3.271,0.483,2.261,3.14],[3.098,0.483,2.051,3.149],[2.964,0.483,1.801,3.149],[2.857,0.483,1.285,3.149],[2.751,0.483,0.483,3.149],[2.404,0.461,0.461,3.149],[2.058,0.461,0.461,3.2],[1.711,0.461,0.461,3.281],[1.364,0.461,0.461,3.465],[1.017,0.461,0.461,3.636],[0.67,0.474,0.474,3.794],[0.323,0.474,0.474,3.948],[-0.024,0.483,0.483,4.076],[-0.371,0.483,0.483,4.179],[-0.717,0.491,0.491,4.23],[-1.064,0.504,0.504,4.268],[-1.411,0.513,0.513,4.268],[-1.758,0.513,0.513,4.26],[-2.105,0.534,0.534,4.238],[-2.452,0.543,0.543,4.209],[-2.799,0.555,0.555,4.157],[-3.078,0.483,1.296,4.109],[-3.146,0.483,1.696,4.097],[-3.185,0.483,1.802,4.091],[-3.491,0.483,2.26,4.025],[-3.493,0.483,2.262,4.025],[-3.839,0.483,2.515,3.935],[-3.95,0.483,2.567,3.911],[-4.013,0.483,2.591,3.897],[-4.186,0.483,2.641,3.837],[-4.49,0.483,2.674,3.749],[-4.545,0.483,2.673,3.734],[-4.987,0.483,2.584,3.615],[-5.031,0.483,2.567,3.603],[-5.429,0.483,2.317,3.495],[-5.489,0.483,2.261,3.477],[-5.796,0.483,1.801,3.4],[-5.87,0.483,1.565,3.384],[-5.903,0.507,1.272,3.375],[-6.312,0.696,0.696,3.252],[-6.754,0.906,0.906,3.111],[-7.196,1.137,1.137,3.051],[-7.638,1.854,1.854,1.854]],
    hw:[[0,2.47],[0.087,3.023],[0.348,3.155],[0.61,3.184],[0.871,3.2],[1.132,3.2],[1.394,3.197],[1.655,3.216],[1.916,3.226],[2.178,3.226],[2.439,3.174],[2.7,3.048],[2.962,2.79],[3.223,2.386],[3.484,2.684],[3.746,2.47],[4.007,1.825],[4.268,1.427]]},
  camry:{L:16.125,W:6.033,whs:[2.5,2.5],ax:[4.81,-4.46],lampF:2.26,lampR:3.15,belt:3.17,la:3.42,lc:-5.62,bp:1,brand:'std', /* Toyota Camry (XV80) Sedan 2024 */
    st:[[8.063,0.883,0.883,0.987],[7.618,0.712,0.712,2.558],[7.174,0.608,0.608,2.771],[6.729,0.569,0.569,2.933],[6.285,0.569,0.569,3.056],[6.208,0.569,0.569,3.074],[6.101,0.569,1.787,3.099],[5.84,0.569,2.196,3.137],[5.798,0.569,2.24,3.145],[5.396,0.569,2.521,3.198],[5.343,0.569,2.544,3.205],[4.951,0.569,2.643,3.26],[4.808,0.569,2.651,3.273],[4.552,0.569,2.627,3.298],[4.272,0.569,2.544,3.327],[4.175,0.569,2.5,3.331],[3.817,0.569,2.24,3.359],[3.798,0.569,2.221,3.36],[3.514,0.569,1.786,3.384],[3.421,0.569,1.446,3.388],[3.407,0.568,0.568,3.389],[3.044,0.56,0.56,3.502],[2.666,0.56,0.56,3.726],[2.289,0.56,0.56,3.939],[1.912,0.569,0.569,4.143],[1.535,0.569,0.569,4.314],[1.158,0.569,0.569,4.475],[0.781,0.569,0.569,4.598],[0.403,0.569,0.569,4.66],[0.026,0.569,0.569,4.698],[-0.351,0.579,0.579,4.722],[-0.728,0.579,0.579,4.731],[-1.105,0.579,0.579,4.741],[-1.482,0.579,0.579,4.731],[-1.86,0.588,0.588,4.722],[-2.237,0.588,0.588,4.698],[-2.614,0.598,0.598,4.67],[-2.991,0.569,0.569,4.627],[-3.061,0.569,1.284,4.616],[-3.167,0.569,1.786,4.6],[-3.368,0.569,2.126,4.589],[-3.471,0.569,2.241,4.623],[-3.745,0.569,2.454,4.66],[-3.925,0.569,2.544,4.475],[-4.123,0.569,2.609,4.418],[-4.461,0.569,2.651,4.309],[-4.507,0.569,2.65,4.295],[-4.951,0.569,2.562,4.152],[-4.997,0.569,2.544,4.136],[-5.396,0.569,2.292,3.991],[-5.451,0.569,2.24,3.971],[-5.618,0.569,2.039,3.91],[-5.755,0.569,1.785,3.866],[-5.84,0.569,1.493,3.839],[-5.861,0.585,1.268,3.831],[-6.285,0.783,0.783,3.673],[-6.729,0.845,0.845,3.602],[-7.174,0.916,0.916,3.573],[-7.618,0.997,0.997,3.502],[-8.063,1.561,1.561,2.112]],
    hw:[[0,2.434],[0.097,2.99],[0.387,3.017],[0.677,3.017],[0.968,3.017],[1.258,3.017],[1.548,3.017],[1.838,3.017],[2.129,3.017],[2.419,3.017],[2.709,3.017],[2.999,2.938],[3.29,2.781],[3.58,3.017],[3.87,2.293],[4.16,2.136],[4.451,1.959],[4.741,1.674]]},
  rav4:{L:15.092,W:6.086,whs:[2.6,2.6],ax:[4.62,-4.2],lampF:2.92,lampR:3.7,belt:3.7,la:3.22,lc:-6.51,bp:1,brand:'std', /* Toyota RAV4 (XA50) 2019 */
    st:[[7.546,1.228,1.228,1.262],[7.132,0.93,0.93,3.221],[6.718,0.808,0.808,3.409],[6.304,0.808,0.808,3.531],[6.078,0.896,0.896,3.572],[5.967,0.896,1.855,3.59],[5.89,0.896,2.013,3.602],[5.652,0.896,2.327,3.635],[5.476,0.896,2.477,3.663],[5.18,0.896,2.642,3.689],[5.062,0.896,2.685,3.702],[4.648,0.896,2.752,3.741],[4.624,0.896,2.752,3.744],[4.29,0.896,2.713,3.785],[4.067,0.896,2.641,3.796],[3.935,0.896,2.579,3.813],[3.596,0.896,2.327,3.834],[3.58,0.896,2.31,3.835],[3.281,0.896,1.856,3.885],[3.225,0.896,1.695,3.896],[3.17,0.896,1.319,3.93],[2.87,0.908,0.908,4.128],[2.515,0.908,0.908,4.349],[2.16,0.896,0.896,4.56],[1.805,0.896,0.896,4.753],[1.45,0.896,0.896,4.925],[1.095,0.908,0.908,5.086],[0.74,0.896,0.896,5.235],[0.385,0.896,0.896,5.335],[0.03,0.897,0.897,5.384],[-0.325,0.946,0.946,5.429],[-0.68,0.941,0.941,5.456],[-1.035,0.946,0.946,5.478],[-1.39,0.98,0.98,5.501],[-1.745,0.957,0.957,5.506],[-2.1,0.946,0.946,5.517],[-2.455,0.968,0.968,5.528],[-2.747,0.896,0.896,5.528],[-2.81,0.896,1.72,5.528],[-2.858,0.896,1.854,5.528],[-3.164,0.896,2.317,5.528],[-3.173,0.896,2.326,5.528],[-3.519,0.896,2.582,5.517],[-3.645,0.896,2.642,5.509],[-3.874,0.896,2.715,5.501],[-4.202,0.896,2.752,5.471],[-4.234,0.896,2.752,5.467],[-4.648,0.896,2.682,5.357],[-4.758,0.896,2.642,5.351],[-5.062,0.896,2.47,5.318],[-5.23,0.896,2.326,5.291],[-5.476,0.896,1.998,5.268],[-5.545,0.896,1.855,5.257],[-5.656,0.896,0.896,5.239],[-5.89,1.162,1.162,5.207],[-6.304,1.151,1.151,4.659],[-6.511,1.14,1.14,4.532],[-6.718,1.101,1.101,4.399],[-7.132,1.372,1.372,4.045],[-7.546,2.097,2.097,2.147]],
    hw:[[0,2.567],[0.111,3.043],[0.442,3.043],[0.774,3.043],[1.106,3.043],[1.437,3.043],[1.769,3.043],[2.101,3.043],[2.432,3.043],[2.764,3.043],[3.096,3.043],[3.427,3.04],[3.759,2.795],[4.091,2.906],[4.423,2.742],[4.754,2.222],[5.086,2.038],[5.418,1.736],[5.528,1.498]]},
  tucson:{L:14.764,W:6.119,whs:[2.51,2.51],ax:[4.49,-4.3],lampF:2.73,lampR:3.69,belt:3.68,la:3.08,lc:-6.12,bp:1,brand:'std', /* Hyundai Tucson (NX4) 2020 */
    st:[[7.382,1.23,1.23,1.642],[6.961,0.948,0.948,3.029],[6.54,0.797,0.797,3.24],[6.119,0.645,0.645,3.36],[5.895,0.807,1.277,3.412],[5.788,0.807,1.792,3.439],[5.698,0.807,1.971,3.463],[5.484,0.807,2.246,3.501],[5.277,0.807,2.417,3.533],[5.029,0.807,2.55,3.577],[4.856,0.807,2.609,3.603],[4.491,0.807,2.657,3.647],[4.445,0.807,2.657,3.652],[4.105,0.807,2.603,3.712],[3.954,0.807,2.551,3.731],[3.764,0.807,2.454,3.755],[3.499,0.807,2.247,3.788],[3.424,0.807,2.166,3.793],[3.194,0.807,1.79,3.832],[3.087,0.807,0.807,3.883],[3.083,0.807,0.807,3.885],[2.743,0.845,0.845,4.107],[2.402,0.845,0.845,4.308],[2.062,0.856,0.856,4.497],[1.721,0.807,0.807,4.687],[1.38,0.797,0.797,4.872],[1.04,0.797,0.797,5.023],[0.699,0.807,0.807,5.143],[0.359,0.807,0.807,5.262],[0.018,0.807,0.807,5.321],[-0.322,0.807,0.807,5.365],[-0.663,0.813,0.813,5.381],[-1.004,0.813,0.813,5.403],[-1.344,0.813,0.813,5.413],[-1.685,0.824,0.824,5.413],[-2.025,0.883,0.883,5.403],[-2.366,0.883,0.883,5.403],[-2.706,0.645,0.645,5.392],[-2.897,0.807,0.807,5.38],[-3.004,0.807,1.79,5.377],[-3.047,0.807,1.884,5.375],[-3.309,0.807,2.247,5.359],[-3.387,0.807,2.319,5.354],[-3.728,0.807,2.535,5.332],[-3.764,0.807,2.551,5.334],[-4.069,0.807,2.638,5.364],[-4.301,0.807,2.657,5.262],[-4.435,0.807,2.651,5.24],[-4.839,0.807,2.55,5.145],[-4.856,0.807,2.543,5.142],[-5.277,0.807,2.263,5.094],[-5.294,0.807,2.246,5.092],[-5.598,0.807,1.792,5.061],[-5.698,0.808,1.397,5.05],[-5.705,0.817,1.285,5.037],[-6.119,1.078,1.078,4.557],[-6.54,1.165,1.165,4.324],[-6.961,1.268,1.268,4.042],[-7.382,2.075,2.075,2.135]],
    hw:[[0,2.814],[0.11,3.059],[0.442,3.059],[0.773,3.059],[1.105,3.059],[1.436,3.059],[1.768,3.059],[2.099,3.059],[2.43,3.059],[2.762,3.059],[3.093,3.059],[3.425,3.022],[3.756,2.736],[4.088,3.059],[4.419,2.403],[4.751,2.233],[5.082,2.039],[5.413,1.734]]},
  f150:{L:19.334,W:6.657,whs:[3.06,3.06],ax:[6.87,-5.24],lampF:3.71,lampR:4.28,belt:3.77,la:5.85,lc:-2.65,bp:1,brand:'std',bed:[-9.37,-3.18,4.62], /* Ford F-150 (P702) SuperCrew 5.5 ft box 2023 */
    st:[[9.667,2.101,2.101,2.27],[9.138,1.34,1.34,4.006],[8.609,1.201,1.201,4.163],[8.585,1.201,1.201,4.168],[8.455,1.201,2.183,4.193],[8.083,1.201,2.74,4.263],[8.079,1.201,2.744,4.264],[7.55,1.201,3.102,4.321],[7.528,1.201,3.111,4.323],[7.021,1.201,3.235,4.377],[6.872,1.201,3.242,4.388],[6.542,1.201,3.21,4.427],[6.217,1.201,3.111,4.448],[6.082,1.201,3.049,4.459],[5.852,1.201,2.905,4.478],[5.661,1.201,2.74,4.494],[5.623,1.201,2.701,4.497],[5.29,1.201,2.185,4.554],[5.163,1.201,1.637,4.578],[5.16,1.2,1.566,4.581],[4.703,1.151,1.151,4.899],[4.244,1.132,1.132,5.22],[3.784,1.145,1.145,5.516],[3.324,1.151,1.151,5.792],[2.865,1.163,1.163,5.968],[2.405,1.176,1.176,6.056],[1.946,1.182,1.182,6.107],[1.486,1.195,1.195,6.132],[1.026,1.201,1.201,6.163],[0.567,1.214,1.214,6.182],[0.107,1.22,1.22,6.201],[-0.353,1.233,1.233,6.214],[-0.812,1.245,1.245,6.226],[-1.272,1.252,1.252,6.232],[-1.731,1.264,1.264,6.232],[-2.191,1.283,1.283,6.251],[-2.651,1.289,1.289,5.659],[-3.11,1.302,1.302,4.547],[-3.531,1.188,1.188,4.56],[-3.57,1.201,1.891,4.56],[-3.662,1.201,2.185,4.56],[-4.03,1.201,2.737,4.566],[-4.033,1.201,2.74,4.566],[-4.489,1.201,3.066,4.578],[-4.588,1.201,3.111,4.578],[-4.949,1.201,3.216,4.585],[-5.244,1.201,3.242,4.588],[-5.433,1.201,3.231,4.597],[-5.899,1.201,3.112,4.602],[-5.963,1.201,3.083,4.604],[-6.455,1.201,2.74,4.614],[-6.492,1.201,2.702,4.616],[-6.826,1.201,2.185,4.629],[-6.957,1.201,1.201,4.629],[-7.021,1.201,1.201,4.629],[-7.55,1.679,1.679,4.635],[-8.079,1.755,1.755,4.654],[-8.609,1.805,1.805,4.673],[-9.138,1.887,1.887,4.629],[-9.667,2.27,2.27,2.503]],
    hw:[[0,3.093],[0.143,3.328],[0.571,3.328],[1,3.328],[1.428,3.328],[1.856,3.328],[2.285,3.328],[2.713,3.328],[3.141,3.328],[3.57,3.328],[3.998,3.328],[4.427,3.286],[4.855,3.279],[5.283,2.67],[5.712,2.514],[6.14,2.364],[6.283,2.16]]},
  truck:{L:30,W:8.0,wh:3.4,ax:[11,-8],lampF:3.6,lampR:3.6,dark:[[-15,15,1.2,2.6,0],[14.4,15.05,6.0,8.4,0.8]],cab:[[8.5,15,2.6,9.0]],box:[[-15,8.0,2.6,11.5]]},
  bus:{L:40,W:8.5,wh:3.4,ax:[13,-11],lampF:2.6,lampR:2.6,box:[[-20,20,1.0,10.6]],stripe:[[-20.03,20.03,1.6,3.0,-0.03]],dark:[[-17,19.3,5.0,8.6,-0.06],[19.9,20.05,4.5,9.0,0.8]]}};
/* paint (display): common colors, and the colors each sports maker is known for */
const PAL={std:['#eeeeea','#1c1e21','#6f747b','#b7bbc1','#26395a','#3a3d42'],
  porsche:['#eeeeea','#1c1e21','#b7bbc1','#c9c9c3','#b01e23','#1d6fae'],
  ferrari:['#b3121b','#b3121b','#b3121b','#e5bf1c','#1c1e21','#eeeeea'],
  lambo:['#e3b014','#dd6a1d','#5c962f','#1c1e21','#9a9da2']};
/* how often each model is drawn: mostly Mercedes-Benz, BMW and Porsche, then Audi, Lamborghini and Ferrari, a few others */
const MIX={p911:6,cayenne:6,eclass:6,sclass:4,gle:5,gclass:4,bmw3:6,bmw5:5,x5:6,a6:3,q7:3,huracan:3,urus:2,roma:5,camry:1,rav4:1,tucson:1,f150:1};
const STY=Object.entries(MIX).flatMap(([k,n])=>Array(n).fill(k));
const CARS=[];
/* opts: {type, face}; face +1 runs the front toward +z (alongZ) or +x; without opts the style and facing come from the
   place in the list, so parked cars differ and stay the same on every load */
function car(x,y,z,alongZ,opts={}){CARS.push({x,y,z,alongZ,...opts})}
/* a car body: at each station a cross-section whose half-width at each height is the model's front outline (cut at
   its body width), rounded in plan at the four corners (radius 1.6 ft, display), with the side stopping at the wheel
   arch over each wheel; faces above the window line between the windscreen and the rear window are glass, except a
   B-pillar on four-door cars and the roof itself */
function carGeo(V){
  const H=V.hw, hwAt=y=>{ if(y<=H[0][0]) return H[0][1]; for(let i=1;i<H.length;i++) if(y<=H[i][0]) return H[i-1][1]+(H[i][1]-H[i-1][1])*(y-H[i-1][0])/(H[i][0]-H[i-1][0]); return H[H.length-1][1] };
  const r=1.6, K1=4, K2=4, Hr=Math.max(...V.st.map(s=>s[3])), lB=V.la-0.45*(V.la-V.lc);
  const rings=V.st.map(([l,yb,ys,yt])=>{ const d=Math.max(0,Math.min(V.L/2-l,l+V.L/2)), sh=d<r?r-Math.sqrt(r*r-(r-d)*(r-d)):0;
    const top=Math.max(yt,ys+0.05), bt=Math.min(Math.max(V.belt,ys),top), lv=[];
    for(let k=0;k<=K1;k++) lv.push(ys+(bt-ys)*k/K1);
    for(let k=1;k<=K2;k++) lv.push(bt+(top-bt)*k/K2);
    const xi=Math.max(0.2,V.W/2-0.95-sh), half=[[0,yb],[xi,yb],[xi,ys],...lv.map(y=>[Math.max(0.05,Math.min(hwAt(y),V.W/2)-sh),y]),[0,top]];
    const ring=[...half,...half.slice(1,-1).reverse().map(([w,y])=>[-w,y])];
    return {l,top,pts:ring.map(([w,y])=>[l,y,w])} });
  /* two indexed surfaces, so the body shades smoothly; the end caps keep their own vertices */
  const part=()=>({pos:[],idx:[],map:new Map()}), body=part(), glass=part();
  const vid=(P,i,j,p)=>{ const key=i*1000+j; if(!P.map.has(key)){ P.map.set(key,P.pos.length/3); P.pos.push(...p) } return P.map.get(key) };
  /* glass, face by face: on the top, the windscreen and the rear window (where the top is below the roof); on the
     sides, the windows above the window line, short of the A- and C-pillars, below the roof edge */
  const m=K1+K2+4, isGlass=(q,j,lt)=>{ const lc=q.reduce((s,p)=>s+p[0],0)/4, yc=q.reduce((s,p)=>s+p[1],0)/4;
    if(j===m-1||j===m) return lc>=V.lc&&lc<=V.la&&lt<Hr-0.3;
    return lc>=V.lc+0.3&&lc<=V.la-0.45&&yc>V.belt+0.01&&yc<lt-0.15&&!(V.bp&&Math.abs(lc-lB)<0.22) };
  for(let i=0;i<rings.length-1;i++){ const A=rings[i].pts, B=rings[i+1].pts, lt=Math.min(rings[i].top,rings[i+1].top), n=A.length;
    for(let j=0;j<n;j++){ const k=(j+1)%n, P=isGlass([A[j],A[k],B[k],B[j]],j,lt)?glass:body, v=[[i,j,A[j]],[i,k,A[k]],[i+1,k,B[k]],[i+1,j,B[j]]].map(([a,b,p])=>vid(P,a,b,p));
      P.idx.push(v[0],v[1],v[2],v[0],v[2],v[3]) } }
  [0,rings.length-1].forEach((ri,e)=>{ const R=rings[ri], P=R.pts, c=body.pos.length/3; body.pos.push(R.l,P.reduce((s,p)=>s+p[1],0)/P.length,0);
    const o=body.pos.length/3; P.forEach(p=>body.pos.push(...p));
    for(let j=0;j<P.length;j++) body.idx.push(c,o+j,o+(j+1)%P.length) });
  return [body,glass].map(P=>{ const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(P.pos,3)); g.setIndex(P.idx); g.computeVertexNormals(); return g });
}
function buildCars(){
  const inst={}, paint=[], white=[], dark=[], wheels=[], rims=[];
  CARS.forEach((c,i)=>{ const h=Math.imul(i+7,2654435761)>>>0, type=c.type||STY[h%STY.length], V=VEH[type];
    const face=c.face||((h>>>12)&1?1:-1), pal=PAL[V.brand]||PAL.std, col=pal[(h>>>4)%pal.length];
    const ry=c.alongZ?(face>0?-Math.PI/2:Math.PI/2):(face>0?0:Math.PI);
    const at=(l,w)=>c.alongZ?[c.x+w,c.z+l*face]:[c.x+l*face,c.z-w*face];
    /* a box in the vehicle's frame: l0..l1 along it, y0..y1 up, inset from each side */
    const put=(list,[l0,l1,y0,y1,inset=0],color)=>{ const [x,z]=at((l0+l1)/2,0), len=l1-l0, wd=V.W-2*inset;
      list.push({x,yc:c.y+(y0+y1)/2,z,w:c.alongZ?wd:len,h:y1-y0,d:c.alongZ?len:wd,color}) };
    if(V.st){ (inst[type]=inst[type]||[]).push({x:c.x,y:c.y,z:c.z,ry,color:col}); if(V.bed) put(dark,[V.bed[0],V.bed[1],V.bed[2]-0.04,V.bed[2]+0.03,0.45]);
      /* door mirrors at the foot of the windscreen (display) */
      [-1,1].forEach(sd=>{ const [x,z]=at(V.la-0.3,sd*(V.W/2+0.2)); paint.push({x,yc:c.y+V.belt+0.3,z,w:c.alongZ?0.5:0.35,h:0.32,d:c.alongZ?0.35:0.5,color:col}) }) }
    (V.cab||[]).forEach(b=>put(paint,b,(h>>>4)%2?'#962b2b':'#26395a')); (V.box||[]).forEach(b=>put(white,b,'#e8e6e0'));
    (V.stripe||[]).forEach(b=>put(paint,b,'#2a5d8f')); (V.dark||[]).forEach(b=>put(dark,b));
    /* head lamps at the front, tail lamps at the back (display); on a car set in from the rounded corners */
    const lw=V.W>7?1.0:0.8, li=V.st?0.35:0, lo=V.st?0.75:0.3+lw/2;
    [-1,1].forEach(sd=>[[V.L/2-li,V.lampF,'#f3efe2'],[-V.L/2+li,V.lampR,'#b3262b']].forEach(([l,ly,cl])=>{ const [x,z]=at(l,sd*(V.W/2-lo));
      paint.push({x,yc:c.y+ly,z,w:c.alongZ?lw:0.3,h:0.3,d:c.alongZ?0.3:lw,color:cl}) }));
    /* tyres, and the wheel rims a little proud of them (rim 0.68 of the tyre, display) */
    const tw=V.L>20?1.0:0.75;
    V.ax.forEach((a,k)=>[-1,1].forEach(sd=>{ const [x,z]=at(a,sd*(V.W/2-tw/2+0.05)), dia=V.whs?V.whs[k]:V.wh, rr={rx:c.alongZ?0:Math.PI/2,rz:c.alongZ?Math.PI/2:0};
      wheels.push({x,yc:c.y+dia/2,z,dia,h:tw,...rr});
      if(V.st){ const [xr,zr]=at(a,sd*(V.W/2-tw/2+0.1)); rims.push({x:xr,yc:c.y+dia/2,z:zr,dia:dia*0.68,h:tw,...rr}) } }));
  });
  /* each model: its body as one closed surface, lofted through cross-sections at its stations, in two instanced meshes,
     the painted body and the glass */
  const many=(geo,material,list,colored)=>{ const m=new THREE.InstancedMesh(geo,material,list.length), cc=new THREE.Color();
    list.forEach((v,i)=>{ _o.position.set(v.x,v.y,v.z); _o.rotation.set(0,v.ry,0); _o.scale.set(1,1,1); _o.updateMatrix(); m.setMatrixAt(i,_o.matrix); if(colored) m.setColorAt(i,cc.set(v.color)) });
    m.castShadow=true; m.receiveShadow=true; scene.add(m) };
  const paintMat=()=>new THREE.MeshStandardMaterial({roughness:.35,metalness:.25,side:THREE.DoubleSide});
  const glassMat=new THREE.MeshStandardMaterial({color:'#1c232c',roughness:.2,metalness:.3,side:THREE.DoubleSide});
  Object.entries(inst).forEach(([type,list])=>{ const [body,glass]=carGeo(VEH[type]);
    many(body,paintMat(),list,true); many(glass,glassMat,list,false) });
  const colored=list=>{ if(!list.length) return; const m=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),paintMat(),list.length), cc=new THREE.Color();
    list.forEach((b,i)=>{ _o.position.set(b.x,b.yc,b.z); _o.rotation.set(0,0,0); _o.scale.set(b.w,b.h,b.d); _o.updateMatrix(); m.setMatrixAt(i,_o.matrix); m.setColorAt(i,cc.set(b.color)) });
    m.castShadow=true; m.receiveShadow=true; scene.add(m) };
  colored(paint); colored(white); boxes(dark,'carcab',null); cyls(wheels,'carcab',null,false,16); cyls(rims,'walk',null,false,12);
}

/* ===== OSHA 29 CFR 1926.502(b): top rail 42 in, midrail at mid-height; (j): toeboard 3.5 in ===== */
function guardrail(x0,z0,x1,z1,y,tag){
  const L=Math.hypot(x1-x0,z1-z0), ang=Math.atan2(x1-x0,z1-z0), cx=(x0+x1)/2, cz=(z0+z1)/2, it=[];
  it.push({x:cx,yc:y+42*IN,z:cz,w:1.5*IN,h:1.5*IN,d:L,ry:ang});
  it.push({x:cx,yc:y+21*IN,z:cz,w:1.5*IN,h:1.5*IN,d:L,ry:ang});
  it.push({x:cx,yc:y+1.75*IN,z:cz,w:1*IN,h:3.5*IN,d:L,ry:ang});
  const n=Math.max(1,Math.round(L/8)); for(let i=0;i<=n;i++){const t=i/n; it.push({x:x0+(x1-x0)*t,yc:y+21*IN,z:z0+(z1-z0)*t,w:2*IN,h:42*IN,d:2*IN})}
  boxes(it,'construction',tag);
}

function build(){
  buildTerrain();
  buildStreets();
  buildOffice();
  buildResidential();
  buildGarage();
  buildBridge();
  buildRetainingWall();
  buildMixed();
  buildGirderBridge();
  buildPeople(); buildCars();
  buildInk(); buildTags(); buildGridMarks();
}

/* ===== Streets: AASHTO LRFD 3.6.1.1.1 / design lanes 12.0 ft; N-S street 52'-0" (6 ft left shoulder, 3 x 12 ft, 10 ft right shoulder, the roadway of FHWA NHI-04-043 DS 2.1); sidewalks 4.0 ft (PROWAG R302.3 min.) ===== */
const ST={x0:68,x1:120};
function buildStreets(){
  strip(ST.x0,ST.x1,-330,284,'road'); strip(64,ST.x0,-330,284,'walk'); strip(ST.x1,124,-330,284,'walk');
  /* one-way southbound: right shoulder (10 ft) on the west, left shoulder (6 ft) on the east */
  solidZ(78,-330,284,'lineW'); dashedZ(90,-330,284,'lineW'); dashedZ(102,-330,284,'lineW'); solidZ(114,-330,284,'lineY');
  /* E-W street, two-way, 4 x 12 ft = 48 ft */
  /* the west arm stops short of the railway line (display choice) */
  strip(-260,ST.x0,-164,-116,'road'); strip(ST.x1,520,-164,-116,'road'); strip(ST.x0,ST.x1,-164,-116,'road',0.035);
  [[-260,ST.x0],[ST.x1,520]].forEach(([a,b])=>{solidX(-140-2*IN,a,b,'lineY');solidX(-140+6*IN,a,b,'lineY');dashedX(-152,a,b,'lineW');dashedX(-128,a,b,'lineW')});
  strip(-260,ST.x0-4,-168,-164,'walk'); strip(-260,64,-116,-112,'walk'); strip(124,520,-168,-164,'walk'); strip(124,520,-116,-112,'walk');
  /* valley road, 2 x 12 ft, and the canal under the railway bridge (width a display choice) */
  strip(-330,520,445,469,'road',VAL.floor+0.03); dashedX(457,-330,520,'lineY',VAL.floor+0.05);
  strip(-4200,4400,505,585,'water',VAL.floor+0.02);
  /* the street ends at the north bank: a barrier 32 in. high (display only) */
  box(ST.x1-ST.x0+8,32*IN,2,(ST.x0+ST.x1)/2,0,285.5,'walk',null);
  [[96,-125],[96,-30],[66,40],[66,140],[122,-60],[122,200],[-20,-114],[-60,-166],[200,-166],[300,-114]].forEach(([x,z],i)=>person(x,0,z,i%2?'f':'m'));
  car(84,0,-60,true,{face:1}); car(96,0,40,true,{type:'truck',face:1}); car(108,0,180,true,{face:1}); car(-100,0,-146,false,{face:-1}); car(260,0,-134,false,{type:'bus',face:1}); car(-150,VAL.floor,451,false,{face:-1}); car(200,VAL.floor,463,false,{face:1});
}

/* ===== Office: FEMA P-751 (2009) Ch. 7, 12-story RC office, Berkeley configuration ===== */
function buildOffice(){
  const B=T('bldg');
  const X={A:-50,Ap:-30,B:-10,C:10,Cp:30,D:50}, Zg=[...Array(8)].map((_,i)=>-105+30*i); /* grids 1..8 at 30'-0", A-D at 20'-0" */
  const LV=[-15,0,18]; for(let n=3;n<=12;n++) LV.push(18+13*(n-2)); LV.push(161); /* B, G, 2..12, R */
  const C=2.5, BW=2, BD=32*IN, SL=4*IN, JW=6*IN, JD=16*IN, WT=16*IN;
  const colsAt=i=>(i===0||i===7)?['A','Ap','B','C','Cp','D']:['A','B','C','D'];
  const cols=[],joints=[],beams=[],joists=[],walls=[],caps=[],piles=[];
  for(let li=0;li<LV.length;li++){
    const y=LV[li];
    Zg.forEach((z,gi)=>colsAt(gi).forEach(k=>{
      if(li>0) joints.push({x:X[k],yc:y-BD/2,z,w:C,h:BD,d:C});
      if(li<LV.length-1){const top=LV[li+1]-BD, bot=(li===0?y:y); cols.push({x:X[k],yc:(bot+top)/2,z,w:C,h:top-bot,d:C})}
    }));
    if(li===0) continue;
    /* N-S frame beams on A, B, C, D */
    ['A','B','C','D'].forEach(k=>{for(let gi=0;gi<7;gi++){const z0=Zg[gi]+C/2,z1=Zg[gi+1]-C/2; beams.push({x:X[k],yc:y-BD/2,z:(z0+z1)/2,w:BW,h:BD,d:z1-z0})}});
    /* E-W beams on grids 1..8 between columns; grids 3..6 have the wall in bay B-C */
    Zg.forEach((z,gi)=>{const ks=colsAt(gi); for(let j=0;j<ks.length-1;j++){
      if(gi>=2&&gi<=5&&ks[j]==='B') continue;
      const x0=X[ks[j]]+C/2,x1=X[ks[j+1]]-C/2; beams.push({x:(x0+x1)/2,yc:y-BD/2,z,w:x1-x0,h:BD,d:BW})}});
    /* pan joists, span N-S between E-W beams, 36 in. o.c., 6 in. web, 16 in. below a 4 in. slab */
    for(let gi=0;gi<7;gi++){const z0=Zg[gi]+BW/2,z1=Zg[gi+1]-BW/2;
      [[-50,-10],[-10,10],[10,50]].forEach(([a,b])=>{const n=Math.floor((b-a)/3)-1, s0=(a+b)/2-(n-1)*1.5; for(let k=0;k<n;k++) joists.push({x:s0+3*k,yc:y-SL-JD/2,z:(z0+z1)/2,w:JW,h:JD,d:z1-z0})});}
    slab([[-51.25,-106.25],[51.25,-106.25],[51.25,106.25],[-51.25,106.25]],y,SL,'oneway',{...B,p:'oneway'});
  }
  /* shear walls: 16 in. panels on grids 3-6 between the B and C columns, basement to roof */
  for(let gi=2;gi<=5;gi++) walls.push({x:0,yc:(-15+161)/2,z:Zg[gi],w:20-C,h:176,d:WT});
  /* FEMA P-751 Sec. 5.2 (similar building): 2x2 piles, 22 in. dia at 66 in., caps 9'-2" x 9'-2" x 4'-0", top 1'-6" below the lowest floor; lengths 46 ft corner / 49 ft side (Site Class C). Interior columns: not given. */
  Zg.forEach((z,gi)=>colsAt(gi).forEach(k=>{
    const perim=(gi===0||gi===7||k==='A'||k==='D'); if(!perim) return;
    const corner=(gi===0||gi===7)&&(k==='A'||k==='D'); const top=-15-1.5;
    caps.push({x:X[k],yc:top-2,z,w:9+2/12,h:4,d:9+2/12});
    const Lp=corner?46:49; [-2.75,2.75].forEach(dx=>[-2.75,2.75].forEach(dz=>piles.push({x:X[k]+dx,yc:top-4+4*IN-Lp/2,z:z+dz,dia:22*IN,h:Lp})));
  }));
  boxes(cols,'column',{...B,p:'column'}); boxes(joints,'joint',{...B,p:'joint'}); boxes(beams,'beam',{...B,p:'beam'});
  boxes(joists,'oneway',{...B,p:'oneway'}); boxes(walls,'wall',{...B,p:'wall'});
  boxes(caps,'footing',{...B,p:'footing'},true); cyls(piles,'footing',{...B,p:'footing'},true,14);
  /* roof under construction: OSHA guardrails at the roof edge, crew */
  const R=161; guardrail(-51.25,-106.25,51.25,-106.25,R,{...B,p:'construction'}); guardrail(51.25,-106.25,51.25,106.25,R,{...B,p:'construction'});
  guardrail(51.25,106.25,-51.25,106.25,R,{...B,p:'construction'}); guardrail(-51.25,106.25,-51.25,-106.25,R,{...B,p:'construction'});
  [[-30,-60],[-26,-58],[10,20],[30,70],[-40,90]].forEach(([x,z],i)=>person(x,R,z,i%3?'m':'f'));
  [[-20,-112],[0,-112],[20,-112],[-56,0],[58,-20],[58,60]].forEach(([x,z],i)=>person(x,0,z,i%2?'f':'m'));
}

/* ===== Residential tower: FEMA P-2192 (2020) Ch. 4.5, 22-story ductile coupled-wall building ===== */
const RES={x0:140,z0:-100};
function buildResidential(){
  const Rt=T('res'), X=x=>RES.x0+x, Z=y=>RES.z0+y;
  const LV=[0,16.25,31.25,44.25]; for(let i=1;i<=19;i++) LV.push(44.25+10*i); /* base, L02..L23 (234.25) */
  /* floor plate scaled from Fig. 4-4b (2nd-floor plan, used for all floors), rounded to 0.25 ft */
  const P=[[45.5,3.25],[131,3.25],[131,18.75],[135.25,18.75],[135.25,29.75],[131.25,29.75],[131.25,45.75],[129.5,45.75],[129.5,51.75],[137.25,51.75],[137.25,87.75],[96.75,87.75],[96.75,91.25],[11.25,91.25],[11.25,74.75],[7,74.75],[7,63.5],[11,63.5],[11,51.75],[15.5,51.75],[15.5,45.75],[5,45.75],[5,7],[45.5,7]].map(p=>[X(p[0]),Z(p[1])]);
  for(let i=1;i<LV.length;i++) slab(P,LV[i],i<=2?8*IN:7.5*IN,'rslab',{...Rt,p:'rslab'});
  /* gravity columns: positions and sizes scaled from Fig. 4-4b ("various sizes" in the text) */
  const CL=[[6.8,10.5,1.71,1.81],[71.2,11.3,1.81,2.19],[97.2,11.3,1.81,2.19],[123.7,11.3,2.19,2.1],[18.5,11.3,1.71,1.81],[44.7,11.3,1.81,1.81],[6.1,35.3,1.62,1.72],[18.5,35.3,2.28,1.72],[125.2,35.3,2.19,1.72],[123.7,62.9,1.81,2.29],[17.1,62.9,2.28,1.72],[135.8,62.9,1.81,1.72],[12.4,86.6,2.19,2.19],[32.6,86.6,1.81,1.81],[58.8,86.6,1.62,1.81],[82.6,86.6,1.81,1.81],[109.1,86.6,1.71,1.91],[135.8,86.6,1.81,1.91]];
  const cols=[]; for(let i=0;i<LV.length-1;i++){const b=LV[i],t=LV[i+1]-(i+1<=2?8*IN:7.5*IN); CL.forEach(c=>cols.push({x:X(c[0]),yc:(b+t)/2,z:Z(c[1]),w:c[2],h:t-b,d:c[3]}))}
  boxes(cols,'column',{...Rt,p:'column'});
  /* core: four L walls 26 in. thick, legs 164 in. (x) and 152 in. (y); coupling beams 76 in. clear x 28 in. deep x 26 in. wide at every floor */
  const cx0=54.3357, cy0=33.5111, t=26*IN, lx=164*IN, ly=152*IN, gap=76*IN, Hc=234.25, wl=[], cb=[];
  [[0,0,1,1],[lx+gap,0,-1,1],[0,ly+gap,1,-1],[lx+gap,ly+gap,-1,-1]].forEach(([ox,oy,sx,sy])=>{
    const x0=cx0+ox+(sx<0?0:0), y0=cy0+oy;
    const xa=x0, xb=x0+lx, ya=y0, yb=y0+ly;
    const yEdge=sy>0?ya:yb-t, xEdge=(sx>0?xa:xb-t);
    wl.push({x:X((xa+xb)/2),yc:Hc/2,z:Z(yEdge+t/2),w:lx,h:Hc,d:t});
    wl.push({x:X(xEdge+t/2),yc:Hc/2,z:Z((ya+yb)/2),w:t,h:Hc,d:ly});
  });
  const W=lx*2+gap, Hh=ly*2+gap;
  for(let i=1;i<LV.length;i++){const y=LV[i];
    cb.push({x:X(cx0+lx+gap/2),yc:y-14*IN,z:Z(cy0+t/2),w:gap,h:28*IN,d:t});
    cb.push({x:X(cx0+lx+gap/2),yc:y-14*IN,z:Z(cy0+Hh-t/2),w:gap,h:28*IN,d:t});
    cb.push({x:X(cx0+t/2),yc:y-14*IN,z:Z(cy0+ly+gap/2),w:t,h:28*IN,d:gap});
    cb.push({x:X(cx0+W-t/2),yc:y-14*IN,z:Z(cy0+ly+gap/2),w:t,h:28*IN,d:gap});}
  boxes(wl,'rshear',{...Rt,p:'rshear'}); boxes(cb,'rshear.beam',{...Rt,p:'rshear'});
  const R=234.25; for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length]; guardrail(a[0],a[1],b[0],b[1],R,{...Rt,p:'construction'})}
  [[60,20],[100,60],[30,40]].forEach(([x,y],i)=>person(X(x),R,Z(y),i%2?'f':'m'));
  [[40,1],[44,1],[100,93],[104,93]].forEach(([x,y],i)=>person(X(x),0,Z(y),i%2?'m':'f'));
}

/* ===== Parking structure: the 26-210 public parking structure of the review tasks (S-001, S-101, S-311, S-401, S-501, S-504), see MODEL_SOURCES ===== */
/* task coordinates: x east from grid A, y north from line 1 (ft); town: X = GAR.x0 + x, Z = GAR.z0 + (270 - y); elevation EL 100'-0" (L1, grade) = town 0 */
const GAR={x0:140,z0:20};
function buildGarage(){
  const Pk=T('park'), X=x=>GAR.x0+x, Z=y=>GAR.z0+(270-y), E=el=>el-100;
  const GX=[0,18,44,62,80,106,124], GY=[...Array(11)].map((_,i)=>27*i);      /* grids A-G and 1-11 (S-001, S-101) */
  const LV=[E(100),E(110),E(120),E(130)];                                      /* L1 to L4 (S-001) */
  const P1=E(87), SL=8.5*IN, DP=5.5*IN, C=2, UW=1, UH=3.5;                     /* slab, drop panel, column, upturned wall */
  const CORES=[[18,44],[80,106]];                                              /* C-1 B-C/1-2, C-2 E-F/1-2: deck openings 22 x 27 ft */
  const RS=27, RN=243;                                                         /* west module: sloped bay between lines 2 and 10 */
  const rampY=(k,y)=>LV[k]+(LV[k+1]-LV[k])*(y-RS)/(RN-RS);
  const cols=[],slabs=[],ramps=[],drops=[],walls=[],cores=[],lines=[],panels=[],stair=[],below=[],sky=[];
  /* top of structure at a point: east module flat L4; west module ramp L3-L4 or the flat bays */
  const topAt=(x,y)=>x>=62||y<=RS||y>=RN?LV[3]:rampY(2,y);
  GX.forEach(x=>GY.forEach(y=>{const t=topAt(x,y); cols.push({x:X(x),yc:(P1+t)/2,z:Z(y),w:C,h:t-P1,d:C})}));
  const flat=(x0,x1,y0,y1,yT)=>slabs.push({x:X((x0+x1)/2),yc:yT-SL/2,z:Z((y0+y1)/2),w:x1-x0+C,h:SL,d:y1-y0});
  for(let k=0;k<4;k++){const y=LV[k];
    /* east module, flat full length, minus the C-2 opening */
    flat(62,80,0,270,y); flat(106,124,0,270,y); flat(80,106,27,270,y);
    /* west module south bay, minus the C-1 opening */
    flat(0,18,0,RS,y); flat(44,62,0,RS,y);
    /* west module north bay (lines 10-11): flat at every level */
    flat(0,62,RN,270,y);
    if(k<3){const L=Math.hypot(RN-RS,LV[k+1]-LV[k]), a=Math.atan2(LV[k+1]-LV[k],RN-RS);
      ramps.push({x:X(31),yc:(LV[k]+LV[k+1])/2-SL/2,z:Z((RS+RN)/2),w:62,h:SL,d:L,rx:a});}
  }
  /* drop panels 9'-0" x 9'-0" x 5 1/2" at interior columns (S-001) */
  GX.slice(1,-1).forEach(x=>GY.slice(1,-1).forEach(y=>{
    for(let k=0;k<4;k++){ let yt=LV[k], rx=0;
      if(x<62 && y>RS && y<RN){ if(k===3) continue; yt=rampY(k,y); rx=Math.atan2(LV[k+1]-LV[k],RN-RS); }
      if(CORES.some(([a,b])=>x>=a&&x<=b&&y<=27)) continue;
      drops.push({x:X(x),yc:yt-SL-DP/2,z:Z(y),w:9,h:DP,d:9,rx}); }
  }));
  /* upturned perimeter walls 12 in., 3'-6" above the deck, L2 to L4 (S-001); 12 ft opening at the skybridge, east wall L2 (S-401) */
  for(let k=1;k<4;k++){const y=LV[k], yc=y+UH/2;
    walls.push({x:X(124+UW/2),yc,z:Z((0+250.5)/2),w:UW,h:UH,d:250.5});
    walls.push({x:X(124+UW/2),yc,z:Z((262.5+270)/2),w:UW,h:UH,d:7.5});
    if(k!==1) walls.push({x:X(124+UW/2),yc,z:Z(256.5),w:UW,h:UH,d:12});
    walls.push({x:X(62),yc,z:Z(-UW/2),w:124+2*UW,h:UH,d:UW});
    walls.push({x:X(62),yc,z:Z(270+UW/2),w:124+2*UW,h:UH,d:UW});
    walls.push({x:X(-UW/2),yc,z:Z(RS/2),w:UW,h:UH,d:RS});
    walls.push({x:X(-UW/2),yc,z:Z((RN+270)/2),w:UW,h:UH,d:270-RN});
    const L=Math.hypot(RN-RS,LV[k]-LV[k-1]), a=Math.atan2(LV[k]-LV[k-1],RN-RS);
    walls.push({x:X(-UW/2),yc:(LV[k-1]+LV[k])/2+UH/2,z:Z((RS+RN)/2),w:UW,h:UH,d:L,rx:a});
  }
  /* cores C-1 and C-2: 16 in. walls, 22 ft inside the column lines, from the mats (top EL 84'-0") to the penthouses (top assumed L4 + 12 ft) */
  const cT=LV[3]+12, cB=E(84), tw=16*IN;
  CORES.forEach(([a,b])=>{const x0=a+2,x1=b-2,h=cT-cB,yc=(cT+cB)/2;
    cores.push({x:X(x0+tw/2),yc,z:Z(13.5),w:tw,h,d:27}); cores.push({x:X(x1-tw/2),yc,z:Z(13.5),w:tw,h,d:27});
    cores.push({x:X((x0+x1)/2),yc,z:Z(tw/2),w:x1-x0,h,d:tw}); cores.push({x:X((x0+x1)/2),yc,z:Z(27-tw/2),w:x1-x0,h,d:tw});});
  /* stair 2: open stair tower on the west edge, grids A-B and lines 8-9 (S-504); one precast flight per story, 5'-0" wide, run 15'-0", 16 risers */
  for(let k=0;k<3;k++){const xs=k%2?12.5:6.5, y0=193.5, y1=208.5, L=Math.hypot(15,10), a=Math.atan2(10,15);
    stair.push({x:X(xs),yc:(LV[k]+LV[k+1])/2-0.3,z:Z((y0+y1)/2),w:5,h:7*IN,d:L,rx:k%2?-a:a});}
  for(let k=0;k<4;k++){ stair.push({x:X(9.5),yc:LV[k]-SL/2,z:Z(190.5),w:13,h:SL,d:6}); stair.push({x:X(9.5),yc:LV[k]-SL/2,z:Z(211.5),w:13,h:SL,d:6}); }
  stair.push({x:X(0),yc:(P1+LV[3]+4)/2,z:Z(202.5),w:1,h:LV[3]+4-P1,d:27});
  /* precast screen panels, top tier, 26'-0" x 10'-0" x 6", hung outside the east upturned walls from EL 123'-6" to 133'-6" (S-501) */
  for(let b=0;b<10;b++) panels.push({x:X(124+UW+0.25+0.25),yc:(E(123.5)+E(133.5))/2,z:Z(13.5+27*b),w:0.5,h:10,d:26});
  /* skybridge at L2: sliding bearing at x = 126'-0", y = 256'-6" on corbel C-1 (S-401); 66 ft to the office building (submittal SB-7); (2) W30x108 */
  const yB=256.5, top=LV[1];
  sky.push({x:X(125),yc:E(105.5),z:Z(yB),w:2,h:2,d:3});                         /* corbel C-1, 3'-0" wide */
  sky.push({x:X(126+33),yc:top-0.25,z:Z(yB),w:66,h:0.5,d:10});                  /* concrete deck */
  [-4.5,4.5].forEach(o=>sky.push({x:X(126+33),yc:top-0.5-1.25,z:Z(yB+o),w:66,h:2.5,d:0.9}));
  /* below grade: P1 slab on grade 6 in. at EL 87'-0", perimeter basement walls W-B1 to the L1 deck (S-101) */
  below.push({x:X(62),yc:P1-0.25,z:Z(135),w:124,h:0.5,d:270});
  [[X(-0.5),Z(135),1,270],[X(124.5),Z(135),1,270],[X(62),Z(-0.5),126,1],[X(62),Z(270.5),126,1]].forEach(([x,z,w,d])=>below.push({x,yc:(P1+LV[0])/2,z,w,h:LV[0]-P1,d}));
  boxes(cols,'park.col',Pk); boxes(slabs,'park',Pk); boxes(ramps,'park',Pk); boxes(drops,'park',Pk); boxes(walls,'park',Pk);
  boxes(cores,'park.wall',Pk); boxes(stair,'park',Pk); boxes(panels,'park',Pk); boxes(sky,'park.beam',Pk);
  boxes(below.slice(0,1),'park',Pk,true); boxes(below.slice(1),'park.wall',Pk,true);
  /* office building at the far end of the skybridge: by others, not modeled (outline only) */
  const ob=new THREE.Mesh(new THREE.BoxGeometry(2,40,26),new THREE.MeshStandardMaterial({color:0x8a8f96,transparent:true,opacity:0.18,depthWrite:false}));
  ob.position.set(X(193),20,Z(yB)); scene.add(ob);
  /* stalls 9'-0" x 18'-0" each side of a 26'-0" aisle, 62'-0" modules (CCDC guideline pp. 24-25), on the flat deck areas */
  const stallRows=[[62,80],[106,124]];
  for(let k=0;k<4;k++){const y=LV[k];
    stallRows.forEach(([a,b])=>{ for(let yy=27;yy<=270;yy+=9) lines.push({x:X((a+b)/2),yc:y+0.03,z:Z(yy),w:18,h:0.01,d:4*IN}); });
    for(let i=0;i<27;i++){ if((i*7+k*3)%5===0) continue; const yy=31.5+9*i; if(yy>265) break;
      if(i%2===0) car(X(71),y,Z(yy),false); if(i%3!==1) car(X(115),y,Z(yy),false);} }
  boxes(lines,'lineW',null);
  [[93,150],[90,60],[10,200]].forEach(([x,y],i)=>person(X(x),LV[1],Z(y),i%2?'f':'m'));
  [[-6,40],[-6,120]].forEach(([x,y])=>person(X(x),0,Z(y),'m'));
  person(X(150),LV[1],Z(256.5),'f');
}

/* ===== Bridge: railway bridge KW51, Leuven (Belgium), steel bowstring arch over the Leuven-Mechelen canal =====
   Node coordinates from KU Leuven's finite element model (kw51.js, CC BY-NC-SA 4.0), in metres, turned into feet here:
   the model's x runs south along the town's z, its y runs east along the town's x, and its z is up. The ballast top sits
   1 ft above the ground, level with the track beds on both banks. Member sizes are display sizes (see MODEL_SOURCES). */
const FT=0.3048, KB={x:-300, z0:280, y0:1-1.756/FT};
const kwP=(x,y,z)=>[KB.x+(y-KW51.width/2)/FT, KB.y0+z/FT, KB.z0+x/FT];
/* a straight member between two model points in one vertical plane along the bridge (girders, arches, diagonals) */
function kwMember(L,a,b,w,h){ const A=kwP(...a), B=kwP(...b), dy=B[1]-A[1], dz=B[2]-A[2];
  L.push({x:A[0],yc:(A[1]+B[1])/2,z:(A[2]+B[2])/2,w:w/FT,h:h/FT,d:Math.hypot(dy,dz),rx:Math.atan2(-dy,dz)}) }
function buildBridge(){
  const Br=T('bridge'), K=KW51, W=K.width, xs=K.xn, xEnd=xs[xs.length-1], arch=x=>K.arch[0]*x*x+K.arch[1]*x+K.arch[2];
  const beams=[], arches=[], diags=[], cross=[], ribs=[], brg=[], abut=[], ftg=[], rail=[], ties=[], guard=[];
  /* main girders A (y = 0) and C (y = 11.75 m): bottom at the bearings, top at the deck plate; 0.5 m wide (display) */
  [0,W].forEach(y=>kwMember(beams,[0,y,(K.bearings_z+K.plate_z)/2],[xEnd,y,(K.bearings_z+K.plate_z)/2],0.5,K.plate_z-K.bearings_z));
  /* arches: one segment between each pair of model nodes; box about 1.1 m (display, estimated from the section area and inertia) */
  [0,W].forEach(y=>{ for(let i=1;i<xs.length-2;i++) kwMember(arches,[xs[i],y,arch(xs[i])],[xs[i+1],y,arch(xs[i+1])],1.1,1.1) });
  /* 16 diagonals per side, numbered 1 (Leuven end) to 16 (Brussels end): rectangular tubes, about 0.33 m (display) */
  [0,W].forEach(y=>K.diagonals.forEach(([xl,xu])=>kwMember(diags,[xl,y,K.diag_low_z],[xu,y,arch(xu)],0.33,0.33)));
  boxes(beams,'bridge.beam',Br); boxes(arches,'bridge.beam',Br); boxes(diags,'bridge.beam',Br);
  /* 4 wind braces between the arches, about 0.72 m (display) */
  K.braces_x.forEach(x=>{ const A=kwP(x,W/2,arch(x)); cross.push({x:A[0],yc:A[1],z:A[2],w:W/FT,h:0.72/FT,d:0.72/FT}) });
  /* 33 transverse beams between the main girders, 1.155 m deep under the deck plate (KW51-06), 0.3 m wide (display) */
  K.transverse_x.forEach(x=>{ const A=kwP(x,W/2,K.plate_z-1.155/2); cross.push({x:A[0],yc:A[1],z:A[2],w:W/FT,h:1.155/FT,d:0.3/FT}) });
  boxes(cross,'bridge.beam',Br);
  /* orthotropic deck: 12 U-shaped ribs under the 15 mm plate (plate drawn 50 mm thick so it shows) */
  K.ribs_y.forEach(y=>{ const A=kwP(xEnd/2,y,K.plate_z-0.12); ribs.push({x:A[0],yc:A[1],z:A[2],w:0.3/FT,h:0.24/FT,d:xEnd/FT}) });
  boxes(ribs,'bridge',Br);
  const deck=(y0,y1,top,t,key)=>{ const a=kwP(0,y0,0), b=kwP(xEnd,y1,0); slab([[a[0],a[2]],[b[0],a[2]],[b[0],b[2]],[a[0],b[2]]],KB.y0+top/FT,t/FT,key,Br) };
  deck(0,W,K.plate_z,0.05,'bridge');
  /* porphyry ballast 0.6 m thick between the ballast walls */
  deck(K.ballast[0],K.ballast[1],K.plate_z+K.ballast[2],K.ballast[2],'ballast');
  /* service walkways 1.35 m wide outside the main girders, grating at -0.110 on KW51-06 (0.59 m in the model's z); railing 1.048 m */
  [[-1.35,0],[W,W+1.35]].forEach(([y0,y1])=>{ deck(y0,y1,0.59,0.05,'bridge');
    const yr=y0<0?y0+0.03:y1-0.03, top=0.59+1.048;
    const A=kwP(xEnd/2,yr,top); guard.push({x:A[0],yc:A[1],z:A[2],w:0.05/FT,h:0.05/FT,d:xEnd/FT});
    for(let x=0;x<=xEnd+0.01;x+=xEnd/58){ const P=kwP(x,yr,(0.59+top)/2); guard.push({x:P[0],yc:P[1],z:P[2],w:0.05/FT,h:1.048/FT,d:0.05/FT}) } });
  boxes(guard,'bridge.guard',Br);
  /* bearings N1 to N4 under the main girders (blocks of display size), on the abutments: 13.0 m wide, 3.80 m high, on a
     1.20 m footing (section 51-1, KW51-01A); thickness along the bridge not read from the drawings (display) */
  K.bearings_x.forEach(x=>{ [0,W].forEach(y=>{ const P=kwP(x,y,K.bearings_z-0.15); brg.push({x:P[0],yc:P[1],z:P[2],w:0.8/FT,h:0.3/FT,d:0.8/FT}) });
    const c=kwP(x,W/2,K.bearings_z-0.3-3.8/2), f=kwP(x,W/2,K.bearings_z-0.3-3.8-0.6);
    abut.push({x:c[0],yc:c[1],z:c[2],w:13/FT,h:3.8/FT,d:1.5/FT}); ftg.push({x:f[0],yc:f[1],z:f[2],w:13/FT,h:1.2/FT,d:4/FT}) });
  boxes(brg,'bridge.fdn',Br); boxes(abut,'bridge.wall',Br,true); boxes(ftg,'bridge.fdn',Br,true);
  /* two ballasted tracks, standard gauge 1435 mm, rails 60E1 (head 72 mm, 172 mm high) on sleepers at 0.6 m (display).
     On the bridge the track centre lines follow the slight curve of the drawings (xrail_2_P.m); beyond it they run straight. */
  const railTop=K.plate_z+K.ballast[2]+0.05+0.172, half=(1.435+0.072)/2;
  [K.trackA,K.trackB].forEach(p=>{ const yc=x=>p[0]*x*x+p[1]*x+p[2];
    [-half,half].forEach(o=>{ const xsT=K.transverse_x;
      for(let i=0;i<xsT.length-1;i++){ const a=kwP(xsT[i],yc(xsT[i])+o,railTop-0.086), b=kwP(xsT[i+1],yc(xsT[i+1])+o,railTop-0.086), dx=b[0]-a[0], dz=b[2]-a[2];
        rail.push({x:(a[0]+b[0])/2,yc:a[1],z:(a[2]+b[2])/2,w:0.072/FT,h:0.172/FT,d:Math.hypot(dx,dz),ry:Math.atan2(dx,dz)}) }
      /* beyond the bridge, to the edge of the site */
      const n=kwP(0,yc(0)+o,railTop-0.086), s=kwP(xEnd,yc(xEnd)+o,railTop-0.086);
      rail.push({x:n[0],yc:n[1],z:(n[2]-4200)/2,w:0.072/FT,h:0.172/FT,d:n[2]+4200}); rail.push({x:s[0],yc:s[1],z:(s[2]+4600)/2,w:0.072/FT,h:0.172/FT,d:4600-s[2]}) });
    for(let x=0.3;x<xEnd;x+=0.6){ const P=kwP(x,yc(x),railTop-0.172-0.1); ties.push({x:P[0],yc:P[1],z:P[2],w:2.6/FT,h:0.2/FT,d:0.25/FT}) }
    const n=kwP(0,yc(0),0), s=kwP(xEnd,yc(xEnd),0), yT=KB.y0+(railTop-0.172-0.1)/FT;
    for(let z=n[2]-0.6/FT;z>-1500;z-=0.6/FT) ties.push({x:n[0],yc:yT,z,w:2.6/FT,h:0.2/FT,d:0.25/FT});
    for(let z=s[2]+0.6/FT;z<2300;z+=0.6/FT) ties.push({x:s[0],yc:yT,z,w:2.6/FT,h:0.2/FT,d:0.25/FT});
  });
  boxes(rail,'rail',null); boxes(ties,'sleeper',null);
  /* track beds on both banks: the ballast width of the bridge, 1 ft above the ground (display) */
  const bw=(K.ballast[1]-K.ballast[0])/FT, bx=kwP(0,(K.ballast[0]+K.ballast[1])/2,0)[0], zn=kwP(0,0,0)[2], zs=kwP(xEnd,0,0)[2];
  box(bw,1,zn+4200,bx,0,(zn-4200)/2,'ballast',null); box(bw,1,4600-zs,bx,0,(zs+4600)/2,'ballast',null);
  /* two inspectors on the east walkway, near midspan */
  const p1=kwP(54,W+0.7,0.59+0.025), p2=kwP(57,W+0.7,0.59+0.025); person(p1[0],p1[1],p1[2],'m'); person(p2[0],p2[1],p2[2],'f');
}

/* ===== Retaining wall: geometry of the FHWA LRFD steel girder example, Design Step 7 cantilever abutment ===== */
function buildRetainingWall(){
  const Rw=T('wall'), x0=-40, L=46.875, xc=x0+L/2, yF=VAL.floor, zFace=362;
  /* footing 10'-3" wide x 2'-6" thick: toe 2'-9" (south), stem 3'-6", heel 4'-0" (north, retained side) */
  const toe=2.75, stem=3.5, heel=4, ft=2.5;
  box(L,ft,toe+stem+heel,xc,yF-ft,zFace+toe-(toe+stem+heel)/2,'rwall.fdn',Rw,0,true);
  box(L,15,stem,xc,yF,zFace-stem/2,'rwall',Rw);
  box(L,7,1.25,xc,yF+15,zFace-stem+1.25/2,'rwall',Rw);
  /* retained fill to the top of the wall, 22 ft above the footing (gamma = 120 pcf, Ka = 0.3 in the example) */
  const top=yF+22, zBack=zFace-stem, zTopFill=VAL.zTopN+2*(-top);
  const fill=new THREE.Mesh(new THREE.BoxGeometry(L,22,zBack-zTopFill),mat('ground')); fill.position.set(xc,yF+11,(zBack+zTopFill)/2); fill.receiveShadow=true; scene.add(fill);
  /* fill graded down at 2H:1V beyond each end of the wall (display choice, same slope as the valley banks) */
  [[x0,-1],[x0+L,1]].forEach(([xe,sg])=>{const sh=new THREE.Shape(); sh.moveTo(0,0); sh.lineTo(0,22); sh.lineTo(sg*44,0); sh.lineTo(0,0);
    const w=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:zBack-zTopFill,bevelEnabled:false}),mat('ground')); w.position.set(xe,yF,zTopFill); w.receiveShadow=true; w.castShadow=true; scene.add(w)});
  person(xc-6,yF,zFace+8,'m'); person(xc+4,yF,zFace+10,'f');
}

/* ===== Mixed-use podium building (fictional): 7 x 30 ft by 4 x 30 ft podium over two garage levels, 8 residential floors on a 20 ft grid; sizes from calc_mixed.py (see MODEL_SOURCES) ===== */
const MX={x0:300,z0:-100}, MXCORES=[[25,25],[165,25]]; /* 20 x 20 ft cores, min. corner in plan */
function buildMixed(){
  const Mt=T('mixed'), X=x=>MX.x0+x, Z=z=>MX.z0+z, tg=p=>({...Mt,p});
  const B=30, E=1.25, CP=2.5, CR=1.5, GS=1, RS=8*IN, L3=34, ROOF=114;
  const inCore=(x,z,m=0)=>MXCORES.some(([a,b])=>x>=a-m&&x<=a+20+m&&z>=b-m&&z<=b+20+m);
  const XL=[...Array(8)].map((_,i)=>B*i), ZL=[...Array(5)].map((_,i)=>B*i);
  const bx=(x0,x1,z0,z1,y0,h)=>({x:X((x0+x1)/2),yc:y0+h/2,z:Z((z0+z1)/2),w:x1-x0,h,d:z1-z0});
  /* podium and garage columns 30 x 30 in. (f'c 8,000 psi): P2 to the L3 deck; none inside the cores */
  const pcB=[],pcA=[],ftg=[];
  XL.forEach(x=>ZL.forEach(z=>{ if(inCore(x,z)) return;
    pcB.push(bx(x-E,x+E,z-E,z+E,-22,-12+22)); pcB.push(bx(x-E,x+E,z-E,z+E,-11,-1+11));
    pcA.push(bx(x-E,x+E,z-E,z+E,0,20-3)); pcA.push(bx(x-E,x+E,z-E,z+E,20,L3-10*IN-20));
    if(!inCore(x,z,10)) ftg.push(bx(x-6,x+6,z-6,z+6,-22.5-4,4)); }));
  boxes(pcB,'column',tg('column'),true); boxes(pcA,'column',tg('column'));
  /* foundations: display only, sizes assumed (no geotechnical report): 12 x 12 x 4 ft footings, 5 ft mats under the cores */
  boxes(ftg,'footing',tg('footing'),true);
  boxes(MXCORES.map(([a,b])=>bx(a-10,a+30,b-10,b+30,-22.5-5,5)),'rmat',tg('rmat'),true);
  /* garage: P2 slab on grade 6 in., P1 and L1 flat plates 12 in. with the ramp strip (z 106 to 120) open from x 30 to 155 */
  const gd=[bx(-E,210+E,-E,120+E,-22.5,0.5)];
  /* P1: the upper ramp replaces the deck from x 30 to 180; L1: open over the upper ramp from x 30 to 155, where the clearance would drop below 8'-2" */
  [[-11,180],[0,155]].forEach(([y,xe])=>{ const t=y-GS+(y===0?0.04:0); /* L1 drawn 1/2 in. above the ground plane to avoid z-fighting */
    gd.push(bx(-E,210+E,-E,106,t,GS)); gd.push(bx(-E,30,106,120+E,t,GS)); gd.push(bx(xe,210+E,106,120+E,t,GS)); });
  boxes(gd.slice(0,4),'pgdeck',tg('pgdeck'),true); boxes(gd.slice(4),'pgdeck',tg('pgdeck'));
  /* ramps: 11 ft over 150 ft = 7.33 %, 14 ft lane against the south wall; P2 -> P1 and P1 -> grade, stacked */
  const rl=Math.hypot(150,11), ra=Math.atan2(11,150);
  [-22,-11].forEach(y=>{ const m=new THREE.Mesh(new THREE.BoxGeometry(rl,GS,13.4),mat('pgdeck'));
    m.position.set(X(105),y+5.5-GS/2,Z(112.7)); m.rotation.z=-ra; tagMesh(m,tg('pgdeck'),true); });
  /* basement walls 14 in. (assumed), P2 to grade */
  const bw=14*IN; boxes([bx(-bw/2,bw/2,-E,120+E,-22.5,22.5),bx(210-bw/2,210+bw/2,-E,120+E,-22.5,22.5),bx(-E,210+E,-bw/2,bw/2,-22.5,22.5),bx(-E,210+E,120-bw/2,120+bw/2,-22.5,22.5)],'pgdeck.wall',tg('pgdeck'),true);
  /* stalls 9 x 18 ft, 3 per 30 ft bay, rows 26-44, 44-62 (62 ft module with aisle 62-88) and 88-106; end bays are turning aisles */
  const stl=[]; [-22,-11].forEach((y,k)=>{ [[26,44,34.5],[44,62,53.5],[88,106,96.5]].forEach(([z0,z1,zc],r)=>{
    for(let b=1;b<=5;b++) for(let i=0;i<3;i++){ const xs=B*b+1.5+9*i, xc=xs+4.5; if(inCore(xc,zc,1)) continue;
      stl.push({x:X(xs),yc:y+0.03,z:Z((z0+z1)/2),w:4*IN,h:0.01,d:18}); if(i===2) stl.push({x:X(xs+9),yc:y+0.03,z:Z((z0+z1)/2),w:4*IN,h:0.01,d:18});
      if((b*3+i*7+r*5+k*2)%5<3) car(X(xc),y,Z(zc),true); } }); });
  boxes(stl,'lineW',null);
  /* L2 framing (retail ceiling, amenity floor): slab 8 in., girders 24 x 36 in. on grid lines, beams 18 x 24 in. E-W at mid-bay */
  const rt=[bx(-E,210+E,-E,120+E,20-8*IN,8*IN)];
  XL.forEach(x=>{ for(let j=0;j<4;j++){ const z0=B*j+E, z1=B*(j+1)-E; if(inCore(x,(z0+z1)/2)) continue; rt.push(bx(x-1,x+1,z0,z1,20-3,3)); } });
  ZL.forEach(z=>{ for(let i=0;i<7;i++){ const x0=B*i+E, x1=B*(i+1)-E; if(inCore((x0+x1)/2,z)) continue; rt.push(bx(x0,x1,z-1,z+1,20-3,3)); } });
  [15,45,75,105].forEach(z=>{ for(let i=0;i<7;i++){ const x0=B*i+1, x1=B*(i+1)-1; if(inCore((x0+x1)/2,z)) continue; rt.push(bx(x0,x1,z-0.75,z+0.75,20-2,2)); } });
  /* L3 podium deck 10 in.; courtyard framing: girders 30 x 42 in., beams 24 x 30 in. */
  rt.push(bx(-E,210+E,-E,120+E,L3-10*IN,10*IN));
  [90,120].forEach(x=>rt.push(bx(x-1.25,x+1.25,90+E,120,L3-3.5,3.5)));
  [90,120].forEach(z=>rt.push(bx(75,135,z-1.25,z+1.25,L3-3.5,3.5)));
  [75,105].forEach(z=>rt.push(bx(75,135,z-1,z+1,L3-2.5,2.5)));
  boxes(rt,'retail',tg('retail'));
  /* transfer girders at the top of Level 2: primary 48 x 72 in. N-S on podium lines (z 0 to 90), secondary 36 x 60 in. E-W on residential lines z 5, 25, 45, 65 */
  const xg=[];
  XL.forEach(x=>{ const segs=MXCORES.some(([a])=>x>=a&&x<=a+20)?[[0,25],[45,90]]:[[0,90]]; segs.forEach(([z0,z1])=>xg.push(bx(x-2,x+2,z0||-E,z1,L3-6,6))); });
  [5,25,45,65].forEach(z=>{ const segs=(z===25||z===45)?[[0,25],[45,165],[185,210]]:[[0,210]]; segs.forEach(([x0,x1])=>xg.push(bx(x0||-E,x1===210?210+E:x1,z-1.5,z+1.5,L3-5,5))); });
  boxes(xg,'xfer',tg('xfer'));
  /* transfer slab zone 48 in. under the side wings */
  boxes([bx(-E,75,70,120+E,L3-4,4),bx(135,210+E,70,120+E,L3-4,4)],'flat',tg('flat'));
  /* residential: 18 in. columns on the 20 ft grid (offset 5 ft from the podium grid), flat plates 8 in., U plan around the courtyard */
  const rc=[], rcols=[];
  for(let x=5;x<=205;x+=20) [5,25,45,65].forEach(z=>rcols.push([x,z]));
  [5,25,45,65,145,165,185,205].forEach(x=>[85,105].forEach(z=>rcols.push([x,z])));
  for(let y=L3;y<ROOF;y+=10) rcols.forEach(([x,z])=>{ if(inCore(x,z)) return; rc.push(bx(x-CR/2,x+CR/2,z-CR/2,z+CR/2,y,10-RS)); });
  boxes(rc,'column',tg('column'));
  const U=[[0,0],[210,0],[210,110],[140,110],[140,70],[70,70],[70,110],[0,110]].map(([x,z])=>[X(x),Z(z)]);
  for(let y=L3+10;y<=ROOF;y+=10) slab(U,y,RS,'rslab',tg('rslab'));
  /* cores: special RC shear walls 16 in., continuous from P2 to the roof */
  const cw=[], wt=16*IN, Hc=ROOF+22.5;
  MXCORES.forEach(([a,b])=>{ cw.push(bx(a-wt/2,a+20+wt/2,b-wt/2,b+wt/2,-22.5,Hc)); cw.push(bx(a-wt/2,a+20+wt/2,b+20-wt/2,b+20+wt/2,-22.5,Hc));
    cw.push(bx(a-wt/2,a+wt/2,b+wt/2,b+20-wt/2,-22.5,Hc)); cw.push(bx(a+20-wt/2,a+20+wt/2,b+wt/2,b+20-wt/2,-22.5,Hc)); });
  boxes(cw,'rshear',tg('rshear'));
  /* storefront on the street (north) side: mullions 4 x 6 in. at 5 ft and a head at 17 ft (display) */
  const sf=[]; for(let x=0;x<=210;x+=5) sf.push(bx(x-2*IN,x+2*IN,-E-0.5,-E,0,17)); sf.push(bx(0,210,-E-0.5,-E,16.5,0.5));
  boxes(sf,'carcab',Mt);
  /* courtyard planting: 2 ft soil (display) */
  const soil=new THREE.Mesh(new THREE.BoxGeometry(50,2,36),mat('ground')); soil.position.set(X(105),L3+1,Z(94)); tagMesh(soil,Mt);
  /* OSHA guardrails at the roof edge and the exposed podium-deck edge */
  for(let i=0;i<U.length;i++){const a=U[i],b=U[(i+1)%U.length]; guardrail(a[0],a[1],b[0],b[1],ROOF,tg('construction'))}
  [[[-E,110],[-E,120+E]],[[-E,120+E],[210+E,120+E]],[[210+E,120+E],[210+E,110]]].forEach(([a,b])=>guardrail(X(a[0]),Z(a[1]),X(b[0]),Z(b[1]),L3,tg('construction')));
  /* people: street front, grocery hall, courtyard, roof crew */
  [[15,-6],[48,-8],[96,-5],[140,-7],[188,-6],[60,40],[120,20],[150,50]].forEach(([x,z],i)=>person(X(x),0,Z(z),i%2?'f':'m'));
  [[74,100],[100,116],[135,80],[30,115]].forEach(([x,z],i)=>person(X(x),L3,Z(z),i%2?'m':'f'));
  [[60,30],[150,40],[30,90]].forEach(([x,z],i)=>person(X(x),ROOF,Z(z),i%2?'f':'m'));
}

/* ===== Concrete girder road bridge: the case study of Vereecken, Botte, Caspeele and Lombaert (IALCCE 2025) =====
   Slab and girders from Fig. 1 of the paper, in metres, turned into feet here. The paper has a road under the bridge;
   in the town it carries the east-west street across a canal, from one quay to the other, the way the railway bridge
   crosses the valley. The canal runs 7° off north-south from the north edge of the site to the valley bank, drops over
   a weir and joins the canal under the railway bridge; its quay walls follow it, which gives the 7° skew. Across the
   bridge u runs north to south from the joint between the two parts; along it s runs east from midspan; a point (u, s)
   lies at x = GB.x + (s + u tan 7°), z = GB.z + u. The canal, its walls, the abutments and the sidewalks are display
   (see MODEL_SOURCES). */
const GB={x:-180, z:-140, skew:7*D2R, L:13, web:0.885, slab:0.2, joint:0.02, surf:0.25}; /* surf: the street's surfacing on the slab, 3 in. (display) */
/* one part from its outer edge: [start, width] of the edge girder, the five inner girders and the member at the joint;
   the slab overhang outside the edge girder (0.43 m) is scaled from the figure, which does not dimension it */
const GB_PART=(()=>{ const g=[[0.43,0.570]]; let u=0.43+0.570+2.750;
  for(let i=0;i<5;i++){ g.push([u,0.5]); u+=0.5+(i<4?1.833:0.716) } g.push([u,0.2]); return {g,w:u+0.2} })();
/* the canal: centre line, quay wall faces 19.2 ft and outer faces 19.2 ft + 1.2 m from it (square to the canal); the
   water 11 ft below the street (2.2 m clear under the girders) as far as the valley bank, where a weir drops it to the
   valley floor, and on across the floor to the canal under the railway bridge; the bed 4 ft below the water */
const CUT=(()=>{ const t=Math.tan(GB.skew), c=Math.cos(GB.skew), half=2*GB_PART.w+GB.joint, zN=GB.z-half/2/FT, zS=GB.z+half/2/FT;
  const wl=-11, zW=VAL.zTopN-2*wl, yr=wl-4;
  return {xc:z=>GB.x+(z-GB.z)*t, face:19.2/c, out:(19.2+1.2/FT)/c, z0:-4200, zN, zS, yr, wl, zW,
    prof:[[-4200,wl],[zW,wl],[zW+3,VAL.floor+0.02],[505,VAL.floor+0.02]]} })();
function cutY(z){ const P=CUT.prof; for(let i=1;i<P.length;i++){ const [za,ya]=P[i-1], [zb,yb]=P[i]; if(z<=zb) return ya+(yb-ya)*(z-za)/(zb-za) } return VAL.floor }
function buildGirderBridge(){
  const Tg=T('rcb'), tn=Math.tan(GB.skew), cs=Math.cos(GB.skew), L=GB.L, W=2*GB_PART.w+GB.joint;
  const P=(u,s)=>[GB.x+(s+u*tn)/FT, GB.z+u/FT];
  const yd=-GB.surf, yb=yd-(GB.web+GB.slab)/FT, ys=yd-GB.slab/FT;
  const quad=(a,b,c,d,mkey,recv=true)=>{ const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute([...a,...b,...c,...a,...c,...d],3)); g.computeVertexNormals();
    const m=new THREE.Mesh(g,mat(mkey)); m.receiveShadow=recv; m.material.side=THREE.DoubleSide; scene.add(m); return m };
  /* --- the bridge: the two parts, north (u < 0) and south (u > 0), mirror images about the joint --- */
  const gird=[], trans=[], guard=[];
  [[-W/2,1],[W/2,-1]].forEach(([edge,dir])=>{
    const at=t=>edge+dir*t, uIn=at(GB_PART.w);
    GB_PART.g.forEach(([t,w],i)=>{ const uc=at(t+w/2), [x,z]=P(uc,0), deep=i===GB_PART.g.length-1?0.48:GB.web; /* joint member about 0.48 m, scaled */
      gird.push({x,yc:ys-deep/FT/2,z,w:L/FT,h:deep/FT,d:w/FT}) });
    slab([P(edge,-L/2),P(uIn,-L/2),P(uIn,L/2),P(edge,L/2)],yd,GB.slab/FT,'rcb',Tg);
    /* transverse girders at the ends and quarter points (0.30 x 0.60 m, display), along the skew */
    const u1=at(GB_PART.g[0][0]), u2=at(GB_PART.w), um=(u1+u2)/2;
    for(let k=0;k<5;k++){ const s=-L/2+0.15+k*(L-0.3)/4, [x,z]=P(um,s); trans.push({x,yc:ys-0.3/FT,z,w:0.3*cs/FT,h:0.6/FT,d:Math.abs(u2-u1)/cs/FT,ry:GB.skew}) }
    /* parapet along the outer edge, wall to wall (1.0 m high, display) */
    const ug=edge+dir*0.15, [gx,gz]=P(ug,0); guard.push({x:gx,yc:yd+0.5/FT,z:gz,w:2*CUT.out,h:1.0/FT,d:0.25/FT});
  });
  boxes(gird,'rcb.beam',Tg); boxes(trans,'rcb.beam',Tg); boxes(guard,'rcb.guard',Tg);
  /* abutments, part of the quay walls: girder seats on the wall, a backwall to the street, footings (display) */
  const abut=[], ftg=[], sF=CUT.face*FT, sO=CUT.out*FT;
  [-1,1].forEach(sg=>{
    const wall=(s0,s1,y0,y1,list)=>{ const [x,z]=P(0,sg*(s0+s1)/2); list.push({x,yc:(y0+y1)/2,z,w:(s1-s0)*cs/FT,h:y1-y0,d:W/cs/FT,ry:GB.skew}) };
    wall(sF,sO,CUT.yr,yb,abut); wall(L/2+0.03,sO,yb,yd,abut); wall(sF-0.6,sO+1.2,CUT.yr-1/FT,CUT.yr,ftg);
  });
  boxes(abut,'rcb.wall',Tg); boxes(ftg,'rcb.fdn',Tg,true);
  /* sidewalks over the rest of the deck, outside the street and its sidewalks (display) */
  [[-W/2+0.4,(-168-GB.z)*FT],[(-112-GB.z)*FT,W/2-0.4]].forEach(([u1,u2])=>{ const V=(u,s)=>{const [x,z]=P(u,s); return [x,0.03,z]};
    quad(V(u1,-sO),V(u2,-sO),V(u2,sO),V(u1,sO),'walk',false) });
  /* --- the canal: quay walls of concrete on both sides and the water between them (display) --- */
  const C=CUT, Y=cutY, top=z=>z<=VAL.zTopN?0:groundY(z), xs=(z,o)=>C.xc(z)+o, sq=19.2;
  const breaks=[C.z0,C.zN,C.zS,VAL.zTopN,C.zW,C.zW+3,VAL.zToeN];
  for(let i=0;i<breaks.length-1;i++){ const za=breaks[i], zb=breaks[i+1]; if(za===C.zN) continue; /* under the deck the abutments take over */
    [-1,1].forEach(sg=>{ const f=sg*C.face, o=sg*C.out;
      quad([xs(za,f),Y(za)-1,za],[xs(za,f),top(za),za],[xs(zb,f),top(zb),zb],[xs(zb,f),Y(zb)-1,zb],'walk');
      quad([xs(za,f),top(za)+0.01,za],[xs(za,o),top(za)+0.01,za],[xs(zb,o),top(zb)+0.01,zb],[xs(zb,f),top(zb)+0.01,zb],'walk') }) }
  /* railings on the quays: 42 in. top rail and posts at 8 ft (display) */
  const rails=[];
  [[C.z0,C.zN],[C.zS,VAL.zTopN]].forEach(([za,zb])=>[-1,1].forEach(sg=>{ const o=sg*(C.face+C.out)/2, xa=xs(za,o), xb=xs(zb,o), len=Math.hypot(xb-xa,zb-za);
    rails.push({x:(xa+xb)/2,yc:42*IN,z:(za+zb)/2,w:2*IN,h:2*IN,d:len,ry:GB.skew});
    for(let k=0;k<=Math.round(len/8);k++){ const z=za+(zb-za)*k/Math.round(len/8); rails.push({x:xs(z,o),yc:21*IN,z,w:2*IN,h:42*IN,d:2*IN}) } }));
  boxes(rails,'rail',null);
  /* the water: level to the weir, down its face, then across the valley floor to the canal under the railway bridge */
  const P2=C.prof;
  for(let i=1;i<P2.length;i++){ const [za,ya]=P2[i-1], [zb,yb2]=P2[i];
    quad([xs(za,-C.face),ya,za],[xs(za,C.face),ya,za],[xs(zb,C.face),yb2,zb],[xs(zb,-C.face),yb2,zb],'water') }
  /* the weir at the bank, and the valley road over the channel on a culvert with a 32 in. parapet each side (display) */
  boxes([{x:C.xc(C.zW+0.75),yc:(C.wl+VAL.floor)/2,z:C.zW+0.75,w:2*sq,h:C.wl-VAL.floor,d:1.5,ry:GB.skew},
    ...[444.5,469.5].map(z=>({x:C.xc(z),yc:VAL.floor+16*IN,z,w:2*sq,h:32*IN,d:1,ry:GB.skew}))],'walk',null);
  /* a canal boat, 40 x 10 ft (display) */
  { const zb=-330, k=[{x:C.xc(zb),yc:C.wl+1,z:zb,w:10,h:3,d:40,ry:GB.skew}]; boxes(k,'carcab',null);
    boxes([{x:C.xc(zb-4),yc:C.wl+3.4,z:zb-4,w:8,h:1.8,d:22,ry:GB.skew}],'walk',null) }
  /* two people on the east quay by the bridge, people on its sidewalks, a car on the bridge */
  [[-12,'m'],[-16,'f']].forEach(([dz,sx])=>person(xs(C.zN+dz,C.out+4),0,C.zN+dz,sx));
  [[-12.5,-3,'f'],[-11.8,2,'m'],[12.4,0,'m']].forEach(([u,s,sx])=>{ const [x,z]=P(u,s); person(x,0,z,sx) });
  { const [x,z]=P(-4.5,-1.5); car(x,0,z,false,{face:-1}) }
}

function applyTheme(){
  if(!renderer) return;
  const bg=new THREE.Color(css('--bg')); scene.fog=new THREE.Fog(bg,1400,3600);
  /* sky: a little deeper overhead, the page background at the horizon, where the ground fades into it */
  { const c=sky.image, g=c.getContext('2d'); c.width=2; c.height=256; const gr=g.createLinearGradient(0,0,0,256); gr.addColorStop(0,css('--sky')); gr.addColorStop(.5,css('--bg')); gr.addColorStop(1,css('--bg')); g.fillStyle=gr; g.fillRect(0,0,2,256); sky.needsUpdate=true; scene.background=sky }
  const st=b=>PARTS[b]?({done:css('--done'),prog:css('--prog'),plan:css('--concrete')}[PARTS[b].status]):css('--concrete');
  const rk=b=>css('--'+partSev(b==='rwall'?'wall2':b));
  for(const [k,m] of Object.entries(matCache)){ const b=baseOf(k); if(b in KIND) m.color.set(mode==='type'?css('--m-'+kindOf(k)):mode==='risk'?rk(b):st(b)) }
  if(terrain){ terrain.material.color.set(0xeeeeee); paintSheet() }
  const fix={ground:'--ground',road:'--road',walk:'--walk',lineW:'--lineW',lineY:'--lineY',people:'--person',car:'--car',carcab:'--carcab',water:'--water',ballast:'--ballast',rail:'--rail',sleeper:'--sleeper'};
  for(const [k,v] of Object.entries(fix)) if(matCache[k]) matCache[k].color.set(css(v));
  if(inkLines){ inkLines.material.color.set(css('--edge')); inkLines.material.opacity=+css('--edgeA')||.5 }
  if(markMat) markMat.color.set(css('--edge'));
  LABELS.forEach(l=>l.paint());
  highlight();
}
function highlight(){
  const sel=new THREE.Color(css('--sel'));
  for(const m of Object.values(matCache)) m.emissive&&m.emissive.set(0x000000);
  /* only a chosen part glows, and lightly, so its member color still reads; a whole structure is marked by its tag and the panel */
  const key=current.p;
  if(key) for(const [k,m] of Object.entries(matCache)) if(baseOf(k)===key) m.emissive.copy(sel).multiplyScalar(.3);
}

/* ===== Annotation: name tags and grid marks, drawn the way a drawing labels its views ===== */
const LABELS=[], TAGS=[]; let tags=null, markMat=null;
/* a small text picture that always faces the viewer; draw(g) returns its width in canvas pixels (height H) */
function label(H,draw,fixed){
  const c=document.createElement('canvas'), t=new THREE.CanvasTexture(c);
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthTest:!fixed,depthWrite:false,sizeAttenuation:!fixed,fog:false}));
  const L={sp,fixed,size:1,k:1,w:H,fit(){ sp.scale.set(L.size*L.k*L.w/H,L.size*L.k,1) },
    paint(){ const g=c.getContext('2d'); c.height=H; c.width=1024; L.w=Math.ceil(draw(g,true)); c.width=L.w; draw(c.getContext('2d'),false); t.needsUpdate=true; L.fit() }};
  LABELS.push(L); return L;
}
const FONT=w=>`${w} 56px "Hanken Grotesk","Arial Narrow",Arial,sans-serif`;
/* name tag: number in a circle, the name on a landing line, at the top of a leader from the structure */
const ANCHOR={bldg:[0,161,0,180],res:[210,234.25,-53,254],park:[233,30,155,60],wall:[-16.56,-7.15,359.1,30,1],bridge:[-300,59.3,470.8,120,1],mixed:[405,114,-65,134],rcb:[-180,0,-140,100,0]};
function buildTags(){
  tags=new THREE.Group(); markMat=new THREE.LineBasicMaterial({transparent:true,opacity:.85});
  Object.entries(STRUCTURES).forEach(([k,S],i)=>{
    const a=ANCHOR[k]; if(!a) return; const top=a[3], no=String((/type (\d+)/.exec(S.phase)||[0,i+1])[1]), name=S.name.toUpperCase();
    const L=label(96,(g,measure)=>{
      g.font=FONT(700); const w=g.measureText(name).width, W=Math.ceil(104+w+18); if(measure) return W;
      const ink=css('--ink'), paper=css('--panel');
      g.textBaseline='middle'; g.font=FONT(700);
      g.globalAlpha=.9; g.fillStyle=paper; g.fillRect(46,6,W-46,82); g.globalAlpha=1;
      g.fillStyle=ink; g.fillText(name,104,48); g.fillRect(0,88,W,5);
      g.beginPath(); g.arc(46,46,40,0,Math.PI*2); g.fillStyle=paper; g.fill(); g.lineWidth=5; g.strokeStyle=ink; g.stroke();
      g.fillStyle=ink; g.textAlign='center'; g.fillText(no,46,49); g.textAlign='left'; return W;
    },true);
    L.size=0.023; L.sp.center.set(a[4]?1:0,0.06); /* a[4]: the tag runs to the left of its leader */ L.sp.position.set(a[0],top,a[2]); L.sp.renderOrder=10;
    const G=new THREE.Group(); G.userData.key=k; G.add(L.sp);
    G.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(a[0],a[1],a[2]),new THREE.Vector3(a[0],top,a[2])]),markMat)); TAGS.push(G); tags.add(G);
  });
  scene.add(tags);
}
/* grid marks at the office building: lines A to D and 1 to 8 (FEMA P-751 Ch. 7), outside the south and west faces */
function buildGridMarks(){
  const pos=[], Y=0.1, out=26, mark=(txt,x,z)=>{
    const L=label(96,(g,measure)=>{ if(measure) return 96; const ink=css('--ink');
      g.beginPath(); g.arc(48,48,42,0,Math.PI*2); g.fillStyle=css('--panel'); g.fill(); g.lineWidth=5; g.strokeStyle=ink; g.stroke();
      g.fillStyle=ink; g.font=FONT(600); g.textAlign='center'; g.textBaseline='middle'; g.fillText(txt,48,51); return 96 },false);
    L.size=9; L.sp.position.set(x,4.6,z); tags.add(L.sp) };
  /* dash-dot centre lines: 6 ft dash, 1.5 ft gap, 1 ft dot, 1.5 ft gap */
  const dashdot=(x0,z0,x1,z1)=>{ const n=Math.hypot(x1-x0,z1-z0), ux=(x1-x0)/n, uz=(z1-z0)/n; let t=0, k=0;
    while(t<n){ const l=k%2?1:6, e=Math.min(n,t+l); pos.push(x0+ux*t,Y,z0+uz*t,x0+ux*e,Y,z0+uz*e); t=e+1.5; k++ } };
  [['A',-50],['B',-10],['C',10],['D',50]].forEach(([t,x])=>{ dashdot(x,108.5,x,108.5+out); mark(t,x,108.5+out+4.6) });
  for(let i=0;i<8;i++){ const z=-105+30*i; dashdot(-53.5,z,-53.5-out,z); mark(String(i+1),-53.5-out-4.6,z) }
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  const ln=new THREE.LineSegments(g,markMat); tags.add(ln);
  if(document.fonts&&document.fonts.load) document.fonts.load(FONT(700)).then(()=>LABELS.forEach(l=>l.paint())).catch(()=>{});
}
let showBelow=false;
function setBelow(on){ showBelow=on; belowGrade.forEach(m=>{m.visible=on}); if(inkBelow) inkBelow.visible=on; if(terrain){terrain.material.transparent=on; terrain.material.opacity=on?0.28:1; terrain.material.depthWrite=!on; terrain.material.needsUpdate=true} }
function setupPicking(canvas){
  const ray=new THREE.Raycaster(), v=new THREE.Vector2(); let down=null;
  const hit=e=>{const r=canvas.getBoundingClientRect(); v.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1); ray.setFromCamera(v,camera);
    const objs=showBelow?pickables:pickables.filter(o=>!belowGrade.includes(o)); const h=ray.intersectObjects(objs,false); return h[0]&&h[0].object.userData};
  canvas.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY]});
  canvas.addEventListener('pointerup',e=>{
    if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5) return;
    const u=hit(e); if(!u||!u.s) return;
    if(u.s!==current.s) select(u.s,null,true); else if(u.p) select(u.s,u.p,false);
  });
  canvas.addEventListener('pointermove',e=>{ if(e.buttons) return; const u=hit(e); canvas.style.cursor=(u&&u.s)?'pointer':'grab' });
}
function select(s,p,move){
  current={s,p}; render(); if(!renderer) return; highlight();
  if(move){ const S=STRUCTURES[s]; fly(new THREE.Vector3(...S.cam),new THREE.Vector3(...S.target)) }
}
function fly(pos,tgt){
  if(reduce){camera.position.copy(pos);controls.target.copy(tgt);return}
  tween={t:0,s0:performance.now(),p0:camera.position.clone(),t0:controls.target.clone(),p1:pos,t1:tgt};
}
function loop(){
  requestAnimationFrame(loop);
  if(tween){tween.t=Math.min(1,(performance.now()-tween.s0)/1400); const k=1-Math.pow(1-tween.t,3);
    camera.position.lerpVectors(tween.p0,tween.p1,k); controls.target.lerpVectors(tween.t0,tween.t1,k); if(tween.t>=1) tween=null}
  controls.update();
  /* near plane follows the zoom: a fixed 1 ft near plane with a 6000 ft far plane leaves too little depth precision at the overview distance */
  const nr=Math.min(20,Math.max(0.5,camera.position.distanceTo(controls.target)/150)); if(Math.abs(nr-camera.near)>0.01){camera.near=nr; camera.updateProjectionMatrix()}
  /* name tags show in the wide views only; close to one structure they would run off the frame or sit half behind it */
  if(tags&&tags.visible){ const far=camera.position.distanceTo(controls.target)>900; for(const t of TAGS) t.visible=far }
  renderer.render(scene,camera);
}
document.getElementById('overview').addEventListener('click',()=>siteView());
document.getElementById('below').addEventListener('click',e=>{const b=e.currentTarget; const on=b.getAttribute('aria-pressed')!=='true'; b.setAttribute('aria-pressed',on); setBelow(on)});

/* ===== Embedded in the home page (owner, 2026-12-08) =====
   The home page shows this town in an iframe right under its headline. Two things differ there:
   1. The first view stands further back, so the whole office building shows with the street, the tower and the bridge
      around it; a narrow stage stands back more, so the building still fits.
   2. The page keeps the scroll wheel: zoom wakes when the visitor clicks the model and sleeps when the pointer leaves it.
      On a touch screen the model stays still until it is tapped, so a swipe over it scrolls the page; it sleeps again
      when the visitor taps outside the town. */
const embedded=(()=>{try{return window.self!==window.top}catch(e){return true}})();
/* inside the home page the link back to it is not needed */
if(embedded) document.documentElement.classList.add('embedded');
let sleep=null;
/* the home page's first view of the office building, standing back so the street and the neighbours show */
/* The whole site in view. The view is set for a wide screen; on a narrow or tall stage (a phone) the camera stands
   further back along the same line, so all seven structures still fit across the frame. */
const SITE_POS=[-700,410,860], SITE_TGT=[-30,30,260];
function siteView(back=1){
  const t=new THREE.Vector3(...SITE_TGT), k=back*Math.max(1,Math.pow(1.45/camera.aspect,0.9));
  fly(new THREE.Vector3(...SITE_POS).sub(t).multiplyScalar(k).add(t),t);
}
const narrowStage=()=>camera.aspect<1.05;
/* first view inside the home page: the office building on a wide stage, the whole site on a phone */
function homeView(){
  if(narrowStage()) return siteView();
  const S=STRUCTURES.bldg, t=new THREE.Vector3(...S.target), k=Math.max(1.45,Math.min(2,1.45/camera.aspect));
  fly(new THREE.Vector3(...S.cam).sub(t).multiplyScalar(k).add(t),t);
}
function embed(){
  const canvas=renderer.domElement, hint=document.querySelector('.hint'), touch=matchMedia('(pointer: coarse)').matches;
  const wake=on=>{
    controls.enableZoom=on; if(touch) controls.enabled=on;
    if(!hint) return;
    if(touch){ const L=document.getElementById('legend'); hint.textContent='Tap the model to orbit and zoom'; hint.style.display=on?'none':'block'; hint.style.bottom=((L?L.offsetHeight:38)+22)+'px' }
    else hint.textContent=(on?'Drag to orbit · scroll to zoom':'Drag to orbit · click, then scroll to zoom')+' · click a part';
  };
  wake(false); sleep=()=>wake(false);
  canvas.addEventListener('pointerup',()=>wake(true));
  canvas.addEventListener('pointerleave',e=>{ if(e.pointerType==='mouse') wake(false) });
  addEventListener('blur',()=>wake(false));
  homeView();
}

/* The home page's one-time intro shows this town full screen behind its own text. setIntro(true) hides the town's
   panels, turns the model slowly and stands back for the whole site; setIntro(false) gives the town back as it is
   embedded. introFacts() counts, for each structure, what is written for it, so the intro shows real numbers. */
function setIntro(on){
  const root=document.documentElement, was=root.classList.contains('intro');
  if(!renderer||!controls){ root.classList.toggle('intro',on); return false }
  const go=()=>{
    root.classList.toggle('intro',on); introTheme=on; applySiteTheme(); applyTheme();
    resize(); controls.autoRotate=on&&!reduce; controls.autoRotateSpeed=0.45; if(tags) tags.visible=!on;
    if(on){ controls.enabled=false; siteView(narrowStage()?1.05:0.97) }
    else { controls.enabled=true; if(sleep) sleep(); select('bldg',null,false); homeView() }
  };
  if(on||!was||reduce){ go(); return true }
  /* leaving: the dark sheet fades out, then the town comes back in the site's theme with its panels */
  const app=document.querySelector('.app'); app.style.transition='opacity .2s'; app.style.opacity='0';
  setTimeout(()=>{ go(); app.style.transition='opacity .45s'; app.style.opacity='1' },210);
  return true;
}
function introFacts(){
  const out={};
  for(const [k,S] of Object.entries(STRUCTURES)){
    const parts=S.parts||[];
    out[k]={name:S.name,status:S.status,parts:parts.length,
      checks:parts.reduce((n,p)=>n+((PARTS[p]||{}).checks||[]).length,(S.checks||[]).length),
      cards:parts.reduce((n,p)=>n+(TRAPS[p]||[]).length,(TRAPS[SKEY[k]]||[]).length),
      tasks:new Set([...(S.scen||[]),...parts.flatMap(p=>(PARTS[p]||{}).scen||[])]).size};
  }
  return out;
}

render();
if(window.THREE&&THREE.OrbitControls){ init(); select('bldg',null,true); if(embedded&&renderer&&controls) embed(); else if(renderer&&narrowStage()) siteView() } else { document.getElementById('fallback').hidden=false }

