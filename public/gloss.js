// Glossary for hover/tap explanations (English). t = term shown, a = words to find in the text (first = most common),
// d = what it is, w = why it matters here, l = 1 when the "why" is the lecturer's own point, mk = slug on the Markers page.
// Definitions are textbook knowledge; the slides each term appears in are found automatically.
window.GLOSS = [
// ---------- general morphology ----------
{t:"Atypia", a:["atypia","atypical"], d:"Abnormal-looking cells: enlarged, irregular, dark (hyperchromatic) nuclei, often with nucleoli and disordered arrangement.", w:"Severity of atypia separates reactive change, precursor lesions and carcinoma."},
{t:"Dysplasia", a:["dysplasia","dysplastic"], d:"Two meanings. In epithelium (e.g. cervix): a neoplastic precursor with atypia and loss of maturation. In organs (e.g. kidney): a true developmental malformation.", w:"The lecturer stresses that renal dysplasia is the 'real' use of the word; in the cervix it means neoplasia.", l:1},
{t:"Carcinoma in situ", a:["carcinoma in situ","in situ"], d:"Malignant epithelial cells confined above an intact basement membrane: no stromal invasion.", w:"CIN3, AIS and SEIC are in situ. The endometrioid carcinoma slide is not: it invades the endometrial stroma."},
{t:"Basement membrane", a:["basement membrane"], d:"Thin layer separating epithelium from stroma.", w:"Breach of the basement membrane = invasion (CIN3 vs squamous cell carcinoma)."},
{t:"Stromal invasion", a:["stromal invasion","invasion","invasive"], d:"Tumour cells growing through the basement membrane into the underlying connective tissue, often as irregular islands with desmoplasia.", w:"The single feature that turns a precursor into a carcinoma."},
{t:"Desmoplasia", a:["desmoplasia","desmoplastic"], d:"Reactive fibrous stroma that forms around invading tumour cells.", w:"A clue that glands or nests are invasive rather than in situ."},
{t:"Pseudocapsule", a:["pseudocapsule"], d:"A capsule-like rim made by compressed host tissue and fibrosis around a growing tumour, not a true capsule.", w:"Seen around neuroblastoma and Wilms tumour; in leiomyosarcoma a smooth outline must not fool you.", l:1},
{t:"Pleomorphism", a:["pleomorphism","pleomorphic"], d:"Marked variation in the size and shape of cells and nuclei.", w:"A sign of high-grade malignancy."},
{t:"Hyperchromasia", a:["hyperchromatic","hyperchromasia"], d:"Nuclei that stain unusually dark because of increased or abnormal DNA.", w:"Part of atypia; seen in dysplasia and carcinoma."},
{t:"N/C ratio", a:["N/C ratio"], d:"Nuclear-to-cytoplasmic ratio: how much of the cell the nucleus fills.", w:"High in immature and neoplastic cells; in granulosa cells a high ratio is normal."},
{t:"Atypical mitoses", a:["atypical mitoses","atypical mitosis"], d:"Abnormal mitotic figures (tripolar, ring-shaped, scattered chromosomes).", w:"A marker of high-grade tumours; normal mitoses alone are not."},
{t:"Tumour-cell necrosis", a:["tumour-cell necrosis","dirty necrosis","nuclear debris"], d:"Abrupt death of tumour cells with nuclear debris ('dirty' necrosis), next to viable tumour.", w:"A sarcoma criterion and a sign of high grade. Different from ischaemic necrosis.", l:1},
{t:"Ischaemic necrosis", a:["ischaemic necrosis"], d:"Necrosis caused by lost blood supply, with gradual hyalinisation and no nuclear debris.", w:"Seen in large fibroids; must not be taken for tumour-cell necrosis.", l:1},
{t:"Hyalinisation", a:["hyalinisation","hyalinised"], d:"Replacement of tissue by glassy, pink, acellular material (collagen or protein).", w:"Seen in atrophic tubules, ageing villi and degenerating fibroids."},
{t:"Hobnail cells", a:["hobnail cells","hobnail","hobnailing"], d:"Tumour cells whose nuclei bulge into the lumen like the studs on a boot.", w:"Belongs to the 'bad histologies': serous and clear cell carcinoma.", l:1},
{t:"Cribriform growth", a:["cribriform"], d:"Sieve-like sheets of epithelium with round, punched-out lumens and no stroma between them.", w:"Endometrioid and mucinous carcinoma; smooth lumens, unlike serous and clear cell.", l:1},
{t:"Papillae", a:["papillae","papillary","papilla"], d:"Finger-like projections with a central fibrovascular core lined by epithelium.", w:"Hierarchical branching papillae suggest serous borderline tumour."},
{t:"Pseudostratification", a:["pseudostratified","pseudostratification","stratification"], d:"Nuclei at several levels so the epithelium looks multilayered, although all cells touch the basement membrane.", w:"A sign of neoplastic glandular epithelium (AIS, borderline, carcinoma)."},
{t:"Loss of polarity", a:["loss of polarity"], d:"Nuclei no longer line up neatly at the base of the cells.", w:"A feature of atypia in glandular lesions."},
{t:"Metaplasia", a:["metaplasia"], d:"One mature cell type replaced by another, e.g. ciliated tubal-type cells in the endometrium.", w:"A benign response, not a precursor in itself."},
{t:"Margins", a:["margins","margin"], d:"The cut edges of the specimen, often inked, that show whether the lesion was removed completely.", w:"Clear or involved margins decide whether more surgery is needed."},
{t:"Myxoid stroma", a:["myxoid"], d:"Loose, pale, mucoid-looking connective tissue.", w:"Background in embryonal rhabdomyosarcoma; the rosettes in neuroblastoma lie in a looser myxoid area."},
{t:"Fascicles", a:["fascicles","fascicular"], d:"Parallel bundles of spindle cells, typical of smooth muscle.", w:"Ordered fascicles = leiomyoma; loss of order is a sarcoma clue."},
{t:"Haemosiderin-laden macrophages", a:["haemosiderin-laden macrophages","haemosiderin macrophages","haemosiderin"], d:"Macrophages filled with brown iron pigment from old bleeding.", w:"Part of the classic triad of endometriosis.", l:1},
{t:"Brown fat", a:["brown fat"], d:"Fat with many small vacuoles per cell, found in infants.", w:"Next to the adrenal it tells you the child is young.", l:1},
{t:"Small round blue cell tumour", a:["small round blue cell tumour","small round blue cells"], d:"Group of childhood tumours made of primitive cells with scant cytoplasm.", w:"Neuroblastoma, Wilms tumour and rhabdomyosarcoma: tell them apart by organ and pattern."},
// ---------- specimens ----------
{t:"Cone biopsy", a:["cone biopsy","conisation","cone"], d:"A cone-shaped excision of the cervix around the transformation zone; half-moon shape on the slide.", w:"Standard treatment for CIN3; the three margins must be checked.", l:1},
{t:"Pipelle", a:["pipelle"], d:"Thin suction catheter used to sample the endometrium; gives scattered fragments.", w:"Fragmented material: you cannot judge depth or invasion."},
{t:"Curettage", a:["curettage","curettings","D&C"], d:"Scraping of the uterine cavity; gives fragments without orientation.", w:"Used in moles, miscarriage and endometrial bleeding."},
{t:"Frozen section", a:["frozen section"], d:"Rapid intraoperative diagnosis on a frozen tissue sample.", w:"Mucinous ovarian tumours: the appendix is removed if frozen section suggests a GI origin."},
// ---------- cervix ----------
{t:"Transformation zone", a:["transformation zone"], d:"Area of the cervix where columnar epithelium is replaced by squamous metaplasia.", w:"Highest cell turnover: where HPV infection and CIN start.", l:1},
{t:"Koilocyte", a:["koilocytes","koilocyte"], d:"Squamous cell with a perinuclear halo and an enlarged, irregular, dark 'raisin' nucleus.", w:"Hallmark of a productive HPV infection; seen in CIN1–2, rarely CIN3.", l:1},
{t:"CIN", a:["CIN1","CIN2","CIN3","CIN"], d:"Cervical intraepithelial neoplasia: graded by how high atypia and loss of maturation reach (⅓, ⅔, full thickness).", w:"CIN1 = LSIL, CIN2–3 = HSIL. CIN3 is effectively carcinoma in situ.", l:1},
{t:"HSIL / LSIL", a:["HSIL","LSIL"], d:"High- and low-grade squamous intraepithelial lesion: the two-tier name for CIN.", w:"LSIL = CIN1 (often regresses), HSIL = CIN2–3 (treated)."},
{t:"AIS", a:["AIS"], d:"Adenocarcinoma in situ of the cervix: neoplastic glands replacing normal glands without invasion.", w:"Say 'AIS', not 'ACIS'. A half-normal, half-atypical gland = in situ.", l:1},
{t:"Keratin pearls", a:["keratin pearls","keratinisation","keratinising"], d:"Concentric whorls of keratin made by squamous carcinoma cells.", w:"The giveaway of squamous cell carcinoma; the normal cervix is not keratinised.", l:1},
{t:"Goblet cells", a:["goblet cells","intestinal differentiation"], d:"Mucin-filled vacuolated cells like those of the intestine.", w:"Intestinal differentiation in cervical and mucinous ovarian tumours."},
{t:"High-risk HPV", a:["HPV 16 and 18","high-risk HPV","HPV"], d:"Human papillomavirus types 16 and 18 (and others) that cause cervical neoplasia. E6 degrades p53, E7 inactivates Rb.", w:"Low-risk types 6 and 11 cause condyloma/CIN1.", l:1, mk:"hpv"},
// ---------- endometrium and myometrium ----------
{t:"Atypical hyperplasia", a:["atypical hyperplasia","hyperplasia with atypia"], d:"Crowded endometrial glands with atypical (round, disordered) nuclei.", w:"Effectively endometrioid adenocarcinoma in situ; usually treated with hysterectomy.", l:1},
{t:"Type I / type II carcinoma", a:["type II","type I"], d:"Type I: oestrogen-driven endometrioid carcinoma, good prognosis. Type II: serous and clear cell, not oestrogen-driven, aggressive.", w:"Type II has a poor prognosis even without deep invasion.", l:1},
{t:"SEIC", a:["SEIC"], d:"Serous endometrial intraepithelial carcinoma: in-situ serous carcinoma, often in a polyp.", w:"In situ but can spread to the peritoneum, so it is treated like carcinoma.", l:1},
{t:"Myometrial invasion", a:["myometrial invasion"], d:"Tumour growing into the muscle wall of the uterus; reported as less or more than half.", w:"Main prognostic factor in endometrioid carcinoma."},
{t:"Lynch syndrome", a:["Lynch"], d:"Inherited mismatch-repair (MMR) defect that raises the risk of colorectal and endometrial cancer.", w:"MMR loss on IHC leads to genetic counselling, unless MLH1 is silenced by methylation.", mk:"mmr-and-pole"},
{t:"Adenomyosis", a:["adenomyosis"], d:"Endometrial glands and stroma deep in the myometrium.", w:"Glands + stroma together = displaced endometrium, not tumour.", l:1},
{t:"Endometriosis", a:["endometriosis"], d:"Endometrial glands and stroma outside the uterus.", w:"Risk of transformation to endometrioid and clear cell carcinoma.", l:1},
{t:"Leiomyosarcoma criteria", a:["two of three","2 of 3"], d:"Marked atypia, tumour-cell necrosis and >10 mitoses per 10 HPF: two of three are needed.", w:"Mitoses alone don't make a smooth muscle tumour malignant.", l:1},
// ---------- ovary ----------
{t:"Primordial follicles", a:["primordial follicles"], d:"Tiny resting oocytes surrounded by a single layer of flat cells, in the ovarian cortex.", w:"Found only in the ovary: proves the organ (absent after menopause).", l:1},
{t:"Corpus albicans", a:["corpora albicantia","corpus albicans"], d:"Pale hyaline scar left after a corpus luteum regresses.", w:"Proves the ovary, especially after menopause.", l:1},
{t:"Corpus luteum", a:["corpus luteum"], d:"Hormone-producing body formed from the follicle after ovulation, made of luteinised granulosa and theca cells.", w:"Produces progesterone; can bleed into a haemorrhagic cyst."},
{t:"Granulosa cells", a:["granulosa cells"], d:"Cells lining ovarian follicles; small and dark, with high N/C ratio.", w:"Their high N/C ratio and occasional mitoses are normal, not neoplasia.", l:1},
{t:"Luteinised cells", a:["luteinised","luteal cells"], d:"Large cells with abundant pink granular cytoplasm that produce steroid hormones.", w:"Look much like Leydig cells; architecture tells them apart."},
{t:"Cystadenoma", a:["cystadenoma"], d:"Benign epithelial tumour of the ovary forming one or more cyst spaces.", w:"Two or more spaces = cystadenoma; one space = simple cyst.", l:1},
{t:"Borderline tumour", a:["borderline"], d:"Ovarian epithelial tumour with proliferation and atypia but no destructive stromal invasion; low-grade malignant.", w:"Mucinous: ≥10% proliferative epithelium. Serous: hierarchical papillae, may give implants.", l:1},
{t:"Implants", a:["implants"], d:"Tumour deposits on the peritoneum or omentum shed from a tumour on the ovarian surface.", w:"Surface involvement or rupture decides prognosis in serous borderline tumour.", l:1},
{t:"STIC", a:["STIC"], d:"Serous tubal intraepithelial carcinoma: in-situ precursor of HGSC in the fallopian tube.", w:"Most 'ovarian' HGSC starts in the tube."},
{t:"HGSC", a:["HGSC","high-grade serous carcinoma"], d:"High-grade serous carcinoma of tube/ovary: TP53-mutated, extremely atypical, the most common ovarian cancer.", w:"Don't call it uterine: look for endometrial glands and myometrium.", l:1},
{t:"LGSC", a:["LGSC","low-grade serous"], d:"Low-grade serous carcinoma: develops from a serous borderline tumour, KRAS/BRAF-driven.", w:"A different disease from HGSC.", l:1},
{t:"Expansile invasion", a:["expansile"], d:"Confluent back-to-back glands (≥5 mm) pushing rather than infiltrating; one pattern of mucinous carcinoma.", w:"The other pattern is infiltrative/destructive. Don't call expansile growth 'invasion'.", l:1},
{t:"Müllerian epithelium", a:["Müllerian"], d:"Epithelium derived from the Müllerian ducts: tube, endometrium, endocervix and ovarian surface tumours.", w:"PAX8 marks it; positive staining favours a gynaecological origin.", mk:"pax8"},
{t:"Walthard rests", a:["Walthard rests","Walthard"], d:"Small nests of urothelial-type cells near the tube and ovary.", w:"Thought to give rise to Brenner tumours."},
{t:"Coffee-bean nuclei", a:["coffee-bean nuclei","coffee-bean","nuclear grooves"], d:"Oval nuclei with a longitudinal groove.", w:"Seen in granulosa cell tumour and Brenner tumour; architecture separates them.", l:1},
{t:"Call–Exner bodies", a:["Call–Exner bodies","Call-Exner bodies","Call–Exner"], d:"Small rosette-like spaces with pink acellular material between granulosa cells.", w:"Pathognomonic of adult granulosa cell tumour.", l:1},
{t:"Reinke crystals", a:["Reinke crystals"], d:"Rod-shaped eosinophilic crystals in the cytoplasm of Leydig cells (about 20% of tumours).", w:"Pathognomonic of Leydig cell tumour; know them, don't hunt for them.", l:1},
{t:"Sex cord–stromal tumour", a:["sex cord–stromal","sex cord-stromal"], d:"Tumours of the hormone-producing ovarian/testicular cells: granulosa, theca, Sertoli, Leydig.", w:"Only Leydig cell and adult granulosa cell tumour can come up in the OSCE.", l:1},
{t:"Germ cell tumour", a:["germ cell tumours","germ cell tumour"], d:"Tumours of the primordial germ cells: seminoma/dysgerminoma, teratoma, embryonal carcinoma, yolk sac tumour, choriocarcinoma.", w:"Mostly young patients; most respond well to chemotherapy."},
{t:"Neuroectoderm", a:["neuroectoderm","neuroectodermal"], d:"Primitive neural tissue (tubules, rosettes) in a teratoma.", w:"Its amount grades the immature teratoma and decides chemotherapy.", l:1},
{t:"Somatic malignant transformation", a:["somatic malignant transformation","somatic"], d:"A carcinoma (usually squamous) arising from mature tissue inside a teratoma, mostly in older women.", w:"The worst complication of a mature teratoma.", l:1},
{t:"Gonadoblastoma", a:["gonadoblastoma"], d:"Mixed germ cell–sex cord tumour arising in dysgenetic gonads.", w:"Precursor of dysgerminoma."},
// ---------- testis ----------
{t:"Seminiferous tubules", a:["seminiferous tubules"], d:"The sperm-producing tubules of the testis, lined by germ cells and Sertoli cells.", w:"Find them first to prove you are in the testis.", l:1},
{t:"GCNIS", a:["GCNIS"], d:"Germ cell neoplasia in situ: atypical germ cells along the tubular basement membrane.", w:"Precursor of almost all testicular germ cell tumours; look next to the tumour.", l:1},
{t:"Leydig cells", a:["Leydig cells","Leydig"], d:"Testosterone-producing interstitial cells with pink cytoplasm.", w:"Resistant to injury: they persist in testicular atrophy."},
{t:"Sertoli cells", a:["Sertoli cells","Sertoli"], d:"Supporting cells of the seminiferous tubules.", w:"Persist when germ cells are lost (atrophy, maturation arrest)."},
{t:"Maturation arrest", a:["maturation arrest"], d:"Spermatogenesis stops at an early stage: only spermatogonia and Sertoli cells remain.", w:"One of the patterns of damage in testicular atrophy."},
{t:"Schiller–Duval body", a:["Schiller–Duval","Schiller-Duval"], d:"A papilla with a central vessel lined by tumour cells, like a glomerulus.", w:"Characteristic of yolk sac tumour."},
{t:"Embryonal carcinoma", a:["embryonal carcinoma"], d:"Primitive non-seminomatous germ cell tumour forming sheets and glands of very atypical cells; CD30+.", w:"Part of many mixed non-seminomas.", mk:"cd30"},
{t:"Yolk sac tumour", a:["yolk sac tumour","yolk sac"], d:"Germ cell tumour recreating the yolk sac; makes AFP.", w:"Serum AFP is used for diagnosis and follow-up.", mk:"afp"},
{t:"Varicocele", a:["varicocele"], d:"Dilated veins of the pampiniform plexus around the testis.", w:"Long-standing pressure causes testicular atrophy."},
{t:"Isochromosome 12p", a:["isochromosome 12p","i(12p)"], d:"A chromosome made of two short arms of chromosome 12.", w:"Hallmark of germ cell tumours.", mk:"i-12p-"},
// ---------- placenta and pregnancy ----------
{t:"Chorionic villi", a:["chorionic villi","villi","villus"], d:"Finger-like placental structures with stroma and vessels, covered by trophoblast.", w:"Villi prove a pregnancy; choriocarcinoma has none."},
{t:"Trophoblast", a:["trophoblast","trophoblasts"], d:"The placental epithelium: cytotrophoblast, syncytiotrophoblast and intermediate trophoblast.", w:"Normally polarised at one end of the villus; circumferential and atypical in a complete mole.", l:1},
{t:"Syncytiotrophoblast", a:["syncytiotrophoblast"], d:"Multinucleated outer trophoblast layer that makes hCG.", w:"The multinucleated cells of choriocarcinoma.", mk:"hcg"},
{t:"Cytotrophoblast", a:["cytotrophoblast"], d:"Single-nucleated inner trophoblast layer: the stem cells of the trophoblast.", w:"p57 is assessed in cytotrophoblast in suspected moles."},
{t:"Intermediate trophoblast", a:["intermediate trophoblast"], d:"Large mononuclear trophoblast that invades the implantation site.", w:"Gives rise to placental site trophoblastic tumour."},
{t:"Hydropic villi", a:["hydropic"], d:"Swollen, oedematous villi.", w:"Seen in moles and in hydropic abortion; p57 and STR tell them apart."},
{t:"Cisterns", a:["cisterns"], d:"Completely empty central spaces in swollen villi.", w:"'A good word to know for the exam': typical of complete mole.", l:1},
{t:"Complete mole", a:["complete mole","complete hydatidiform mole"], d:"Empty ovum fertilised; paternal DNA only, diploid, no fetus. All villi abnormal.", w:"p57 lost; 2–3% risk of GTN, so hCG is followed.", l:1, mk:"p57"},
{t:"Partial mole", a:["partial mole"], d:"Normal ovum fertilised by two sperm: triploid, some normal villi, a fetus may be present.", w:"p57 retained; small risk of GTN."},
{t:"Hydropic abortion", a:["hydropic abortion"], d:"Miscarriage with swollen villi but normal genetics and no atypical trophoblast.", w:"A main differential of mole; p57 retained."},
{t:"GTN", a:["GTN","GTD"], d:"Gestational trophoblastic neoplasia: choriocarcinoma, epithelioid and placental site trophoblastic tumour. GTD also includes moles.", w:"Choriocarcinoma is the one that matters for the course.", l:1},
{t:"STR", a:["STR","short tandem repeats"], d:"Genetic typing of short tandem repeats that shows maternal vs paternal DNA.", w:"Gold standard for moles; also tells gestational from non-gestational choriocarcinoma.", l:1, mk:"str"},
{t:"Villitis", a:["villitis"], d:"Inflammation of the chorionic villi, often from infection (toxoplasma, CMV).", w:"Small fibrotic hypercellular villi with leukocytes in toxoplasma villitis.", l:1},
{t:"Ghost villi", a:["ghost villi"], d:"Dead villi whose outlines remain but whose nuclei are gone.", w:"The hallmark of a placental infarct.", l:1},
{t:"Placental infarct", a:["infarct","infarction"], d:"Area of placenta killed by loss of maternal blood flow.", w:"Large infarcts in pre-eclampsia reduce viable placenta (IUGR, fetal death)."},
{t:"Pre-eclampsia", a:["pre-eclampsia","preeclampsia"], d:"Pregnancy disorder with hypertension and organ damage, caused by abnormal placentation.", w:"Leads to maternal vascular malperfusion and infarcts."},
{t:"Accelerated maturation", a:["accelerated maturation","premature maturation"], d:"Villi that are smaller and more fibrotic than expected for the gestational age.", w:"A placental response to poor perfusion in pre-eclampsia.", l:1},
{t:"TORCH", a:["TORCH"], d:"Congenital infections: toxoplasma, other (syphilis etc.), rubella, CMV, herpes.", w:"Reach the fetus through the placenta."},
{t:"FIGO risk score", a:["FIGO risk score","FIGO"], d:"Score combining age, pregnancy history, metastases, hCG and more to stage gestational trophoblastic neoplasia.", w:"Decides how hard to treat choriocarcinoma with chemotherapy.", l:1},
// ---------- paediatrics ----------
{t:"Neuropil", a:["neuropil"], d:"Pink fibrillary material made of tangled nerve-cell processes.", w:"'You really need to know neuropil': the clue to neuroblastoma.", l:1},
{t:"Homer Wright rosettes", a:["Homer Wright rosettes","rosettes","rosette"], d:"Ring of tumour nuclei around a central core of neuropil.", w:"Rosettes = neural differentiation.", l:1},
{t:"Ganglion cells", a:["ganglion cells"], d:"Mature nerve cells with abundant cytoplasm and a large nucleolus.", w:"Their presence means maturation and a better prognosis in neuroblastoma.", l:1},
{t:"MS group", a:["MS group"], d:"Metastatic neuroblastoma in infants limited to skin, liver and bone marrow (formerly 4S).", w:"Responds well despite metastases.", l:1},
{t:"Catecholamine metabolites", a:["catecholamine metabolites","VMA/HVA"], d:"VMA and HVA: breakdown products of catecholamines excreted in urine.", w:"Raised in neuroblastoma; help early diagnosis.", mk:"catecholamine-metabolites"},
{t:"Blastema", a:["blastema","blastemal"], d:"Sheets of dark, undifferentiated small cells.", w:"One of the three components of Wilms tumour.", l:1},
{t:"Triphasic", a:["triphasic"], d:"Made of three components: epithelial, blastemal and stromal.", w:"The classic pattern of Wilms tumour.", l:1},
{t:"Cambium layer", a:["cambium layer"], d:"A condensed band of tumour cells just beneath the surface epithelium.", w:"'Very good to know for the exam': almost specific for embryonal rhabdomyosarcoma.", l:1},
{t:"Rhabdomyoblast", a:["rhabdomyoblasts","rhabdomyoblast"], d:"Primitive skeletal muscle cell with eosinophilic cytoplasm and tail-like extensions.", w:"Confirmed with myogenin, MYF4 and MyoD1.", mk:"myogenin-myf4-myod1"},
{t:"Sarcoma botryoides", a:["sarcoma botryoides","botryoid"], d:"Embryonal rhabdomyosarcoma growing as grape-like polyps in a hollow organ (vagina, bladder).", w:"A polyp in a small child is not innocent until proven otherwise.", l:1},
{t:"Beckwith–Wiedemann syndrome", a:["Beckwith–Wiedemann","Beckwith-Wiedemann"], d:"Overgrowth syndrome with an increased risk of childhood tumours.", w:"Wilms tumour here is more often bilateral."},
{t:"Hyaline membranes", a:["hyaline membranes"], d:"Pink, glassy bands of fibrin and plasma proteins lining collapsed alveoli.", w:"Pathognomonic of RDS.", l:1},
{t:"Atelectasis", a:["atelectasis","atelectatic"], d:"Collapse of the alveoli so lung tissue looks compact and airless.", w:"Typical of the immature RDS lung."},
{t:"Surfactant", a:["surfactant"], d:"Lipoprotein that lowers alveolar surface tension, made from about week 24–34.", w:"Deficiency in preterm babies causes RDS."},
{t:"BPD", a:["BPD"], d:"Bronchopulmonary dysplasia: chronic lung disease after ventilation of preterm babies.", w:"A later stage, with fibrosis and fewer, larger alveoli."},
{t:"Polycystic kidney disease", a:["polycystic kidney disease","ARPKD"], d:"Inherited cystic kidney disease; the congenital (autosomal recessive) form can be lethal.", w:"Must be ruled out by genetic testing in cystic renal dysplasia.", l:1},
{t:"Hydronephrosis", a:["hydronephrosis"], d:"Dilatation of the renal pelvis and calyces from blocked urine outflow.", w:"Distal obstruction can give the same end-stage kidney as dysplasia.", l:1},
// ---------- markers (short; the Markers page has the full picture) ----------
{t:"Block-positive p16", a:["block-positive p16","block-positive","p16"], d:"Strong p16 staining in a continuous band of cells.", w:"In the cervix a surrogate for high-risk HPV; also in TP53-driven serous carcinoma.", mk:"p16"},
{t:"Aberrant p53", a:["aberrant p53","wild-type p53","p53"], d:"Mutant p53 stains either strongly in almost all nuclei or not at all. Patchy staining = wild-type.", w:"Aberrant = TP53 mutation (serous, HGSC, leiomyosarcoma).", mk:"p53"},
{t:"Ki-67", a:["Ki-67"], d:"Proliferation marker: the fraction of cells in the cell cycle.", w:"High in high-grade lesions.", mk:"ki-67"},
{t:"HRD", a:["HRD"], d:"Homologous recombination deficiency: a DNA-repair defect (incl. BRCA1/2).", w:"About half of HGSC; predicts response to PARP inhibitors.", mk:"brca1-2-and-hrd"},
{t:"PARP inhibitor", a:["PARP inhibitors","PARP inhibitor"], d:"Drug that blocks a backup DNA-repair pathway, lethal to HRD tumour cells.", w:"Used in HGSC with BRCA mutation or HRD."},
{t:"hCG", a:["hCG"], d:"Human chorionic gonadotropin, made by syncytiotrophoblast.", w:"Followed in serum after a mole and in choriocarcinoma.", mk:"hcg"},
{t:"AFP", a:["AFP"], d:"Alpha-fetoprotein, made by yolk sac tumour.", w:"Serum AFP in non-seminoma; negative in mature teratoma.", mk:"afp"},
{t:"PLAP", a:["PLAP"], d:"Placental alkaline phosphatase.", w:"Seminoma/dysgerminoma and trophoblast.", mk:"plap"},
{t:"Inhibin", a:["inhibin"], d:"Hormone from sex cord–stromal cells.", w:"Stain and serum marker for granulosa cell tumour.", mk:"inhibin"},
{t:"p57", a:["p57"], d:"Cell-cycle inhibitor expressed only from the maternal allele.", w:"Lost in complete mole (paternal DNA only).", mk:"p57"},
{t:"Desmin", a:["desmin"], d:"Muscle filament protein in smooth and skeletal muscle (and myofibroblasts).", w:"Not enough alone for rhabdomyosarcoma.", l:1, mk:"actin-desmin-caldesmon"},
{t:"NMYC amplification", a:["NMYC amplification","NMYC"], d:"Many copies of the NMYC oncogene in tumour cells.", w:"Unfavourable prognosis in neuroblastoma.", mk:"nmyc"},
{t:"DICER1", a:["DICER1"], d:"Gene involved in making microRNAs.", w:"Often mutated in embryonal rhabdomyosarcoma.", mk:"dicer1"},
{t:"PAX3/7–FOXO1", a:["PAX3/7–FOXO1","PAX3/7-FOXO1"], d:"Gene fusion in alveolar rhabdomyosarcoma.", w:"More aggressive than the embryonal type.", mk:"pax3-7-foxo1"}

// ---------- markers and genetics (added) ----------
,{t:"WT1", a:["WT1"], d:"Wilms tumour 1, a nuclear transcription factor. As a stain it marks serous tumours of tube and ovary (and mesothelium). As a gene it is deleted or mutated in some Wilms tumours (WAGR, Denys–Drash).", w:"Nuclear WT1 points to a tubo-ovarian serous origin; endometrial serous carcinoma is usually negative. In Wilms tumour it is a genetic finding, not a stain.", mk:"wt1"}
,{t:"SF1", a:["SF1","steroidogenic factor 1"], d:"Steroidogenic factor 1, a nuclear transcription factor that switches on steroid-hormone production.", w:"Sensitive marker for sex cord–stromal tumours: granulosa, Leydig and Sertoli cells.", mk:"sf1"}
,{t:"FOXL2", a:["FOXL2"], d:"Transcription factor that keeps granulosa cells granulosa. One point mutation (C134W) is found in about 95% of adult granulosa cell tumours.", w:"As a stain it marks sex cord–stroma; the mutation is almost diagnostic of adult granulosa cell tumour (absent in the juvenile type).", mk:"foxl2"}
,{t:"Melan-A", a:["Melan-A","MART-1"], d:"Protein of melanocytes (MART-1) that is also expressed by steroid-producing cells.", w:"Positive in Leydig cell tumour and other steroid cell tumours. Here it is not a melanoma clue.", mk:"melan-a"}
,{t:"OCT3/4", a:["OCT3/4","OCT4"], d:"Nuclear stem-cell transcription factor (POU5F1).", w:"Positive in seminoma/dysgerminoma, embryonal carcinoma and GCNIS; negative in yolk sac tumour and choriocarcinoma.", mk:"oct3-4"}
,{t:"SALL4", a:["SALL4"], d:"Nuclear stem-cell transcription factor.", w:"Pan-germ cell marker: positive in almost all malignant germ cell tumours, yolk sac tumour included.", mk:"sall4"}
,{t:"SOX2", a:["SOX2"], d:"Stem-cell transcription factor that also marks neural progenitor cells.", w:"Highlights immature neuroepithelium in immature teratoma; positive in embryonal carcinoma, negative in seminoma (which is SOX17-positive).", mk:"sall4"}
,{t:"c-KIT (CD117)", a:["c-KIT","CD117"], d:"Membrane receptor tyrosine kinase (KIT).", w:"Membranous staining in seminoma/dysgerminoma and GCNIS; negative in embryonal carcinoma.", mk:"c-kit"}
,{t:"D2-40", a:["D2-40","podoplanin"], d:"Antibody against podoplanin, a membrane protein of lymphatic endothelium.", w:"Membranous staining in seminoma/dysgerminoma and GCNIS; also used to find tumour in lymphatics.", mk:"d2-40"}
,{t:"hPL", a:["hPL"], d:"Human placental lactogen, a hormone made by intermediate trophoblast and syncytiotrophoblast.", w:"Positive in choriocarcinoma and in intermediate-trophoblast lesions (placental site).", mk:"hpl"}
,{t:"EMA", a:["EMA"], d:"Epithelial membrane antigen, a membrane glycoprotein on most epithelia.", w:"Carcinoma positive, sex cord–stromal tumours negative. Choriocarcinoma is positive too, so EMA does not separate it from carcinoma.", mk:"ema-and-cytokeratin"}
,{t:"Cytokeratin", a:["cytokeratin","cytokeratins","CK7","CK20"], d:"Intermediate filaments of epithelial cells. CK7 and CK20 are subtypes with typical distributions.", w:"Confirms epithelial origin. CK7+/CK20− fits a primary ovarian or Müllerian tumour; CK20+/CDX2+ suggests a gut (colorectal) metastasis.", mk:"ema-and-cytokeratin"}
,{t:"CDX2", a:["CDX2"], d:"Intestinal nuclear transcription factor.", w:"Positive in intestinal-type mucinous tumours and colorectal metastases."}
,{t:"Actin", a:["smooth muscle actin","actin"], d:"Contractile filament. Smooth muscle actin (SMA) marks smooth muscle and myofibroblasts.", w:"With desmin and caldesmon it confirms smooth muscle (leiomyoma, leiomyosarcoma), but it cannot tell benign from malignant.", mk:"actin-desmin-caldesmon"}
,{t:"Caldesmon", a:["h-caldesmon","caldesmon"], d:"Actin-binding protein (h-caldesmon) specific for smooth muscle.", w:"More specific than actin; negative in endometrial stroma, which helps against stromal tumours.", mk:"actin-desmin-caldesmon"}
,{t:"Myogenin / MyoD1", a:["myogenin","MYF4","MyoD1"], d:"Nuclear transcription factors that switch on skeletal-muscle differentiation. MYF4 is the old gene name for myogenin (MYOG).", w:"Nuclear staining = rhabdomyosarcoma and is more specific than desmin. Strong, diffuse myogenin suggests the alveolar type.", mk:"myogenin-myf4-myod1"}
,{t:"CEA", a:["CEA"], d:"Carcinoembryonic antigen, a glycoprotein of gut-type (intestinal) epithelium.", w:"Stains mucinous tumours; raised serum CEA in mucinous carcinoma means a gut primary must also be ruled out.", mk:"cea"}
,{t:"CA 19-9", a:["CA 19-9","CA19-9"], d:"Carbohydrate antigen shed by pancreatobiliary and gut-type mucinous epithelium.", w:"Serum marker, with CEA, for mucinous ovarian tumours.", mk:"cea-and-ca-19-9"}
,{t:"CA-125", a:["CA-125","CA125"], d:"Glycoprotein (MUC16) shed by Müllerian and coelomic epithelium.", w:"Serum marker for serous carcinoma, used to follow HGSC. Not specific: also raised in endometriosis, pregnancy, menstruation and peritoneal irritation.", mk:"ca-125-and-he4"}
,{t:"HE4", a:["HE4"], d:"Human epididymis protein 4, a secreted glycoprotein.", w:"Used with CA-125 (ROMA index). Less often raised by benign disease such as endometriosis.", mk:"ca-125-and-he4"}
,{t:"GATA3", a:["GATA3"], d:"Nuclear transcription factor in urothelium, breast and a few other tissues.", w:"Positive in Brenner tumour, whose transitional cells resemble urothelium.", mk:"gata3"}
,{t:"Napsin A", a:["Napsin A","Napsin"], d:"Cytoplasmic aspartic protease (also in lung adenocarcinoma and kidney).", w:"Positive in clear cell carcinoma, together with HNF1β; ER is usually negative.", mk:"napsin-a-hnf1-"}
,{t:"HNF1β", a:["HNF1β","HNF1B","HNF-1β"], d:"Hepatocyte nuclear factor 1-beta, a nuclear transcription factor.", w:"Nuclear staining is typical of clear cell carcinoma.", mk:"napsin-a-hnf1-"}
,{t:"CD10", a:["CD10"], d:"Membrane enzyme (neprilysin) expressed by endometrial stromal cells.", w:"Outlines the endometrial stroma around the glands and so confirms endometriosis.", mk:"cd10"}
,{t:"ER/PR", a:["ER/PR","oestrogen receptor","progesterone receptor"], d:"Oestrogen and progesterone receptors: nuclear hormone receptors.", w:"Strong in endometrioid (oestrogen-driven) carcinoma; low or patchy in serous carcinoma and usually negative in clear cell carcinoma.", mk:"er-pr"}
,{t:"PTEN", a:["PTEN"], d:"Tumour-suppressor gene (a phosphatase) that brakes the PI3K/AKT growth pathway.", w:"Lost early in the endometrioid pathway (hyperplasia → carcinoma). Loss of staining = abnormal.", mk:"pten"}
,{t:"ARID1A", a:["ARID1A"], d:"Tumour-suppressor gene in the SWI/SNF chromatin-remodelling complex.", w:"Lost in endometriosis-associated cancers (clear cell and endometrioid). Loss of staining = abnormal.", mk:"arid1a"}
,{t:"Mismatch repair (MMR)", a:["MMR","mismatch repair","MLH1"], d:"Proteins MLH1, PMS2, MSH2 and MSH6 correct DNA copying errors. Their loss gives microsatellite instability (MSI).", w:"Tested in every endometrial cancer. Loss of staining = MMR-deficient. MLH1/PMS2 loss is usually sporadic (MLH1 promoter methylation); otherwise suspect Lynch syndrome.", mk:"mmr-and-pole"}
,{t:"POLE", a:["POLE"], d:"Gene for DNA polymerase ε. An exonuclease-domain mutation causes ultra-high mutation rates.", w:"POLE-mutated endometrial cancer has an excellent prognosis, even when it looks high-grade.", mk:"mmr-and-pole"}
,{t:"TP53", a:["TP53"], d:"Gene for the p53 protein, the 'guardian of the genome' and the most frequently mutated tumour-suppressor gene.", w:"Drives HGSC, STIC, endometrial serous carcinoma and SEIC. Seen on IHC as aberrant p53: all or nothing.", mk:"tp53"}
,{t:"BRCA1/2", a:["BRCA1/2","BRCA1","BRCA2","BRCA"], d:"Genes for homologous-recombination DNA repair. Germline mutation raises the risk of breast, tubal and ovarian cancer.", w:"Found in a large share of HGSC; their loss (HRD) makes the tumour sensitive to PARP inhibitors and platinum.", mk:"brca1-2-and-hrd"}
,{t:"KRAS / BRAF", a:["KRAS","BRAF"], d:"Oncogenes in the MAPK growth-signalling pathway. Activating mutations drive growth.", w:"Typical of the step-wise low-grade pathway: KRAS in mucinous tumours, KRAS or BRAF in serous borderline tumour and LGSC (not HGSC)."}
,{t:"HER2", a:["HER2"], d:"Growth-factor receptor (ERBB2). Amplification can be treated with trastuzumab.", w:"Amplified in a subset of mucinous and endometrial serous carcinomas."}
,{t:"MED12", a:["MED12"], d:"Gene for a subunit of the Mediator transcription complex.", w:"Mutated in about 70% of uterine leiomyomas.", mk:"med12"}
,{t:"RB1", a:["RB1"], d:"Retinoblastoma gene, a cell-cycle tumour suppressor.", w:"Lost, together with TP53 and/or ATRX, in leiomyosarcoma.", mk:"tp53"}
,{t:"ATRX", a:["ATRX"], d:"Chromatin-remodelling gene; loss leads to alternative lengthening of telomeres.", w:"Lost in a subset of leiomyosarcomas; loss of staining favours malignancy.", mk:"tp53"}
,{t:"CTNNB1 / β-catenin", a:["CTNNB1","β-catenin"], d:"Gene for β-catenin, the effector of the Wnt signalling pathway.", w:"Activating mutations in some Wilms tumours, often with WT1 mutation; shows as nuclear β-catenin.", mk:"wt1-ctnnb1"}
,{t:"LDH", a:["LDH"], d:"Lactate dehydrogenase, an enzyme released by fast-growing or dying cells. Not specific.", w:"Serum marker of tumour burden in seminoma/dysgerminoma and non-seminoma (part of testicular cancer staging).", mk:"ldh"}
,{t:"Testosterone", a:["testosterone"], d:"Androgen made by Leydig cells.", w:"A raised serum level with virilisation points to a Leydig (or Sertoli–Leydig) cell tumour.", mk:"testosterone"}
,{t:"Toxoplasma", a:["Toxoplasma"], d:"Toxoplasma gondii, a protozoan from cat faeces or undercooked meat. It crosses the placenta when the mother is infected for the first time in pregnancy.", w:"Causes villitis, sometimes with visible cysts. Confirmed by IHC on the placenta or by maternal serology (IgM, IgG avidity).", mk:"toxoplasma-serology"}
];
