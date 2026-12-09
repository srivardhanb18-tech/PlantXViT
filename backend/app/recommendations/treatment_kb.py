"""
Agronomic Treatment Recommendation Knowledge Base for Crop Disease Diagnosis
Covers 21 classes across Apple, Corn (Maize), Potato, and Tomato with tailored
interventions categorized by infection severity (Mild, Moderate, Severe).

Categories included per diagnosis:
- Pathogen details (Causal organism, transmission vectors)
- Urgency level (Low, Moderate, High, Critical)
- Chemical fungicides / bactericides (active ingredients, dosage/liter, spray intervals, PHI)
- Biological & organic controls (biocontrol agents, botanicals)
- Cultural & physical management practices
- Prevention & recovery outlook
"""

TREATMENT_DATABASE = {
    # ========================== APPLE DISEASES ==========================
    "Apple - Apple Scab": {
        "pathogen": "Venturia inaequalis (Ascomycete fungus)",
        "symptoms": "Olive-green to velvety brown lesions on upper leaf surfaces, leaf distortion and premature defoliation.",
        "Mild": {
            "urgency": "Moderate",
            "summary": "Early leaf scab lesions detected. Implement localized spot treatment and biological protectants.",
            "chemical": [
                {"name": "Captan 50 WP", "dosage": "2.0 - 2.5 g / L water", "interval": "10-14 days", "phi": "0 days"},
                {"name": "Mancozeb 75 WP", "dosage": "2.0 g / L water", "interval": "10-14 days", "phi": "30 days"}
            ],
            "organic": [
                "Spray wettable sulfur (3 g/L) before rain events as a contact protective barrier.",
                "Apply Bacillus subtilis (QST 713 strain) at 5 ml/L during early morning."
            ],
            "cultural": [
                "Prune central canopy branches to facilitate sunlight penetration and rapid leaf drying.",
                "Rake and destroy fallen overwintering leaves beneath tree canopy."
            ],
            "prognosis": "Excellent recovery (90%+) if protective sprays are applied before the next moisture period."
        },
        "Moderate": {
            "urgency": "High",
            "summary": "Established fungal scab spreading through canopy. Switch to curative systemic fungicides.",
            "chemical": [
                {"name": "Difenoconazole 25 EC", "dosage": "0.5 ml / L water", "interval": "7-10 days", "phi": "14 days"},
                {"name": "Myclobutanil 10 WP", "dosage": "0.4 g / L water", "interval": "7-10 days", "phi": "14 days"},
                {"name": "Tank-mix with Captan 50 WP", "dosage": "1.5 g / L water", "interval": "Protective tank-mix", "phi": "14 days"}
            ],
            "organic": [
                "Apply Potassium bicarbonate (3 g/L) with horticultural mineral oil for curative spore knockdown.",
                "Copper octanoate (liquid copper soap) spray applied every 7 days."
            ],
            "cultural": [
                "Shred ground leaf litter with a flail mower to accelerate decomposition and reduce ascospore discharge.",
                "Suspend overhead sprinkler irrigation immediately; use ground-level micro-sprinklers or drip."
            ],
            "prognosis": "Foliar recovery anticipated; prevent secondary fruit scab infections by maintaining 7-day spray cadence."
        },
        "Severe": {
            "urgency": "Critical",
            "summary": "Widespread necrotic scab infection causing heavy defoliation risk and fruit deformities.",
            "chemical": [
                {"name": "Kresoxim-methyl 44.3 SC", "dosage": "0.3 ml / L water", "interval": "7 days", "phi": "30 days"},
                {"name": "Dodine 65 WP", "dosage": "1.0 g / L water (eradicate active sporulation)", "interval": "5-7 days", "phi": "14 days"},
                {"name": "Fluopyram + Tebuconazole", "dosage": "0.6 ml / L water", "interval": "7 days", "phi": "21 days"}
            ],
            "organic": [
                "Liquid lime sulfur spray (5 ml/L) under dormant/protective conditions to burn active fungal mycelium.",
                "Apply 5% urea foliar spray at leaf-fall to suppress perithecia maturation."
            ],
            "cultural": [
                "Prune and discard severely infected twigs and water sprouts.",
                "Collect and burn all fallen leaves; apply 5 cm organic mulch layer to bury residual spores."
            ],
            "prognosis": "Foliar damage is irreversible on affected leaves; prioritize protection of developing fruit clusters and next year's spurs."
        }
    },

    "Apple - Black Rot": {
        "pathogen": "Botryosphaeria obtusa (Fungus)",
        "symptoms": "Frog-eye leaf spots with purple margins and tan centers; trunk cankers and fruit mummification.",
        "Mild": {
            "urgency": "Moderate",
            "summary": "Isolated frog-eye leaf spots observed. Sanitize dead wood and protect foliage.",
            "chemical": [
                {"name": "Thiophanate-methyl 70 WP", "dosage": "1.0 g / L water", "interval": "10-14 days", "phi": "14 days"},
                {"name": "Captan 50 WP", "dosage": "2.0 g / L water", "interval": "14 days", "phi": "0 days"}
            ],
            "organic": [
                "Bio-fungicide spray with Trichoderma harzianum (4 g/L).",
                "Copper hydroxide (2 g/L) protective spray."
            ],
            "cultural": [
                "Inspect orchard for dead twigs, fire-blighted wood, or mummified fruit hanging on branches and remove immediately.",
                "Sterilize pruning shears in 70% isopropyl alcohol between every cut."
            ],
            "prognosis": "High chance of containment if pathogen reservoirs (dead wood) are eradicated."
        },
        "Moderate": {
            "urgency": "High",
            "summary": "Foliage displaying multiple frog-eye lesions; risk of branch cankers and limb dieback.",
            "chemical": [
                {"name": "Trifloxystrobin 50 WG", "dosage": "0.3 g / L water", "interval": "10 days", "phi": "14 days"},
                {"name": "Pyraclostrobin + Boscalid", "dosage": "0.8 g / L water", "interval": "10 days", "phi": "14 days"}
            ],
            "organic": [
                "Spray copper oxychloride 50 WP (2.5 g/L).",
                "Neem seed oil extract (3 ml/L) mixed with mild potassium surfactant."
            ],
            "cultural": [
                "Prune branch cankers 15 cm below visible infection margin and seal cuts with wound dressing.",
                "Thin dense canopy clusters to improve aeration."
            ],
            "prognosis": "Spreading can be halted within 14 days with dual systemic fungicide application."
        },
        "Severe": {
            "urgency": "Critical",
            "summary": "Extensive frog-eye spotting, terminal dieback, and bark canker presence.",
            "chemical": [
                {"name": "Azoxystrobin + Difenoconazole", "dosage": "1.0 ml / L water", "interval": "7-10 days", "phi": "21 days"},
                {"name": "Carbendazim 50 WP", "dosage": "1.5 g / L water", "interval": "7 days", "phi": "28 days"}
            ],
            "organic": [
                "Bordeaux mixture (1%) paste applied directly onto scraped trunk cankers.",
                "Soil drench with Trichoderma viride to improve tree systemic resistance."
            ],
            "cultural": [
                "Excise whole infected scaffolds or severely cankered limbs; burn discarded biomass outside orchard perimeter.",
                "Paint trunks with white latex paint diluted 1:1 with water to prevent winter sunscald injuries."
            ],
            "prognosis": "Severe branch mortality possible; intense intervention needed to prevent tree loss."
        }
    },

    "Apple - Cedar Apple Rust": {
        "pathogen": "Gymnosporangium juniperi-virginianae (Heteroecious rust fungus)",
        "symptoms": "Bright yellow-orange spots on upper leaf surfaces, developing tube-like aecia structures on undersides.",
        "Mild": {
            "urgency": "Low to Moderate",
            "summary": "Early yellow rust flecks emerging. Apply sterol inhibitor fungicides.",
            "chemical": [
                {"name": "Myclobutanil 10 WP", "dosage": "0.4 g / L water", "interval": "10-14 days", "phi": "14 days"},
                {"name": "Mancozeb 75 WP", "dosage": "2.0 g / L water", "interval": "10 days", "phi": "30 days"}
            ],
            "organic": [
                "Sulfur dust / wettable sulfur (3 g/L) applied prior to rainfall events.",
                "Bacillus amyloliquefaciens foliar spray (3 ml/L)."
            ],
            "cultural": [
                "Survey boundary windbreaks for Eastern red cedar (Juniperus virginiana) and remove cedar rust galls.",
                "Ensure minimum 500m separation between cedar hosts and apple blocks where feasible."
            ],
            "prognosis": "Easily arrested if treated during pink bud through petal fall stages."
        },
        "Moderate": {
            "urgency": "Moderate",
            "summary": "Characteristic bright orange rust lesions spreading across leaf surface.",
            "chemical": [
                {"name": "Tebuconazole 25.9 EC", "dosage": "0.75 ml / L water", "interval": "10 days", "phi": "14 days"},
                {"name": "Propiconazole 25 EC", "dosage": "0.5 ml / L water", "interval": "10 days", "phi": "14 days"}
            ],
            "organic": [
                "Neem extract formulation (0.5%) applied weekly.",
                "Copper soap fungicide (2 ml/L)."
            ],
            "cultural": [
                "Remove nearby ornamental junipers harboring gelatinous spore horns ('gall apples').",
                "Improve orchard air flow through canopy thinning."
            ],
            "prognosis": "Leaf spots will not heal but further spore release and fruit transmission will be blocked."
        },
        "Severe": {
            "urgency": "High",
            "summary": "Heavy foliar rust covering >40% leaf surface, causing chlorosis and leaf drop.",
            "chemical": [
                {"name": "Trifloxystrobin + Tebuconazole", "dosage": "0.5 g / L water", "interval": "7 days", "phi": "21 days"},
                {"name": "Mancozeb + Myclobutanil tank mix", "dosage": "1.5 g + 0.3 g / L water", "interval": "7 days", "phi": "21 days"}
            ],
            "organic": [
                "Potassium silicate spray (2 ml/L) to strengthen leaf cuticle against rust hyphal penetration.",
                "Thorough wettable sulfur barrier sprays."
            ],
            "cultural": [
                "Eradicate wild red cedar hosts within 1 km radius of orchard boundary.",
                "Plant rust-resistant apple cultivars (e.g., Liberty, Enterprise, Freedom) in future plantings."
            ],
            "prognosis": "Prevents defoliation; requires season-long vigilance during rainy spring periods."
        }
    },

    "Apple - Healthy": {
        "pathogen": "None detected (Healthy foliar tissue)",
        "symptoms": "Vibrant green leaves, uniform coloration, smooth leaf margins, no fungal pustules or necrotic lesions.",
        "Mild": {
            "urgency": "Low (Preventative)",
            "summary": "Tree is healthy and pathogen-free. Maintain baseline preventative care.",
            "chemical": [
                {"name": "No chemical fungicide required", "dosage": "N/A", "interval": "N/A", "phi": "0 days"}
            ],
            "organic": [
                "Preventative seaweed extract foliar spray (2 ml/L) to enhance leaf vigor and stress tolerance.",
                "Prophylactic neem oil spray (1.5 ml/L) monthly."
            ],
            "cultural": [
                "Maintain balanced N-P-K fertilization avoiding excess nitrogen that produces overly succulent susceptible leaves.",
                "Monitor sticky insect traps weekly for early pest detection."
            ],
            "prognosis": "Optimal yield and photosynthetic performance."
        },
        "Moderate": {
            "urgency": "Low (Preventative)",
            "summary": "Healthy canopy. Continue standard integrated pest management (IPM) regimen.",
            "chemical": [],
            "organic": ["Maintain regular bio-stimulant foliar applications."],
            "cultural": ["Ensure regular drip irrigation and mulch replenishment."],
            "prognosis": "Excellent vigor."
        },
        "Severe": {
            "urgency": "Low (Preventative)",
            "summary": "Healthy canopy. No active disease intervention required.",
            "chemical": [],
            "organic": ["Routine prophylactic care."],
            "cultural": ["Continue seasonal pruning and sanitary management."],
            "prognosis": "Optimal orchard health."
        }
    },

    # ========================== CORN / MAIZE DISEASES ==========================
    "Corn (Maize) - Cercospora Leaf Spot (Gray Leaf Spot)": {
        "pathogen": "Cercospora zeae-maydis (Fungus)",
        "symptoms": "Narrow, rectangular, tan-to-gray lesions restricted by leaf veins; running parallel to veins.",
        "Mild": {
            "urgency": "Moderate",
            "summary": "Early rectangular gray lesions on lower canopy leaves before tasseling.",
            "chemical": [
                {"name": "Azoxystrobin 23 SC", "dosage": "1.0 ml / L water", "interval": "14 days", "phi": "21 days"},
                {"name": "Pyraclostrobin 20 WG", "dosage": "0.5 g / L water", "interval": "14 days", "phi": "21 days"}
            ],
            "organic": [
                "Foliar spray with Bacillus amyloliquefaciens (strain D747) at 3 g/L.",
                "Apply compost tea enriched with beneficial fungi to boost leaf phyllosphere defense."
            ],
            "cultural": [
                "Avoid continuous maize monoculture; implement crop rotation with soybeans or pulses.",
                "Avoid overhead irrigation during late afternoon hours."
            ],
            "prognosis": "High control efficacy if sprayed between V12 and tasseling (VT) stage."
        },
        "Moderate": {
            "urgency": "High",
            "summary": "Gray leaf spot spreading to ear leaf and above; potential yield reduction.",
            "chemical": [
                {"name": "Propiconazole + Difenoconazole", "dosage": "1.0 ml / L water", "interval": "10-14 days", "phi": "30 days"},
                {"name": "Azoxystrobin + Propiconazole (Quilt)", "dosage": "1.25 ml / L water", "interval": "10 days", "phi": "30 days"}
            ],
            "organic": [
                "Potassium bicarbonate foliar spray (3 g/L) + spreader sticker.",
                "Botanical extract of Reynoutria sachalinensis (Giant Knotweed extract, 2 ml/L)."
            ],
            "cultural": [
                "Implement conservation tillage burying residue if continuous corn must be grown.",
                "Ensure potassium soil nutrition is adequate (K deficiency exacerbates gray leaf spot)."
            ],
            "prognosis": "Arrests progression onto upper flag leaf canopy; protects grain fill."
        },
        "Severe": {
            "urgency": "Critical",
            "summary": "Confluent lesions coalescing across leaves; premature leaf blighting and stalk lodging risk.",
            "chemical": [
                {"name": "Trifloxystrobin + Prothioconazole", "dosage": "1.0 ml / L water", "interval": "7-10 days", "phi": "21 days"},
                {"name": "Pydiflumetofen + Fludioxonil", "dosage": "0.8 ml / L water", "interval": "10 days", "phi": "21 days"}
            ],
            "organic": [
                "Copper oxychloride (2.5 g/L) protective barrier spray.",
                "Biocontrol spray with Trichoderma viride."
            ],
            "cultural": [
                "Harvest crop early if stalk rot and lodging threaten ear drop.",
                "Select resistant corn hybrids with high GLS ratings for subsequent seasons."
            ],
            "prognosis": "Severe grain weight reduction expected; immediate fungicide salvage application required."
        }
    },

    "Corn (Maize) - Common Rust": {
        "pathogen": "Puccinia sorghi (Basidiomycete rust fungus)",
        "symptoms": "Cinnamon-brown, oval to elongate powdery pustules scattered across both leaf surfaces.",
        "Mild": {
            "urgency": "Moderate",
            "summary": "Scattered powdery rust pustules on mid-canopy leaves under cool, humid weather.",
            "chemical": [
                {"name": "Mancozeb 75 WP", "dosage": "2.0 g / L water", "interval": "10-14 days", "phi": "21 days"},
                {"name": "Azoxystrobin 250 SC", "dosage": "0.8 ml / L water", "interval": "14 days", "phi": "14 days"}
            ],
            "organic": [
                "Wettable sulfur (3 g/L) spray in early morning.",
                "Bacillus subtilis suspension (4 ml/L) to inhibit urediniospore germination."
            ],
            "cultural": [
                "Optimize field planting density to enhance air movement and reduce leaf wetness periods.",
                "Scout fields weekly during cool (16-25°C) overcast spells."
            ],
            "prognosis": "Highly responsive to triazole or strobilurin application."
        },
        "Moderate": {
            "urgency": "High",
            "summary": "Pustules multiplying across leaves; rupturing leaf epidermis and desiccating foliar tissue.",
            "chemical": [
                {"name": "Tebuconazole 25 EC", "dosage": "1.0 ml / L water", "interval": "10 days", "phi": "21 days"},
                {"name": "Pyraclostrobin + Fluxapyroxad", "dosage": "0.7 ml / L water", "interval": "10-14 days", "phi": "21 days"}
            ],
            "organic": [
                "Neem seed oil formulation (4 ml/L) emulsified with soap.",
                "Apply potassium silicate (2 ml/L) to toughen cell wall barriers."
            ],
            "cultural": [
                "Avoid overhead irrigation; maintain uniform soil moisture via furrow or drip.",
                "Avoid excess nitrogen fertilizer application."
            ],
            "prognosis": "Canopy green leaf area maintained; minimal yield penalty if treated before ear silking."
        },
        "Severe": {
            "urgency": "Critical",
            "summary": "Extensive chlorosis, dark brownish-black teliospore pustules covering foliage, leaf death.",
            "chemical": [
                {"name": "Propiconazole + Azoxystrobin", "dosage": "1.2 ml / L water", "interval": "7 days", "phi": "30 days"},
                {"name": "Picoxystrobin + Cyproconazole", "dosage": "0.8 ml / L water", "interval": "7-10 days", "phi": "21 days"}
            ],
            "organic": [
                "Liquid copper hydroxide (2.5 g/L) as a broad-spectrum contact anti-sporulant.",
                "Bio-protective sulfur drench."
            ],
            "cultural": [
                "Fast-track harvest if mature; prepare deep post-harvest tillage to bury rust residue.",
                "Plant rust-resistant hybrids possessing Rp resistance genes next season."
            ],
            "prognosis": "Significant reduction in ear fill; rescue treatment needed to protect remaining green leaves."
        }
    },

    "Corn (Maize) - Northern Leaf Blight": {
        "pathogen": "Exserohilum turcicum (Ascomycete fungus)",
        "symptoms": "Long, cigar-shaped, grayish-green to tan lesions (2.5 to 15 cm long) with smooth margins.",
        "Mild": {
            "urgency": "Moderate",
            "summary": "Early cigar-shaped lesions developing on lower leaves; favorable damp conditions.",
            "chemical": [
                {"name": "Mancozeb 75 WP", "dosage": "2.0 g / L water", "interval": "10-14 days", "phi": "21 days"},
                {"name": "Chlorothalonil 75 WP", "dosage": "1.5 g / L water", "interval": "10 days", "phi": "14 days"}
            ],
            "organic": [
                "Trichoderma harzianum foliar spray (4 g/L).",
                "Neem cake extract (5%) applied as a protective spray."
            ],
            "cultural": [
                "Rotate with non-host crops such as alfalfa, sorghum, or legumes.",
                "Ensure proper crop spacing to minimize humidity entrapment."
            ],
            "prognosis": "Readily contained if treated before lesions reach ear-level leaves."
        },
        "Moderate": {
            "urgency": "High",
            "summary": "Cigar-shaped blights extending to ear level; dark fungal spores visible in lesion centers.",
            "chemical": [
                {"name": "Azoxystrobin + Difenoconazole", "dosage": "1.0 ml / L water", "interval": "10 days", "phi": "21 days"},
                {"name": "Metconazole 8.6 SL", "dosage": "0.75 ml / L water", "interval": "10-14 days", "phi": "21 days"}
            ],
            "organic": [
                "Copper oxychloride (2.5 g/L) mixed with organic sticker.",
                "Bacillus subtilis foliar application (5 ml/L)."
            ],
            "cultural": [
                "Bury crop residue after harvest with moldboard plow to speed decay of conidia.",
                "Avoid night-time overhead irrigation."
            ],
            "prognosis": "Halts expansion of lesions; protects vital upper canopy during grain-filling."
        },
        "Severe": {
            "urgency": "Critical",
            "summary": "Large coalescent blights killing entire leaves; canopy looks fired or frost-damaged.",
            "chemical": [
                {"name": "Pyraclostrobin + Epoxiconazole", "dosage": "1.0 ml / L water", "interval": "7-10 days", "phi": "28 days"},
                {"name": "Fluoxastrobin + Flutriafol", "dosage": "0.8 ml / L water", "interval": "7 days", "phi": "21 days"}
            ],
            "organic": [
                "Bordeaux mixture (1%) application to halt external sporulation.",
                "Intensive botanical copper spray."
            ],
            "cultural": [
                "Silage harvest recommendation if grain maturation is compromised.",
                "Switch to Ht-gene resistant maize hybrids for next planting."
            ],
            "prognosis": "Severe leaf loss; rapid systemic fungicide required to preserve remaining stalk integrity."
        }
    },

    "Corn (Maize) - Healthy": {
        "pathogen": "None detected (Healthy foliar tissue)",
        "symptoms": "Uniform deep green leaf blades, intact venation, robust whorl development, no spots or pustules.",
        "Mild": {
            "urgency": "Low (Preventative)",
            "summary": "Corn canopy is healthy. Maintain standard nutrient and moisture management.",
            "chemical": [],
            "organic": ["Foliar spray with zinc-boron micronutrient blend to boost photosynthetic yield."],
            "cultural": ["Maintain clean weeding and optimal nitrogen top-dressing at knee-high stage (V6)."],
            "prognosis": "Excellent grain and stover potential."
        },
        "Moderate": {
            "urgency": "Low (Preventative)",
            "summary": "Crop is healthy.",
            "chemical": [],
            "organic": ["Monitor canopy weekly."],
            "cultural": ["Maintain soil moisture."],
            "prognosis": "Optimal."
        },
        "Severe": {
            "urgency": "Low (Preventative)",
            "summary": "Crop is healthy.",
            "chemical": [],
            "organic": ["Routine monitoring."],
            "cultural": ["Standard agronomic practices."],
            "prognosis": "Optimal."
        }
    },

    # ========================== POTATO DISEASES ==========================
    "Potato - Early Blight": {
        "pathogen": "Alternaria solani (Fungus)",
        "symptoms": "Dark brown to black necrotic spots with characteristic concentric rings ('target-board' pattern).",
        "Mild": {
            "urgency": "Moderate",
            "summary": "Target-board concentric spots appearing on older lower leaves.",
            "chemical": [
                {"name": "Mancozeb 75 WP", "dosage": "2.0 - 2.5 g / L water", "interval": "7-10 days", "phi": "7 days"},
                {"name": "Chlorothalonil 75 WP", "dosage": "2.0 g / L water", "interval": "7-10 days", "phi": "7 days"}
            ],
            "organic": [
                "Apply Copper octanoate (2.5 ml/L) as a contact protective barrier.",
                "Spray Bacillus subtilis (Serenade ASO, 4 ml/L) weekly."
            ],
            "cultural": [
                "Ensure balanced nitrogen and potassium fertilization; stressed or senescing plants are vulnerable.",
                "Avoid sprinkler irrigation; use drip to prevent leaf splash."
            ],
            "prognosis": "High recovery rate; disease is readily controlled on young plants."
        },
        "Moderate": {
            "urgency": "High",
            "summary": "Concentric rings spreading up mid-canopy; chlorotic yellow haloes around lesions.",
            "chemical": [
                {"name": "Azoxystrobin 23 SC", "dosage": "1.0 ml / L water", "interval": "7 days", "phi": "14 days"},
                {"name": "Difenoconazole 25 EC", "dosage": "0.5 ml / L water", "interval": "7 days", "phi": "14 days"},
                {"name": "Boscalid 50 WG", "dosage": "0.5 g / L water", "interval": "7-10 days", "phi": "7 days"}
            ],
            "organic": [
                "Spray Potassium bicarbonate (3.5 g/L) to disrupt fungal cell walls.",
                "Apply cold-pressed Neem oil (4 ml/L) with biological soap."
            ],
            "cultural": [
                "Prune and safely burn or bury heavily infected lower leaves.",
                "Maintain consistent hill soil moisture to prevent tuber infection."
            ],
            "prognosis": "Arrests spread; maintains healthy foliage for tuber bulk expansion."
        },
        "Severe": {
            "urgency": "Critical",
            "summary": "Extensive target blight, premature foliar collapse, danger of tuber dry rot.",
            "chemical": [
                {"name": "Pyraclostrobin + Boscalid (Pristine)", "dosage": "1.0 g / L water", "interval": "5-7 days", "phi": "7 days"},
                {"name": "Fluopyram + Trifloxystrobin", "dosage": "0.6 ml / L water", "interval": "7 days", "phi": "7 days"}
            ],
            "organic": [
                "Bordeaux mixture (1%) thorough whole-canopy spray.",
                "Liquid copper sulfate with lime barrier."
            ],
            "cultural": [
                "Allow tubers to cure in dry soil before harvest; discard bruised or infected tubers.",
                "Enforce a 3-year crop rotation omitting all Solanaceous family plants."
            ],
            "prognosis": "Halts defoliation; salvage surviving tuber crop."
        }
    },

    "Potato - Late Blight": {
        "pathogen": "Phytophthora infestans (Oomycete / water mold)",
        "symptoms": "Water-soaked irregular dark spots, pale green haloes, white velvety mildew on leaf undersides under high humidity.",
        "Mild": {
            "urgency": "High (Rapidly spreading pathogen)",
            "summary": "Early water-soaked lesions with white downy growth on leaf undersides. Fast action needed!",
            "chemical": [
                {"name": "Metalaxyl-M + Mancozeb (Ridomil Gold)", "dosage": "2.5 g / L water", "interval": "7 days", "phi": "7 days"},
                {"name": "Cymoxanil 8% + Mancozeb 64% WP", "dosage": "2.0 g / L water", "interval": "5-7 days", "phi": "7 days"}
            ],
            "organic": [
                "Copper hydroxide (Kocide 3000) at 2.0 g/L applied immediately.",
                "Phosphorous acid / potassium phosphite (3 ml/L) to trigger systemic acquired resistance (SAR)."
            ],
            "cultural": [
                "Immediately eliminate any potato cull piles or volunteer potato plants in the vicinity.",
                "Cease all sprinkler irrigation; keep foliage as dry as possible."
            ],
            "prognosis": "Good control if systemic curative fungicide is applied within 24-48 hours of infection."
        },
        "Moderate": {
            "urgency": "Critical",
            "summary": "Water-soaked blights expanding rapidly; stem lesions appearing with brown rot danger.",
            "chemical": [
                {"name": "Dimethomorph 50 WP", "dosage": "1.0 g / L water", "interval": "5 days", "phi": "7 days"},
                {"name": "Famoxadone + Cymoxanil", "dosage": "1.0 g / L water", "interval": "5-7 days", "phi": "7 days"},
                {"name": "Mandipropamid 23.4 SC", "dosage": "0.8 ml / L water", "interval": "5-7 days", "phi": "7 days"}
            ],
            "organic": [
                "Intensive copper oxychloride (3 g/L) combined with biological sticker.",
                "Trichoderma harzianum soil drench to protect developing tubers."
            ],
            "cultural": [
                "Hill up rows with extra soil (5-8 cm) to create a protective barrier preventing zoospores from washing onto tubers.",
                "Rogue and bag severely blighted plants to prevent airborne sporangia dispersal."
            ],
            "prognosis": "Can halt epidemic progression if 5-day alternating fungicide schedule is rigorously maintained."
        },
        "Severe": {
            "urgency": "Emergency",
            "summary": "Catastrophic foliar blight; entire vines collapsing with foul rotting odor, imminent tuber rot.",
            "chemical": [
                {"name": "Fluopicolide + Propamocarb (Infinito)", "dosage": "1.5 ml / L water", "interval": "5 days", "phi": "7 days"},
                {"name": "Cyazofamid 34.5 SC", "dosage": "0.6 ml / L water", "interval": "5 days", "phi": "7 days"}
            ],
            "organic": [
                "Heavy Bordeaux mixture spray (1.5%).",
                "Cut and destroy vines (haulm destruction) to save underground tubers."
            ],
            "cultural": [
                "Perform chemical or mechanical haulm killing (vine desiccation) immediately 2 weeks prior to harvest.",
                "Do not harvest during wet weather; discard any soft or brown-rotted tubers."
            ],
            "prognosis": "Crop loss imminent without vine destruction and strict harvest sanitization."
        }
    },

    "Potato - Healthy": {
        "pathogen": "None detected (Healthy foliar tissue)",
        "symptoms": "Lush compound leaves, vibrant deep green, no necrotic margins, clean stems, no sporulation.",
        "Mild": {
            "urgency": "Low (Preventative)",
            "summary": "Foliage is pristine and healthy. Maintain disease prevention and tuber growth practices.",
            "chemical": [],
            "organic": ["Foliar humic acid and kelp meal application to enhance tuber initiation."],
            "cultural": ["Ensure high hilling to protect tubers from greening (solanine) and pests."],
            "prognosis": "Optimal tuber yield."
        },
        "Moderate": {
            "urgency": "Low (Preventative)",
            "summary": "Healthy foliage.",
            "chemical": [],
            "organic": ["Monitor weekly for late blight weather warnings."],
            "cultural": ["Maintain clean furrow irrigation."],
            "prognosis": "Optimal."
        },
        "Severe": {
            "urgency": "Low (Preventative)",
            "summary": "Healthy foliage.",
            "chemical": [],
            "organic": ["Routine preventative care."],
            "cultural": ["Standard agricultural practices."],
            "prognosis": "Optimal."
        }
    },

    # ========================== TOMATO DISEASES ==========================
    "Tomato - Bacterial Spot": {
        "pathogen": "Xanthomonas perforans / euvesicatoria (Bacterium)",
        "symptoms": "Small, dark, water-soaked circular lesions (1-3 mm) turning brown/black with yellow haloes; scabby fruit spots.",
        "Mild": {
            "urgency": "Moderate",
            "summary": "Early water-soaked bacterial spots on foliage. Avoid all overhead watering.",
            "chemical": [
                {"name": "Copper Hydroxide 53.8 DF", "dosage": "2.0 g / L water", "interval": "7 days", "phi": "0 days"},
                {"name": "Mancozeb 75 WP (Tank mix with copper)", "dosage": "1.5 g / L water", "interval": "7 days", "phi": "5 days"}
            ],
            "organic": [
                "Bacillus amyloliquefaciens (Double Nickel 55, 3 g/L).",
                "Copper octanoate (soap) at 2.5 ml/L."
            ],
            "cultural": [
                "Switch to drip irrigation; bacterial cells spread via water splashing.",
                "Disinfect garden tools, stakes, and trellis lines in 10% bleach solution."
            ],
            "prognosis": "Good control when copper-mancozeb synergism is applied early."
        },
        "Moderate": {
            "urgency": "High",
            "summary": "Bacterial spots coalescing, leaf blighting and blossom drop.",
            "chemical": [
                {"name": "Kasugamycin 2% + Copper Oxychloride", "dosage": "1.5 g / L water", "interval": "7 days", "phi": "7 days"},
                {"name": "Streptomycin Sulfate 9% + Tetracycline 1% (Agrimycin)", "dosage": "0.5 g / L water", "interval": "7 days", "phi": "14 days"}
            ],
            "organic": [
                "Bacteriophage bio-control spray (AgriPhage, 2 ml/L) specific to Xanthomonas.",
                "Spray bio-surfactant rhamnolipids."
            ],
            "cultural": [
                "Avoid working in field when tomato foliage is wet to prevent mechanical transmission.",
                "Prune lower infected suckers and leaves up to 30 cm from ground."
            ],
            "prognosis": "Can be managed to protect newly developing fruit."
        },
        "Severe": {
            "urgency": "Critical",
            "summary": "Extensive defoliation, sunburn on exposed fruit, scabby necrotic bacterial lesions.",
            "chemical": [
                {"name": "Copper Hydroxide + Kasugamycin alternate", "dosage": "2.0 g / L water", "interval": "5-7 days", "phi": "7 days"},
                {"name": "Oxytetracycline formulations where registered", "dosage": "0.5 g / L water", "interval": "7 days", "phi": "14 days"}
            ],
            "organic": [
                "Heavy copper soap application (3.5 ml/L).",
                "Apply potassium silicate to fortify epidermal resistance."
            ],
            "cultural": [
                "Remove and bag severely infected plants to reduce inoculum pressure.",
                "Ensure strict 2-year rotation with non-host crops (corn, brassicas)."
            ],
            "prognosis": "Yield reduction expected; urgent action required to save undamaged fruit clusters."
        }
    },

    "Tomato - Early Blight": {
        "pathogen": "Alternaria linariae / solani (Fungus)",
        "symptoms": "Concentric dark brown rings ('bulls-eye' pattern) surrounded by yellow chlorotic halos on leaves.",
        "Mild": {
            "urgency": "Moderate",
            "summary": "Target spots emerging on bottom leaves. Prune lower canopy and apply protectants.",
            "chemical": [
                {"name": "Chlorothalonil 75 WP", "dosage": "2.0 g / L water", "interval": "7-10 days", "phi": "0 days"},
                {"name": "Mancozeb 75 WP", "dosage": "2.0 g / L water", "interval": "7-10 days", "phi": "5 days"}
            ],
            "organic": [
                "Copper octanoate (2.0 ml/L) or Copper sulfate.",
                "Bacillus subtilis foliar spray (4 ml/L)."
            ],
            "cultural": [
                "Prune bottom 30 cm of tomato foliage to eliminate soil-to-leaf splash contact.",
                "Apply 5-8 cm straw or plastic mulch under plants."
            ],
            "prognosis": "Excellent recovery when lower leaves are pruned."
        },
        "Moderate": {
            "urgency": "High",
            "summary": "Concentric bullseye spots spreading into mid-level foliage and main stems.",
            "chemical": [
                {"name": "Azoxystrobin 23 SC", "dosage": "1.0 ml / L water", "interval": "7 days", "phi": "1 day"},
                {"name": "Difenoconazole 25 EC", "dosage": "0.5 ml / L water", "interval": "7 days", "phi": "7 days"}
            ],
            "organic": [
                "Potassium bicarbonate (3 g/L) + horticultural oil (5 ml/L).",
                "Neem oil formulation (4 ml/L)."
            ],
            "cultural": [
                "Prune infected branches and dispose off-site in sealed bags.",
                "Stake and trellis plants to maximize solar exposure and air circulation."
            ],
            "prognosis": "Infection arrested with systemic triazole/strobilurin rotation."
        },
        "Severe": {
            "urgency": "Critical",
            "summary": "Extensive defoliation; stem collar rot ('collar rot' stage) and fruit calyx rot.",
            "chemical": [
                {"name": "Boscalid + Pyraclostrobin (Cabrio Duo)", "dosage": "1.0 g / L water", "interval": "5-7 days", "phi": "1 day"},
                {"name": "Fluopyram + Trifloxystrobin", "dosage": "0.6 ml / L water", "interval": "7 days", "phi": "3 days"}
            ],
            "organic": [
                "Bordeaux mixture (1%) application.",
                "Intensive liquid copper drench."
            ],
            "cultural": [
                "Clear plant debris at season conclusion; never compost early blight-infected vines.",
                "Rotate with cereals or leguminous green manures."
            ],
            "prognosis": "High leaf loss; rescue fungicides protect remaining fruit."
        }
    },

    "Tomato - Late Blight": {
        "pathogen": "Phytophthora infestans (Oomycete)",
        "symptoms": "Greasy, dark, water-soaked foliar patches, white fluffy sporulation on undersides, rapid brown stem lesions.",
        "Mild": {
            "urgency": "High (Rapid epidemic danger)",
            "summary": "Early water-soaked greasy lesions with white mildew on leaf undersides.",
            "chemical": [
                {"name": "Metalaxyl-M + Mancozeb (Ridomil Gold)", "dosage": "2.5 g / L water", "interval": "5-7 days", "phi": "7 days"},
                {"name": "Cymoxanil + Mancozeb (Curzate)", "dosage": "2.0 g / L water", "interval": "5-7 days", "phi": "3 days"}
            ],
            "organic": [
                "Fixed copper hydroxide (Kocide, 2.0 g/L) preventive spray.",
                "Potassium phosphite (3 ml/L) for induced plant resistance."
            ],
            "cultural": [
                "Keep tomato foliage dry; grow under poly-tunnels or utilize drip tape.",
                "Ensure wide spacing (60 cm) between tomato plants."
            ],
            "prognosis": "Arrests spread if systemic treatment is applied within 48 hours."
        },
        "Moderate": {
            "urgency": "Critical",
            "summary": "Large brown blights on leaves and stems; fruit developing firm brown greasy lesions.",
            "chemical": [
                {"name": "Dimethomorph 50 WP", "dosage": "1.0 g / L water", "interval": "5 days", "phi": "4 days"},
                {"name": "Mandipropamid 23 SC (Revus)", "dosage": "0.8 ml / L water", "interval": "5-7 days", "phi": "1 day"},
                {"name": "Cyazofamid 34.5 SC (Ranman)", "dosage": "0.6 ml / L water", "interval": "5 days", "phi": "1 day"}
            ],
            "organic": [
                "Copper oxychloride (3 g/L) + biological pinolene sticker.",
                "Spray Trichoderma viride."
            ],
            "cultural": [
                "Rogue and bag infected leaves and stems; do not leave discarded foliage on garden beds.",
                "Sterilize pruning tools constantly."
            ],
            "prognosis": "Epidemic halted with high-potency anti-oomycete chemistry."
        },
        "Severe": {
            "urgency": "Emergency",
            "summary": "Complete vine collapse; rotting tomato fruits, total canopy destruction.",
            "chemical": [
                {"name": "Fluopicolide + Propamocarb (Infinito)", "dosage": "1.5 ml / L water", "interval": "5 days", "phi": "3 days"},
                {"name": "Ametoctradin + Dimethomorph (Zampro)", "dosage": "1.0 ml / L water", "interval": "5 days", "phi": "4 days"}
            ],
            "organic": [
                "Immediate heavy copper drench (4 g/L).",
                "Remove and destroy ruined plants immediately."
            ],
            "cultural": [
                "Remove entire affected plants in plastic bags and incinerate or deep bury.",
                "Do not replant Solanaceous crops in the same soil without solarization."
            ],
            "prognosis": "Extreme loss; salvage healthy tomatoes and sanitize ground."
        }
    },

    "Tomato - Leaf Mold": {
        "pathogen": "Passalora fulva (syn. Cladosporium fulvum, Fungus)",
        "symptoms": "Pale green to yellowish spots on upper leaf surfaces, olive-green to brown velvety mold on leaf undersides.",
        "Mild": {
            "urgency": "Moderate",
            "summary": "Yellowish patches on upper leaf surfaces with olive mold underneath, common in humid greenhouses.",
            "chemical": [
                {"name": "Chlorothalonil 75 WP", "dosage": "2.0 g / L water", "interval": "7-10 days", "phi": "0 days"},
                {"name": "Mancozeb 75 WP", "dosage": "2.0 g / L water", "interval": "7-10 days", "phi": "5 days"}
            ],
            "organic": [
                "Copper soap fungicide (2.5 ml/L).",
                "Bacillus amyloliquefaciens (3 ml/L)."
            ],
            "cultural": [
                "Increase greenhouse ventilation with exhaust fans; maintain relative humidity below 85%.",
                "Space plants and prune lower sucker leaves to facilitate dry airflow."
            ],
            "prognosis": "Quickly controlled when relative humidity is reduced."
        },
        "Moderate": {
            "urgency": "High",
            "summary": "Velvety olive-brown mold spreading across foliage; leaves curling and wilting.",
            "chemical": [
                {"name": "Difenoconazole + Azoxystrobin", "dosage": "1.0 ml / L water", "interval": "7 days", "phi": "1 day"},
                {"name": "Cybprodinil + Fludioxonil (Switch)", "dosage": "0.8 g / L water", "interval": "7-10 days", "phi": "1 day"}
            ],
            "organic": [
                "Potassium bicarbonate (3.5 g/L) to desiccate surface conidiophores.",
                "Neem oil spray (4 ml/L)."
            ],
            "cultural": [
                "Heat greenhouse at dawn and dusk while venting to eliminate leaf condensation.",
                "Prune infected foliage."
            ],
            "prognosis": "Spread halted; canopy green surface restored."
        },
        "Severe": {
            "urgency": "Critical",
            "summary": "Dense brown mold mats covering leaves; massive premature leaf drop.",
            "chemical": [
                {"name": "Pyraclostrobin + Boscalid", "dosage": "1.0 g / L water", "interval": "7 days", "phi": "1 day"},
                {"name": "Fluopyram 500 SC", "dosage": "0.5 ml / L water", "interval": "7 days", "phi": "3 days"}
            ],
            "organic": [
                "Bordeaux mixture (1%) application.",
                "Sulfur vaporizers inside controlled greenhouse spaces."
            ],
            "cultural": [
                "Sterilize greenhouse structures, trays, and glass between production cycles.",
                "Select tomato hybrids possessing Cf resistance genes (Cf-2, Cf-4, Cf-9)."
            ],
            "prognosis": "Canopy saved with strong curative fungicide."
        }
    },

    "Tomato - Septoria Leaf Spot": {
        "pathogen": "Septoria lycopersici (Fungus)",
        "symptoms": "Numerous small circular spots (2-3 mm) with gray/tan centers, dark brown borders, and tiny black fruiting bodies (pycnidia).",
        "Mild": {
            "urgency": "Moderate",
            "summary": "Small circular spots with tiny dark centers on lowest leaves. Prune lower foliage.",
            "chemical": [
                {"name": "Chlorothalonil 75 WP", "dosage": "2.0 g / L water", "interval": "7-10 days", "phi": "0 days"},
                {"name": "Mancozeb 75 WP", "dosage": "2.0 g / L water", "interval": "7-10 days", "phi": "5 days"}
            ],
            "organic": [
                "Liquid copper hydroxide (2.0 g/L).",
                "Bacillus subtilis bio-fungicide (4 ml/L)."
            ],
            "cultural": [
                "Prune bottom leaves up to 45 cm from soil level.",
                "Apply mulch around tomato bases to create a physical barrier against rain splash."
            ],
            "prognosis": "Easily arrested when lower leaf pruning is executed promptly."
        },
        "Moderate": {
            "urgency": "High",
            "summary": "Hundreds of speckled Septoria spots advancing up the canopy; leaves yellowing and dropping.",
            "chemical": [
                {"name": "Azoxystrobin 23 SC", "dosage": "1.0 ml / L water", "interval": "7 days", "phi": "1 day"},
                {"name": "Difenoconazole 25 EC", "dosage": "0.5 ml / L water", "interval": "7 days", "phi": "7 days"}
            ],
            "organic": [
                "Potassium bicarbonate (3 g/L) with horticultural mineral oil.",
                "Neem seed oil spray (4 ml/L)."
            ],
            "cultural": [
                "Never work or prune when plants are wet from rain or dew.",
                "Disinfect tomato cages and stakes."
            ],
            "prognosis": "Stops upward canopy migration; preserves photosynthetic leaf area."
        },
        "Severe": {
            "urgency": "Critical",
            "summary": "Severe defoliation leaving stems bare and fruit vulnerable to sunscald.",
            "chemical": [
                {"name": "Pyraclostrobin + Boscalid", "dosage": "1.0 g / L water", "interval": "5-7 days", "phi": "1 day"},
                {"name": "Tebuconazole + Trifloxystrobin", "dosage": "0.7 ml / L water", "interval": "7 days", "phi": "3 days"}
            ],
            "organic": [
                "Bordeaux mixture (1%) spray.",
                "High-strength copper soap application."
            ],
            "cultural": [
                "Collect all diseased debris, place in trash bags (do not compost), and destroy.",
                "Implement 3-year rotation away from all Solanaceous family crops."
            ],
            "prognosis": "Halts final defoliation; allows existing green fruit to ripen."
        }
    },

    "Tomato - Spider Mites (Two-spotted spider mite)": {
        "pathogen": "Tetranychus urticae (Acari / Arachnid pest)",
        "symptoms": "Fine yellow stippling / speckling on upper leaf surfaces, delicate webbing on leaf undersides, bronzed foliage.",
        "Mild": {
            "urgency": "Moderate",
            "summary": "Fine yellow speckles and light webbing on leaf undersides during hot, dry weather.",
            "chemical": [
                {"name": "Spiromesifen 22.9 SC (Oberon)", "dosage": "0.75 ml / L water", "interval": "10-14 days", "phi": "3 days"},
                {"name": "Hexythiazox 5.45 EC", "dosage": "0.5 ml / L water", "interval": "14 days", "phi": "1 day"}
            ],
            "organic": [
                "Release predatory mites (Phytoseiulus persimilis or Neoseiulus californicus).",
                "Apply Insecticidal potassium soap (5 ml/L) focusing on leaf undersides.",
                "Horticultural neem oil spray (4 ml/L)."
            ],
            "cultural": [
                "Spray water mist on leaf undersides to raise localized humidity and disrupt mite reproduction.",
                "Control dusty field borders with road watering."
            ],
            "prognosis": "Predatory mites and soaps achieve prompt knockdown."
        },
        "Moderate": {
            "urgency": "High",
            "summary": "Dense webbing over leaf terminals; leaves bronzing and drying out.",
            "chemical": [
                {"name": "Abamectin 1.8 EC", "dosage": "0.5 ml / L water", "interval": "7 days", "phi": "3 days"},
                {"name": "Bifenazate 43.2 SC (Floramite)", "dosage": "0.4 ml / L water", "interval": "7-10 days", "phi": "3 days"}
            ],
            "organic": [
                "Heavy application of Beauveria bassiana bio-insecticide (3 g/L).",
                "Rosemary oil / thyme oil botanical miticide spray."
            ],
            "cultural": [
                "Prune heavily webbed leaf clusters and seal in plastic bags.",
                "Maintain overhead sprinkler misting during midday peak heat."
            ],
            "prognosis": "Mite colony collapse within 3-5 days under targeted miticide treatment."
        },
        "Severe": {
            "urgency": "Critical",
            "summary": "Thick webs encasing whole branches, complete foliar chlorosis, leaf desiccation.",
            "chemical": [
                {"name": "Cyflumetofen 20 SC (Nealta)", "dosage": "1.0 ml / L water", "interval": "7 days", "phi": "1 day"},
                {"name": "Fenpyroximate 5 SC", "dosage": "1.0 ml / L water", "interval": "7 days", "phi": "1 day"}
            ],
            "organic": [
                "Suffoil-X / refined mineral oil spray (10 ml/L) to suffocate mites and eggs.",
                "Pyrethrin + canola oil botanical knockdown."
            ],
            "cultural": [
                "Prune severely ruined terminals immediately.",
                "Eradicate broadleaf weed hosts (e.g., pigweed, morning glory) in surrounding field borders."
            ],
            "prognosis": "Requires high-volume spraying (with good leaf underside coverage) to save tomato crop."
        }
    },

    "Tomato - Target Spot": {
        "pathogen": "Corynespora cassiicola (Fungus)",
        "symptoms": "Brown circular lesions with faint concentric rings and distinctive yellow haloes; lesions cause leaf drop.",
        "Mild": {
            "urgency": "Moderate",
            "summary": "Circular target lesions appearing on lower foliage in warm, humid weather.",
            "chemical": [
                {"name": "Chlorothalonil 75 WP", "dosage": "2.0 g / L water", "interval": "7-10 days", "phi": "0 days"},
                {"name": "Mancozeb 75 WP", "dosage": "2.0 g / L water", "interval": "7-10 days", "phi": "5 days"}
            ],
            "organic": [
                "Liquid copper hydroxide (2.0 g/L).",
                "Bacillus subtilis bio-fungicide (4 ml/L)."
            ],
            "cultural": [
                "Prune bottom 25-30 cm of tomato foliage.",
                "Improve plant spacing and staking to maximize ventilation."
            ],
            "prognosis": "High recovery if protective fungicides are applied early."
        },
        "Moderate": {
            "urgency": "High",
            "summary": "Target lesions enlarging and causing significant foliar chlorosis and fruit spotting.",
            "chemical": [
                {"name": "Azoxystrobin + Difenoconazole", "dosage": "1.0 ml / L water", "interval": "7 days", "phi": "1 day"},
                {"name": "Fluopyram + Pyrimethanil (Luna Tranquility)", "dosage": "0.8 ml / L water", "interval": "7 days", "phi": "1 day"}
            ],
            "organic": [
                "Potassium bicarbonate (3.5 g/L) + neem oil (3 ml/L).",
                "Reynoutria sachalinensis extract (Regalia, 2 ml/L)."
            ],
            "cultural": [
                "Avoid overhead irrigation; water exclusively at soil level.",
                "Remove fallen infected leaves immediately."
            ],
            "prognosis": "Arrests spread; maintains healthy foliage for fruit fill."
        },
        "Severe": {
            "urgency": "Critical",
            "summary": "Widespread leaf blighting and large sunken circular lesions on green tomato fruits.",
            "chemical": [
                {"name": "Boscalid + Pyraclostrobin (Pristine)", "dosage": "1.0 g / L water", "interval": "5-7 days", "phi": "1 day"},
                {"name": "Penthiopyrad 20 SC (Fontelis)", "dosage": "1.0 ml / L water", "interval": "7 days", "phi": "1 day"}
            ],
            "organic": [
                "Bordeaux mixture (1%) whole-canopy spray.",
                "Heavy copper soap application."
            ],
            "cultural": [
                "Remove and dispose of severely damaged plant biomass.",
                "Enforce 2-3 year crop rotation away from solanaceous and cucurbit crops."
            ],
            "prognosis": "Saves surviving fruit; rigorous fungicide rotation essential."
        }
    },

    "Tomato - Tomato Yellow Leaf Curl Virus": {
        "pathogen": "Tomato Yellow Leaf Curl Virus (TYLCV, Begomovirus) transmitted by Whiteflies (Bemisia tabaci)",
        "symptoms": "Upward curling and cupping of leaf margins, severe interveinal chlorosis, stunted bushy plant habit, flower abortion.",
        "Mild": {
            "urgency": "High (Viral vector control critical)",
            "summary": "Early upward leaf curling and yellowing on young shoot terminals. Control whitefly insect vectors immediately!",
            "chemical": [
                {"name": "Thiamethoxam 25 WG (Systemic insecticide)", "dosage": "0.3 g / L water", "interval": "10-14 days", "phi": "5 days"},
                {"name": "Spirotetramat 11.01 SC (Movento)", "dosage": "0.75 ml / L water", "interval": "14 days", "phi": "1 day"},
                {"name": "Acetamiprid 20 SP", "dosage": "0.4 g / L water", "interval": "10 days", "phi": "3 days"}
            ],
            "organic": [
                "Spray cold-pressed Neem oil (5 ml/L) mixed with insecticidal soap.",
                "Release parasitic wasps (Encarsia formosa or Eretmocerus eremicus) against whitefly nymphs.",
                "Install yellow sticky cards (1 card per 10 m²) to trap adult whiteflies."
            ],
            "cultural": [
                "Rogue (pull out) and bag symptomatic virus-infected plants immediately to prevent whitefly vector acquisition.",
                "Install 50-mesh insect-proof netting in greenhouse vents."
            ],
            "prognosis": "Virus cannot be cured once inside the plant; management focuses entirely on halting vector spread."
        },
        "Moderate": {
            "urgency": "Critical",
            "summary": "Stunted shoot growth, cup-shaped yellow leaves, widespread whitefly presence in field.",
            "chemical": [
                {"name": "Dinotefuran 20 SG", "dosage": "0.5 g / L water", "interval": "7-10 days", "phi": "1 day"},
                {"name": "Pyriproxyfen 10 EC (Insect growth regulator)", "dosage": "1.0 ml / L water", "interval": "10 days", "phi": "3 days"}
            ],
            "organic": [
                "Apply Beauveria bassiana entomopathogenic fungus (BotaniGard, 3 g/L) against whiteflies.",
                "Foliar spray with potassium silicate to strengthen plant vigor."
            ],
            "cultural": [
                "Eradicate infected tomato plants; destroy nearby weeds (especially Datura, Solanum nigrum, Malva) which serve as viral reservoirs.",
                "Use silver reflective plastic mulches to repel incoming whiteflies."
            ],
            "prognosis": "Infected plants will yield poorly; focus on protecting surrounding healthy plants."
        },
        "Severe": {
            "urgency": "Emergency",
            "summary": "Severe dwarfing/stunting ('bonsai' appearance), complete flower drop, no fruit development.",
            "chemical": [
                {"name": "Flupyradifurone 17.09 SL (Sivanto)", "dosage": "1.0 ml / L water", "interval": "7 days", "phi": "1 day"},
                {"name": "Cyantraniliprole 10 OD (Benevia)", "dosage": "1.25 ml / L water", "interval": "7 days", "phi": "1 day"}
            ],
            "organic": [
                "Pyrethrin botanical insecticide (1.5 ml/L) with horticultural mineral oil.",
                "Total crop sanitation."
            ],
            "cultural": [
                "Uproot and burn heavily infected plants.",
                "Plant TYLCV-resistant tomato cultivars (possessing Ty-1, Ty-2, or Ty-3 resistance genes) for subsequent cycles."
            ],
            "prognosis": "Infected plants are commercially unproductive; sanitize field and maintain strict vector control."
        }
    },

    "Tomato - Tomato Mosaic Virus": {
        "pathogen": "Tomato Mosaic Virus (ToMV, Tobamovirus) — mechanically transmitted via sap, hands, tools, and seeds",
        "symptoms": "Mottled light and dark green mosaic patterns on leaves, fern-like leaf distortion (shoestringing), internal fruit browning.",
        "Mild": {
            "urgency": "High (Mechanically contagious)",
            "summary": "Mottled mosaic patterns on young leaves. Highly infectious via mechanical contact!",
            "chemical": [
                {"name": "No chemical viricide exists", "dosage": "N/A", "interval": "N/A", "phi": "0 days"}
            ],
            "organic": [
                "Foliar spray with skim milk solution (10-20% in water) — milk proteins neutralize viral capsids on plant surfaces.",
                "Apply Chitosan oligosaccharide (2 ml/L) to stimulate systemic plant immunity."
            ],
            "cultural": [
                "Do NOT smoke or use tobacco products near tomato plants (tobacco can harbor ToMV).",
                "Wash hands in soapy water or 20% non-fat dry milk solution before handling plants.",
                "Sterilize pruning tools in trisodium phosphate (TSP, 10%) or Virkon S."
            ],
            "prognosis": "Incurable; strict quarantine of infected plants prevents field-wide spread."
        },
        "Moderate": {
            "urgency": "Critical",
            "summary": "Mosaic mottling across canopy, leaf narrowing and distortion.",
            "chemical": [],
            "organic": [
                "Continue milk protein wash (100 ml whole milk per 1 L water) on adjacent plants.",
                "Seaweed extract spray to maintain plant vigor."
            ],
            "cultural": [
                "Gently rogue and bag infected plants without letting foliage brush against neighboring healthy tomatoes.",
                "Disinfect stakes and trellises."
            ],
            "prognosis": "Prevents mechanical epidemic; protects remaining crop."
        },
        "Severe": {
            "urgency": "Emergency",
            "summary": "Severe fern-leaf shoestring distortion, stunted growth, brown internal necrosis in fruits.",
            "chemical": [],
            "organic": [
                "Apply systemic bio-stimulants to unaffected buffer rows."
            ],
            "cultural": [
                "Eradicate infected plants immediately and burn or bury off-site.",
                "Soak seeds in 10% trisodium phosphate (TSP) for 30 minutes before future sowings, or use certified ToMV-resistant seeds (Tm-2^2 gene)."
            ],
            "prognosis": "Infected plants must be culled; zero tolerance for mechanical spread."
        }
    },

    "Tomato - Healthy": {
        "pathogen": "None detected (Healthy foliar tissue)",
        "symptoms": "Robust deep green foliage, vigorous growth, uniform leaflets with serrated margins, clean stems, no spots.",
        "Mild": {
            "urgency": "Low (Preventative)",
            "summary": "Foliage is healthy and disease-free. Maintain proper nutrition, trellising, and monitoring.",
            "chemical": [],
            "organic": ["Apply balanced calcium-boron foliar spray (2 ml/L) to prevent blossom end rot in developing fruits."],
            "cultural": [
                "Maintain uniform soil moisture with drip irrigation.",
                "Mulch beds with clean straw to protect foliage from soil splashes."
            ],
            "prognosis": "Optimal growth, flowering, and fruit set."
        },
        "Moderate": {
            "urgency": "Low (Preventative)",
            "summary": "Healthy foliage.",
            "chemical": [],
            "organic": ["Monitor weekly for fungal and viral symptoms."],
            "cultural": ["Ensure consistent suckering and trellising."],
            "prognosis": "Optimal."
        },
        "Severe": {
            "urgency": "Low (Preventative)",
            "summary": "Healthy foliage.",
            "chemical": [],
            "organic": ["Routine preventative care."],
            "cultural": ["Standard agricultural practices."],
            "prognosis": "Optimal."
        }
    }
}


def get_treatment_recommendation(disease_name: str, severity_stage: str = "Moderate") -> dict:
    """
    Lookup comprehensive agronomic recommendation for a given disease and severity level.
    """
    if severity_stage not in ["Mild", "Moderate", "Severe"]:
        severity_stage = "Moderate"

    record = TREATMENT_DATABASE.get(disease_name)
    if not record:
        # Fallback generic record if exact class name doesn't match
        return {
            "disease": disease_name,
            "severity": severity_stage,
            "pathogen": "Unspecified Plant Pathogen",
            "symptoms": "Foliar discoloration or lesions observed.",
            "urgency": "Moderate",
            "summary": f"Detected {disease_name} at {severity_stage} severity. Implement integrated pest management.",
            "chemical": [
                {"name": "Broad-spectrum Protective Fungicide (Mancozeb 75 WP)", "dosage": "2.0 g / L water", "interval": "10 days", "phi": "14 days"}
            ],
            "organic": ["Apply Copper Hydroxide (2 g/L) or cold-pressed Neem oil (3 ml/L)."],
            "cultural": ["Prune damaged lower leaves, sanitize pruning shears, and improve canopy aeration."],
            "prognosis": "Prompt treatment prevents secondary infection spread."
        }

    severity_plan = record.get(severity_stage, record.get("Moderate"))
    return {
        "disease": disease_name,
        "severity": severity_stage,
        "pathogen": record.get("pathogen", "N/A"),
        "symptoms": record.get("symptoms", "N/A"),
        "urgency": severity_plan.get("urgency", "Moderate"),
        "summary": severity_plan.get("summary", ""),
        "chemical": severity_plan.get("chemical", []),
        "organic": severity_plan.get("organic", []),
        "cultural": severity_plan.get("cultural", []),
        "prognosis": severity_plan.get("prognosis", "")
    }


if __name__ == "__main__":
    test_rec = get_treatment_recommendation("Tomato - Early Blight", "Moderate")
    print(f"Disease: {test_rec['disease']} ({test_rec['severity']})")
    print(f"Pathogen: {test_rec['pathogen']}")
    print(f"Urgency: {test_rec['urgency']}")
    print("Chemical:", test_rec["chemical"])
