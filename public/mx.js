// Marker overview. Which slides and which result: the lecturer's marker list 2026 (mk.js) and the lectures.
// "hvad" = short explanation from textbook knowledge (not the lecturer's words).
// Result codes: "+" positive, "-" negative, "tab" lost (abnormal), "abr" aberrant (abnormal), "blok" block-positive, "vt" wild-type (normal),
// "lav"/"høj" low/high level, "mut" mutation/genetic finding, "s" serum, "u" urine.
window.SLIDES = {c1:"HSIL / CIN3",c2:"Condyloma / CIN1",c3:"Squamous cell carcinoma",c4:"Cervical adenocarcinoma",c5:"Hyperplasia without atypia",c6:"Endometrioid adenocarcinoma",c7a:"Serous carcinoma (endometrium)",c7b:"SEIC",c7c:"Clear cell carcinoma",c8a:"Leiomyoma",c8b:"Leiomyosarcoma",c9a:"Endometriosis",c9b:"Adenomyosis",c10:"Corpus luteum cyst",c11:"Polycystic ovary",c12:"Serous cystadenoma",c13:"Mucinous cystadenoma",c14:"Mucinous borderline",c15:"Serous borderline",c16:"HGSC",c17:"Mucinous adenocarcinoma",c18:"Brenner tumour",c19a:"Mature teratoma",c19b:"Immature teratoma",c19c:"Dysgerminoma",c20:"Granulosa cell tumour",c21:"Leydig cell tumour",c22:"Tubal pregnancy",c23:"Complete mole",c24:"Choriocarcinoma",c25:"Placental infarct",c26:"Toxoplasma villitis",c27:"Testicular atrophy",c28:"Non-seminoma",c29:"Seminoma",c30:"Neuroblastoma",c31:"Embryonal rhabdomyosarcoma",c32:"Wilms tumour",c33:"RDS",c34:"Cystic renal dysplasia"};
window.MXG = [
 {id:"lineage", t:"What kind of cell is it?", d:"Lineage markers show what the tumour is made of. They are used when morphology isn't enough, or when two tumours look alike.", sub:[
  {t:"Müllerian epithelium (tube, endometrium, ovarian surface)", m:[
   {k:"PAX8", hvad:"Transcription factor in Müllerian epithelium (and kidney). Positive points to a gynaecological origin, e.g. against a metastasis from the gut.", u:[["c15","+"],["c16","+"],["c17","-","usually focal or negative; can rule out metastasis"]]},
   {k:"WT1", hvad:"Positive in serous tumours of the tube/ovary. (WT1 as a <i>gene</i> in Wilms tumour is something else, see genetics.)", u:[["c15","+"],["c16","+"]]}]},
  {t:"Sex cord–stroma (granulosa, Leydig)", m:[
   {k:"Inhibin", hvad:"Hormone from sex cord–stromal cells. Positive in granulosa and Leydig cell tumours, and measurable in serum in granulosa cell tumour.", u:[["c20","+"],["c21","+"]]},
   {k:"SF1", hvad:"Transcription factor in steroid-producing cells. Positive in sex cord–stromal tumours.", u:[["c20","+"],["c21","+","mentioned in the lecture"]]},
   {k:"FOXL2", hvad:"Transcription factor in granulosa cells. The FOXL2 mutation is almost specific for the adult type.", u:[["c20","+"]]},
   {k:"Melan-A", hvad:"Positive in steroid-producing cells such as Leydig cells.", u:[["c21","+"]]}]},
  {t:"Germ cells", m:[
   {k:"OCT3/4", hvad:"Nuclear stem cell transcription factor. Positive in seminoma/dysgerminoma (and embryonal carcinoma).", u:[["c19c","+"],["c29","+"]]},
   {k:"SALL4", hvad:"Stem cell marker in germ cell tumours. Can also highlight immature elements.", u:[["c19c","+"],["c29","+"],["c19b","+","highlights immature elements (with SOX2)"]]},
   {k:"PLAP", hvad:"Placental alkaline phosphatase. Positive in seminoma/dysgerminoma and in trophoblast.", u:[["c19c","+"],["c29","+"],["c24","+"]]},
   {k:"c-KIT", hvad:"Membrane receptor (CD117) on seminoma/dysgerminoma cells.", u:[["c19c","+"],["c29","+"]]},
   {k:"D2-40", hvad:"Membrane marker (podoplanin) on seminoma/dysgerminoma cells.", u:[["c19c","+"],["c29","+"]]},
   {k:"CD30", hvad:"Marks embryonal carcinoma.", u:[["c28","+","embryonal carcinoma component"]]},
   {k:"AFP", hvad:"Alpha-fetoprotein from yolk sac tumour. Measurable in serum.", u:[["c28","+","yolk sac component"]]}]},
  {t:"Trophoblast", m:[
   {k:"hCG", hvad:"Hormone from syncytiotrophoblast. Positive in choriocarcinoma and in choriocarcinoma components. Also measured in serum.", u:[["c24","+"],["c28","+","choriocarcinoma component"]]},
   {k:"hPL", hvad:"Human placental lactogen from trophoblast.", u:[["c24","+"]]}]},
  {t:"Epithelium in general", m:[
   {k:"EMA and cytokeratin", hvad:"Epithelial markers. The lecturer: EMA separates carcinoma from granulosa cell and germ cell tumours. But choriocarcinoma is positive too, so here they don't help.", u:[["c24","+","no help against carcinoma"],["c20","-"],["c21","-"]]}]},
  {t:"Muscle", m:[
   {k:"Actin, desmin, caldesmon", hvad:"Smooth muscle. Desmin also stains skeletal muscle and myofibroblasts.", u:[["c8a","+"],["c8b","+"],["c31","+","desmin, but not enough on its own"]]},
   {k:"Myogenin, MYF4, MyoD1", hvad:"Skeletal muscle–specific transcription factors. At least two of three should be positive in rhabdomyosarcoma.", u:[["c31","+"]]}]},
  {t:"Other lineages", m:[
   {k:"CEA", hvad:"Mucinous and gastrointestinal tumours. Measurable in serum.", u:[["c14","+"],["c17","+"]]},
   {k:"GATA3", hvad:"Urothelial marker. The nests of a Brenner tumour resemble urothelium.", u:[["c18","+"]]},
   {k:"Napsin A, HNF1β", hvad:"Mark clear cell carcinoma.", u:[["c7c","+"]]},
   {k:"CD10", hvad:"Endometrial stroma. Highlights the stroma around the glands in endometriosis.", u:[["c9a","+"]]},
   {k:"Neural markers", hvad:"Neuroblastoma expresses neural markers, but the diagnosis is morphological.", u:[["c30","+","usually unnecessary"]]},
   {k:"Toxoplasma antibody", hvad:"Stains the parasite itself.", u:[["c26","+"]]}]}]},
 {id:"pathway", t:"What drives the tumour?", d:"These markers tell you which route the tumour took. Note that <b>loss</b> of staining is often the abnormal finding.", sub:[
  {t:"HPV pathway", m:[
   {k:"p16", hvad:"Cell cycle inhibitor that accumulates when HPV E7 knocks out Rb. <b>Block-positive</b> = strong staining in a continuous band. In the cervix a surrogate for high-risk HPV. But endometrial serous carcinoma is also block-positive without HPV, so read p16 together with p53.", u:[["c1","blok"],["c3","blok"],["c4","blok","or aberrant p53 if HPV-independent"],["c7b","blok","no HPV"],["c7a","blok","no HPV"]]},
   {k:"HPV", hvad:"High-risk HPV 16 and 18: E6 degrades p53, E7 inactivates Rb.", u:[["c1","mut"],["c3","mut"],["c4","mut","routine"]]},
   {k:"Ki-67", hvad:"Proliferation marker: the fraction of cells in cycle.", u:[["c1","høj"],["c3","høj"],["c7b","høj"],["c7a","høj"]]}]},
  {t:"TP53 pathway (high-grade)", m:[
   {k:"p53", hvad:"Mutant p53 stains <b>aberrantly</b>: either strongly in nearly all nuclei or not at all (null). Both mean a TP53 mutation. Wild-type stains patchily.", u:[["c7b","abr"],["c7a","abr"],["c16","abr"],["c8b","abr"],["c4","abr","in the HPV-independent type"],["c6","vt"]]},
   {k:"TP53", hvad:"The mutation itself. Typical of high-grade serous carcinoma and endometrial serous carcinoma.", u:[["c16","mut"],["c7b","mut"],["c7a","mut"],["c8b","mut","with RB1 and/or ATRX"],["c4","mut","HPV-independent"]]},
   {k:"BRCA1/2 and HRD", hvad:"15% of HGSC have a BRCA1/2 mutation, about 50% have homologous recombination deficiency.", u:[["c16","mut"]]}]},
  {t:"Oestrogen pathway (endometrioid)", m:[
   {k:"ER/PR", hvad:"Hormone receptors. High in oestrogen-driven tumours, low in type II.", u:[["c6","høj"],["c7a","lav","PR often focal/negative"],["c7c","lav"]]},
   {k:"PTEN", hvad:"Tumour suppressor. Loss of staining means mutation.", u:[["c6","tab"]]},
   {k:"ARID1A", hvad:"Tumour suppressor (chromatin). Loss of staining means mutation.", u:[["c6","tab"],["c7c","tab"]]},
   {k:"MMR and POLE", hvad:"Stained routinely on all endometrial carcinomas (OUS), POLE on some. MMR loss: Lynch syndrome or MLH1 methylation.", u:[["c6","+","routine"]]}]},
  {t:"Imprinting and genotype (pregnancy)", m:[
   {k:"p57", hvad:"Expressed only from the maternal allele. A complete mole has only paternal DNA, so p57 is <b>lost</b>. Retained in partial mole and hydropic abortion.", u:[["c23","tab"]]},
   {k:"STR", hvad:"Short tandem repeats: shows the maternal and paternal contributions. The gold standard for trophoblastic disease.", u:[["c23","mut"],["c24","mut","gestational or not"]]}]},
  {t:"Single genes", m:[
   {k:"i(12p)", hvad:"Isochromosome 12p: hallmark of germ cell tumours.", u:[["c19c","mut"],["c29","mut"]]},
   {k:"FOXL2 mutation", hvad:"Mutation in adult granulosa cell tumour.", u:[["c20","mut"]]},
   {k:"MED12", hvad:"Common mutation in leiomyoma (not routine).", u:[["c8a","mut"]]},
   {k:"DICER1", hvad:"Embryonal rhabdomyosarcoma. The gene takes part in microRNA synthesis.", u:[["c31","mut"]]},
   {k:"PAX3/7–FOXO1", hvad:"Fusion in <i>alveolar</i> rhabdomyosarcoma. More aggressive.", u:[["c31","mut","alveolar type only, for contrast"]]},
   {k:"NMYC", hvad:"Amplification means a worse prognosis. Loss of parts of chromosomes is also unfavourable.", u:[["c30","mut"]]},
   {k:"WT1, CTNNB1", hvad:"Mutations in Wilms tumour (CTNNB1 encodes β-catenin).", u:[["c32","mut"]]}]}]},
 {id:"blood", t:"What can be measured in blood and urine?", d:"Used for diagnosis and above all for follow-up after treatment.", sub:[
  {t:"Serum and urine", m:[
   {k:"CA-125 and HE4", hvad:"Serous ovarian tumours.", u:[["c16","s","often raised"],["c15","s","often moderately raised"]]},
   {k:"CEA and CA 19-9", hvad:"Mucinous tumours.", u:[["c17","s","often raised"],["c14","s","may be moderately raised"]]},
   {k:"Serum inhibin", hvad:"Granulosa cell tumour.", u:[["c20","s"]]},
   {k:"Testosterone", hvad:"Leydig cell tumour (virilisation).", u:[["c21","s"]]},
   {k:"Serum hCG", hvad:"Trophoblast: choriocarcinoma, mole and choriocarcinoma components.", u:[["c24","s"],["c23","s","followed to normal"],["c28","s"],["c19c","s","sometimes"],["c29","s","sometimes"]]},
   {k:"Serum AFP", hvad:"Yolk sac tumour.", u:[["c28","s"]]},
   {k:"LDH", hvad:"Tumour burden in germ cell tumours.", u:[["c28","s"],["c29","s"]]},
   {k:"Serum PLAP", hvad:"Seminoma/dysgerminoma.", u:[["c19c","s"],["c29","s"]]},
   {k:"Catecholamine metabolites", hvad:"VMA/HVA in the urine in neuroblastoma.", u:[["c30","u"]]},
   {k:"Toxoplasma serology", hvad:"Confirms the infection clinically.", u:[["c26","s"]]}]}]}
];
// Contrasts: same marker, different meaning. This is where the mix-ups happen.
window.MXC = [
 {t:"EMA", x:"Positive in carcinoma and in choriocarcinoma, negative in granulosa and Leydig cell tumours. Use it for carcinoma versus sex cord–stroma, not for carcinoma versus choriocarcinoma."},
 {t:"p16", x:"Block-positive in the cervix = HPV. Block-positive in endometrial serous carcinoma and SEIC = TP53-driven, no HPV. Always read it together with p53."},
 {t:"p53", x:"Both strong staining in every nucleus and complete absence of staining are abnormal (mutation). Only patchy staining is normal."},
 {t:"Loss = abnormal", x:"p57 (complete mole), PTEN and ARID1A (endometrioid and clear cell), MMR (Lynch). Here the absence of staining is the finding."},
 {t:"Desmin", x:"Stains smooth muscle, skeletal muscle and reactive myofibroblasts. In rhabdomyosarcoma, myogenin, MYF4 or MyoD1 must confirm (at least two of three)."},
 {t:"WT1", x:"As a stain: positive in serous tubal/ovarian tumours. As a gene: mutated in Wilms tumour."},
 {t:"hCG and PLAP", x:"Both occur in trophoblast (choriocarcinoma) and in germ cell tumours (PLAP in seminoma/dysgerminoma, hCG in scattered cells or a choriocarcinoma component)."},
 {t:"Morphology is enough", x:"Many slides need no markers: CIN3, most placental slides, Wilms, RDS and renal dysplasia. That is also an answer at the exam."}
];
