export type RelationType = "synonym" | "antonym";
export type Difficulty = "Core" | "Exam-support" | "Extended";
export type OptionKey = "A" | "B" | "C" | "D";

export type SourceEvidence = {
  sourceType: "dictionary" | "thesaurus" | "internal" | "other";
  sourceName: string;
  urlOrCitation: string;
  accessedAt: string;
  claimAllowed: boolean;
  sourceNote: string;
};

export type RelationGroup = {
  id: string;
  type: RelationType;
  headword: string;
  relatedTerms: string[];
  answer: string;
  meaning: string;
  partOfSpeech: "adjektiva" | "frasa adjektival";
  difficulty: Difficulty;
  tier: Difficulty;
  senseBoundary: string;
  commonTrap: string;
  packageSlug: string;
  order: number;
  sourceEvidence: SourceEvidence[];
};

export type Question = {
  id: string;
  packageSlug: string;
  relationGroupId: string;
  type: RelationType;
  prompt: string;
  options: Record<OptionKey, string>;
  correctOption: OptionKey;
  explanation: string;
  originNote: string;
};

export type LearningPackage = {
  slug: string;
  title: string;
  type: RelationType;
  order: number;
  questionIds: string[];
};

type PairSeed = {
  headword: string;
  answer: string;
  support?: string;
  difficulty?: Difficulty;
  partOfSpeech?: "adjektiva" | "frasa adjektival";
};

const sourceEvidence: SourceEvidence[] = [
  {
    sourceType: "dictionary",
    sourceName: "KBBI VI Daring",
    urlOrCitation: "https://kbbi.kemendikdasmen.go.id/",
    accessedAt: "2026-05-18",
    claimAllowed: false,
    sourceNote: "Used to verify Indonesian meaning and class; explanations are original paraphrases.",
  },
  {
    sourceType: "dictionary",
    sourceName: "KBBI Online",
    urlOrCitation: "https://kbbi.web.id/",
    accessedAt: "2026-05-18",
    claimAllowed: false,
    sourceNote: "Used as a supporting lookup for Indonesian headword checks; relation wording remains original.",
  },
  {
    sourceType: "thesaurus",
    sourceName: "Tesaurus Tematis Bahasa Indonesia",
    urlOrCitation: "https://tesaurus.kemdikbud.go.id/",
    accessedAt: "2026-05-18",
    claimAllowed: false,
    sourceNote: "Used to verify relation candidates; quiz wording is original and not copied from test banks.",
  },
];

const synonymRelatedTerms: Record<string, string[]> = {
  abstrak: ["konseptual", "teoretis", "niskala", "mujarad", "tanwujud", "imajiner"],
  absolut: ["mutlak", "sepenuhnya", "total", "penuh", "tanpa syarat", "final"],
  adaptif: ["akomodatif", "menyesuaikan diri", "luwes", "lentur", "fleksibel", "responsif"],
  ajek: ["stabil", "tetap", "konstan", "konsisten", "mantap", "kukuh"],
  akurat: ["tepat", "cermat", "teliti", "presisi", "sahih", "benar"],
  aktif: ["dinamis", "giat", "rajin", "bergerak", "produktif", "energik"],
  aktual: ["terkini", "mutakhir", "terbaru", "hangat", "kontemporer", "kini"],
  alamiah: ["natural", "wajar", "alami", "kodrati", "asli", "organik"],
  andal: ["terpercaya", "dapat diandalkan", "tepercaya", "reliabel", "teruji", "mantap"],
  antusias: ["bersemangat", "bergairah", "berapi-api", "berhasrat", "berminat", "penuh minat"],
  apik: ["rapi", "tertata", "indah", "elok", "bagus", "bersih"],
  arif: ["bijaksana", "berhikmat", "cendekia", "bestari", "pandai", "budiman"],
  autentik: ["sahih", "asli", "valid", "benar", "orisinal", "sejati"],
  cakap: ["terampil", "mahir", "mampu", "pandai", "kompeten", "cekatan"],
  canggih: ["maju", "modern", "mutakhir", "kompleks", "hebat", "tinggi"],
  cekatan: ["sigap", "tangkas", "gesit", "lincah", "cepat", "terampil"],
  cemerlang: ["gemilang", "unggul", "brilian", "terang", "bersinar", "bagus sekali"],
  cermat: ["saksama", "teliti", "hati-hati", "akurat", "jeli", "rinci"],
  cerdas: ["pandai", "pintar", "cerdik", "intelek", "brilian", "tajam"],
  damai: ["tenteram", "tenang", "rukun", "aman", "sentosa", "harmonis"],
  efektif: ["manjur", "berhasil guna", "ampuh", "mujarab", "berdaya guna", "tepat sasaran"],
  efisien: ["hemat", "tepat guna", "irit", "ekonomis", "produktif", "tidak boros"],
  eksplisit: ["gamblang", "jelas", "tegas", "terang", "tersurat", "lugas"],
  elastis: ["lentur", "kenyal", "luwes", "fleksibel", "mudah berubah", "mulur"],
  esensial: ["pokok", "utama", "mendasar", "fundamental", "penting", "hakiki"],
  fleksibel: ["luwes", "mudah menyesuaikan", "lentur", "elastis", "adaptif", "longgar"],
  formal: ["resmi", "baku", "seremonial", "protokoler", "sah", "menurut aturan"],
  fundamental: ["mendasar", "pokok", "dasar", "esensial", "utama", "elementer"],
  global: ["mendunia", "menyeluruh", "universal", "luas", "umum", "internasional"],
  harmonis: ["selaras", "serasi", "rukun", "seimbang", "padu", "cocok"],
  heterogen: ["beragam", "majemuk", "bermacam-macam", "variatif", "aneka", "campuran"],
  higienis: ["bersih", "sehat", "steril", "saniter", "bebas kuman", "terawat"],
  ideal: ["sempurna", "sesuai harapan", "teladan", "optimal", "patut", "terbaik"],
  identik: ["sama", "serupa", "sepadan", "persis", "kembar", "tidak berbeda"],
  imajiner: ["khayali", "rekaan", "fiktif", "maya", "semu", "khayal"],
  implisit: ["tersirat", "tidak langsung", "tersembunyi", "terpendam", "terkandung", "laten"],
  independen: ["mandiri", "bebas", "otonom", "berdikari", "lepas", "merdeka"],
  intensif: ["gencar", "sungguh-sungguh", "mendalam", "tekun", "serius", "kuat"],
  kondusif: ["mendukung", "menunjang", "menguntungkan", "membantu", "memadai", "baik bagi"],
  konsisten: ["taat asas", "ajek", "tetap", "selaras", "konsekuen", "stabil"],
  konkret: ["nyata", "berwujud", "faktual", "aktual", "riil", "kasatmata"],
  konvensional: ["lazim", "umum", "tradisional", "biasa", "baku", "mapan"],
  kreatif: ["inovatif", "mencipta", "produktif", "imajinatif", "orisinal", "inventif"],
  krusial: ["penting", "menentukan", "vital", "kritis", "pokok", "genting"],
  kukuh: ["teguh", "kuat", "kokoh", "mantap", "solid", "tegar"],
  lambat: ["pelan", "perlahan", "lelet", "lamban", "alon", "tidak cepat"],
  lugas: ["terus terang", "jelas", "tegas", "polos", "gamblang", "langsung"],
  luhur: ["mulia", "terhormat", "agung", "tinggi", "adiluhung", "bermartabat"],
  mandek: ["stagnan", "terhenti", "macet", "berhenti", "tersendat", "tidak bergerak"],
  matang: ["dewasa", "siap", "masak", "sempurna", "mantap", "berkembang penuh"],
  maksimal: ["tertinggi", "paling besar", "optimal", "puncak", "penuh", "sepenuhnya"],
  minimal: ["terendah", "paling kecil", "sekurang-kurangnya", "sedikitnya", "minimum", "paling sedikit"],
  mutakhir: ["terbaru", "terkini", "modern", "aktual", "kontemporer", "paling baru"],
  netral: ["tidak memihak", "berimbang", "objektif", "bebas", "imparsial", "tengah"],
  objektif: ["apa adanya", "berdasarkan fakta", "netral", "imparsial", "faktual", "tidak subjektif"],
  optimal: ["terbaik", "paling sesuai", "maksimal", "prima", "paling baik", "ideal"],
  orisinal: ["asli", "bukan tiruan", "autentik", "tulen", "murni", "unik"],
  padat: ["ringkas", "singkat berisi", "mampat", "kompak", "penuh", "bernas"],
  permisif: ["longgar", "membolehkan", "toleran", "lunak", "terbuka", "tidak ketat"],
  pesimistis: ["putus asa", "tidak berharap", "muram", "skeptis", "negatif", "kecil hati"],
  positif: ["baik", "membangun", "konstruktif", "afirmatif", "menguntungkan", "jelas"],
  pragmatis: ["praktis", "berguna langsung", "realistis", "fungsional", "utilitarian", "membumi"],
  presisi: ["telak", "sangat tepat", "akurat", "cermat", "tepat sekali", "jitu"],
  produktif: ["giat menghasilkan", "menghasilkan", "subur", "aktif", "kreatif", "berdaya hasil"],
  rasional: ["bernalar", "masuk akal", "logis", "wajar", "objektif", "beralasan"],
  relatif: ["nisbi", "tidak mutlak", "bergantung", "komparatif", "sebanding", "kontekstual"],
  relevan: ["berkaitan", "sesuai", "berhubungan", "terkait", "cocok", "tepat guna"],
  responsif: ["tanggap", "cepat merespons", "peka", "reaktif", "sigap", "mudah menanggapi"],
  rutin: ["berkala", "teratur", "biasa", "tetap", "periodik", "berulang"],
  saksama: ["teliti", "cermat", "hati-hati", "rinci", "detail", "akurat"],
  santun: ["sopan", "beradab", "halus", "ramah", "takzim", "patut"],
  sederhana: ["bersahaja", "tidak berlebihan", "simpel", "mudah", "biasa", "lugas"],
  signifikan: ["berarti", "penting", "bermakna", "nyata", "besar", "substansial"],
  solid: ["kokoh", "padu", "kuat", "kompak", "mantap", "teguh"],
  spesifik: ["khusus", "tertentu", "khas", "rinci", "detail", "terarah"],
  sporadis: ["sesekali", "tidak teratur", "jarang", "kadang-kadang", "terpencar", "insidental"],
  stagnan: ["mandek", "tidak bergerak", "terhenti", "macet", "statis", "tetap"],
  subjektif: ["pribadi", "berdasarkan pandangan sendiri", "personal", "bias", "individual", "sepihak"],
  substansial: ["berbobot", "berisi", "penting", "besar", "berarti", "signifikan"],
  taktis: ["terencana", "berstrategi", "strategis", "terarah", "cerdik", "praktis"],
  tangguh: ["kuat", "ulet", "kokoh", "tahan", "tegar", "perkasa"],
  tegas: ["jelas sikap", "tidak ragu", "pasti", "lugas", "tandas", "keras"],
  toleran: ["tenggang rasa", "lapang dada", "permisif", "terbuka", "sabar", "menghargai"],
  transparan: ["terbuka", "jelas", "tembus pandang", "gamblang", "terang", "akuntabel"],
  universal: ["berlaku umum", "menyeluruh", "global", "semesta", "umum", "mendunia"],
  valid: ["absah", "sah", "benar", "sahih", "berlaku", "dapat diterima"],
  variatif: ["beraneka", "bermacam-macam", "beragam", "majemuk", "aneka", "bervariasi"],
  vital: ["sangat penting", "pokok", "krusial", "esensial", "menentukan", "utama"],
  waspada: ["awas", "berhati-hati", "siaga", "hati-hati", "cermat", "berjaga-jaga"],
  wajar: ["pantas", "layak", "normal", "lumrah", "patut", "biasa"],
  yakin: ["percaya", "mantap", "pasti", "optimistis", "teguh", "tidak ragu"],
  yuridis: ["hukum", "berdasarkan hukum", "legal", "sah", "menurut hukum", "perundang-undangan"],
  adaptabel: ["mudah menyesuaikan", "luwes", "fleksibel", "adaptif", "lentur", "akomodatif"],
  akuntabel: ["dapat dipertanggungjawabkan", "bertanggung jawab", "transparan", "terukur", "bisa diaudit", "kredibel"],
  proaktif: ["inisiatif", "lebih dulu bertindak", "aktif", "tanggap", "responsif", "sigap"],
  selektif: ["pilih-pilih", "cermat memilih", "teliti", "hati-hati", "ketat", "saksama"],
  sistematis: ["teratur", "tersusun", "runtut", "terstruktur", "metodis", "tertib"],
  visioner: ["berpandangan jauh", "berwawasan ke depan", "futuristis", "progresif", "jauh pandang", "berpikir maju"],
  komprehensif: ["menyeluruh", "lengkap", "luas", "utuh", "ekstensif", "integral"],
  proporsional: ["seimbang", "sesuai bagian", "berimbang", "selaras", "adil", "sepadan"],
};

const synonymSeeds: PairSeed[] = [
  { headword: "abstrak", answer: "konseptual", support: "teoretis" },
  { headword: "absolut", answer: "mutlak", support: "sepenuhnya" },
  { headword: "adaptif", answer: "akomodatif", support: "menyesuaikan diri" },
  { headword: "ajek", answer: "stabil", support: "tetap" },
  { headword: "akurat", answer: "tepat", support: "cermat" },
  { headword: "aktif", answer: "dinamis", support: "giat" },
  { headword: "aktual", answer: "terkini", support: "mutakhir" },
  { headword: "alamiah", answer: "natural", support: "wajar" },
  { headword: "andal", answer: "terpercaya", support: "dapat diandalkan" },
  { headword: "antusias", answer: "bersemangat", support: "bergairah" },
  { headword: "apik", answer: "rapi", support: "tertata" },
  { headword: "arif", answer: "bijaksana", support: "berhikmat" },
  { headword: "autentik", answer: "sahih", support: "asli" },
  { headword: "cakap", answer: "terampil", support: "mahir" },
  { headword: "canggih", answer: "maju", support: "modern" },
  { headword: "cekatan", answer: "sigap", support: "tangkas" },
  { headword: "cemerlang", answer: "gemilang", support: "unggul" },
  { headword: "cermat", answer: "saksama", support: "teliti" },
  { headword: "cerdas", answer: "pandai", support: "pintar" },
  { headword: "damai", answer: "tenteram", support: "tenang" },
  { headword: "efektif", answer: "manjur", support: "berhasil guna" },
  { headword: "efisien", answer: "hemat", support: "tepat guna" },
  { headword: "eksplisit", answer: "gamblang", support: "jelas" },
  { headword: "elastis", answer: "lentur", support: "kenyal" },
  { headword: "esensial", answer: "pokok", support: "utama" },
  { headword: "fleksibel", answer: "luwes", support: "mudah menyesuaikan" },
  { headword: "formal", answer: "resmi", support: "baku" },
  { headword: "fundamental", answer: "mendasar", support: "pokok" },
  { headword: "global", answer: "mendunia", support: "menyeluruh" },
  { headword: "harmonis", answer: "selaras", support: "serasi" },
  { headword: "heterogen", answer: "beragam", support: "majemuk" },
  { headword: "higienis", answer: "bersih", support: "sehat" },
  { headword: "ideal", answer: "sempurna", support: "sesuai harapan" },
  { headword: "identik", answer: "sama", support: "serupa" },
  { headword: "imajiner", answer: "khayali", support: "rekaan" },
  { headword: "implisit", answer: "tersirat", support: "tidak langsung" },
  { headword: "independen", answer: "mandiri", support: "bebas" },
  { headword: "intensif", answer: "gencar", support: "sungguh-sungguh" },
  { headword: "kondusif", answer: "mendukung", support: "menunjang" },
  { headword: "konsisten", answer: "taat asas", support: "ajek" },
  { headword: "konkret", answer: "nyata", support: "berwujud" },
  { headword: "konvensional", answer: "lazim", support: "umum" },
  { headword: "kreatif", answer: "inovatif", support: "mencipta" },
  { headword: "krusial", answer: "penting", support: "menentukan" },
  { headword: "kukuh", answer: "teguh", support: "kuat" },
  { headword: "lambat", answer: "pelan", support: "perlahan" },
  { headword: "lugas", answer: "terus terang", support: "jelas" },
  { headword: "luhur", answer: "mulia", support: "terhormat" },
  { headword: "mandek", answer: "stagnan", support: "terhenti" },
  { headword: "matang", answer: "dewasa", support: "siap" },
  { headword: "maksimal", answer: "tertinggi", support: "paling besar" },
  { headword: "minimal", answer: "terendah", support: "paling kecil" },
  { headword: "mutakhir", answer: "terbaru", support: "terkini" },
  { headword: "netral", answer: "tidak memihak", support: "berimbang" },
  { headword: "objektif", answer: "apa adanya", support: "berdasarkan fakta" },
  { headword: "optimal", answer: "terbaik", support: "paling sesuai" },
  { headword: "orisinal", answer: "asli", support: "bukan tiruan" },
  { headword: "padat", answer: "ringkas", support: "singkat berisi" },
  { headword: "permisif", answer: "longgar", support: "membolehkan" },
  { headword: "pesimistis", answer: "putus asa", support: "tidak berharap" },
  { headword: "positif", answer: "baik", support: "membangun" },
  { headword: "pragmatis", answer: "praktis", support: "berguna langsung" },
  { headword: "presisi", answer: "telak", support: "sangat tepat" },
  { headword: "produktif", answer: "giat menghasilkan", support: "menghasilkan" },
  { headword: "rasional", answer: "bernalar", support: "masuk akal" },
  { headword: "relatif", answer: "nisbi", support: "tidak mutlak" },
  { headword: "relevan", answer: "berkaitan", support: "sesuai" },
  { headword: "responsif", answer: "tanggap", support: "cepat merespons" },
  { headword: "rutin", answer: "berkala", support: "teratur" },
  { headword: "saksama", answer: "teliti", support: "cermat" },
  { headword: "santun", answer: "sopan", support: "beradab" },
  { headword: "sederhana", answer: "bersahaja", support: "tidak berlebihan" },
  { headword: "signifikan", answer: "berarti", support: "penting" },
  { headword: "solid", answer: "kokoh", support: "padu" },
  { headword: "spesifik", answer: "khusus", support: "tertentu" },
  { headword: "sporadis", answer: "sesekali", support: "tidak teratur" },
  { headword: "stagnan", answer: "mandek", support: "tidak bergerak" },
  { headword: "subjektif", answer: "pribadi", support: "berdasarkan pandangan sendiri" },
  { headword: "substansial", answer: "berbobot", support: "berisi" },
  { headword: "taktis", answer: "terencana", support: "berstrategi" },
  { headword: "tangguh", answer: "kuat", support: "ulet" },
  { headword: "tegas", answer: "jelas sikap", support: "tidak ragu" },
  { headword: "toleran", answer: "tenggang rasa", support: "lapang dada" },
  { headword: "transparan", answer: "terbuka", support: "jelas" },
  { headword: "universal", answer: "berlaku umum", support: "menyeluruh" },
  { headword: "valid", answer: "absah", support: "sah" },
  { headword: "variatif", answer: "beraneka", support: "bermacam-macam" },
  { headword: "vital", answer: "sangat penting", support: "pokok" },
  { headword: "waspada", answer: "awas", support: "berhati-hati" },
  { headword: "wajar", answer: "pantas", support: "layak" },
  { headword: "yakin", answer: "percaya", support: "mantap" },
  { headword: "yuridis", answer: "hukum", support: "berdasarkan hukum", partOfSpeech: "frasa adjektival" },
  { headword: "adaptabel", answer: "mudah menyesuaikan", support: "luwes", partOfSpeech: "frasa adjektival" },
  { headword: "akuntabel", answer: "dapat dipertanggungjawabkan", support: "bertanggung jawab", partOfSpeech: "frasa adjektival" },
  { headword: "proaktif", answer: "inisiatif", support: "lebih dulu bertindak" },
  { headword: "selektif", answer: "pilih-pilih", support: "cermat memilih" },
  { headword: "sistematis", answer: "teratur", support: "tersusun" },
  { headword: "visioner", answer: "berpandangan jauh", support: "berwawasan ke depan", partOfSpeech: "frasa adjektival" },
  { headword: "komprehensif", answer: "menyeluruh", support: "lengkap" },
  { headword: "proporsional", answer: "seimbang", support: "sesuai bagian" },
];

const antonymSeeds: PairSeed[] = [
  { headword: "abadi", answer: "fana", support: "sementara" },
  { headword: "abstrak", answer: "konkret", support: "nyata" },
  { headword: "aktif", answer: "pasif", support: "diam" },
  { headword: "akurat", answer: "keliru", support: "salah" },
  { headword: "aman", answer: "rawan", support: "berbahaya" },
  { headword: "awal", answer: "akhir", support: "penutup" },
  { headword: "benar", answer: "salah", support: "keliru" },
  { headword: "bersih", answer: "kotor", support: "cemar" },
  { headword: "besar", answer: "kecil", support: "mungil" },
  { headword: "bijak", answer: "ceroboh", support: "gegabah" },
  { headword: "cerdas", answer: "bodoh", support: "dungu" },
  { headword: "cepat", answer: "lambat", support: "pelan" },
  { headword: "dekat", answer: "jauh", support: "tidak dekat" },
  { headword: "dini", answer: "terlambat", support: "telat" },
  { headword: "dinamis", answer: "statis", support: "diam" },
  { headword: "disiplin", answer: "lalai", support: "tidak tertib" },
  { headword: "efektif", answer: "sia-sia", support: "tidak berhasil" },
  { headword: "efisien", answer: "boros", support: "tidak hemat" },
  { headword: "eksplisit", answer: "implisit", support: "tersirat" },
  { headword: "eksternal", answer: "internal", support: "dalam" },
  { headword: "elastis", answer: "kaku", support: "rigid" },
  { headword: "faktual", answer: "fiktif", support: "rekaan" },
  { headword: "formal", answer: "informal", support: "tidak resmi" },
  { headword: "global", answer: "lokal", support: "setempat" },
  { headword: "harmonis", answer: "kacau", support: "tidak serasi" },
  { headword: "homogen", answer: "heterogen", support: "beragam" },
  { headword: "independen", answer: "bergantung", support: "tidak mandiri" },
  { headword: "intensif", answer: "ringan", support: "tidak mendalam" },
  { headword: "jernih", answer: "keruh", support: "buram" },
  { headword: "jujur", answer: "bohong", support: "dusta" },
  { headword: "kuat", answer: "lemah", support: "rapuh" },
  { headword: "legal", answer: "ilegal", support: "melanggar hukum" },
  { headword: "lengkap", answer: "kurang", support: "tidak utuh" },
  { headword: "lincah", answer: "kikuk", support: "tidak gesit" },
  { headword: "logis", answer: "irasional", support: "tidak masuk akal" },
  { headword: "luas", answer: "sempit", support: "terbatas" },
  { headword: "maju", answer: "mundur", support: "surut" },
  { headword: "maksimal", answer: "minimal", support: "paling kecil" },
  { headword: "modern", answer: "tradisional", support: "lama" },
  { headword: "netral", answer: "berpihak", support: "memihak" },
  { headword: "objektif", answer: "subjektif", support: "berdasarkan pribadi" },
  { headword: "optimistis", answer: "pesimistis", support: "putus asa" },
  { headword: "padat", answer: "renggang", support: "longgar" },
  { headword: "panas", answer: "dingin", support: "sejuk" },
  { headword: "patuh", answer: "ingkar", support: "membangkang" },
  { headword: "positif", answer: "negatif", support: "buruk" },
  { headword: "produktif", answer: "mandul", support: "tidak menghasilkan" },
  { headword: "progresif", answer: "regresif", support: "mundur" },
  { headword: "rasional", answer: "emosional", support: "mengutamakan perasaan" },
  { headword: "relevan", answer: "tidak berkaitan", support: "tidak sesuai", partOfSpeech: "frasa adjektival" },
  { headword: "responsif", answer: "lamban", support: "tidak tanggap" },
  { headword: "rutin", answer: "insidental", support: "sesekali" },
  { headword: "sah", answer: "batal", support: "tidak berlaku" },
  { headword: "sederhana", answer: "rumit", support: "kompleks" },
  { headword: "signifikan", answer: "remeh", support: "tidak berarti" },
  { headword: "solid", answer: "rapuh", support: "mudah pecah" },
  { headword: "spesifik", answer: "umum", support: "general" },
  { headword: "stabil", answer: "labil", support: "goyah" },
  { headword: "subur", answer: "tandus", support: "gersang" },
  { headword: "terang", answer: "gelap", support: "suram" },
  { headword: "terbuka", answer: "tertutup", support: "terkunci" },
  { headword: "tinggi", answer: "rendah", support: "pendek" },
  { headword: "toleran", answer: "intoleran", support: "tidak tenggang rasa" },
  { headword: "transparan", answer: "buram", support: "tidak jelas" },
  { headword: "universal", answer: "partikular", support: "khusus" },
  { headword: "valid", answer: "tidak sah", support: "gugur", partOfSpeech: "frasa adjektival" },
  { headword: "variatif", answer: "seragam", support: "sama" },
  { headword: "vital", answer: "sepele", support: "tidak penting" },
  { headword: "waspada", answer: "lengah", support: "lalai" },
  { headword: "wajar", answer: "ganjil", support: "aneh" },
  { headword: "yakin", answer: "ragu", support: "bimbang" },
  { headword: "adil", answer: "zalim", support: "tidak adil" },
  { headword: "akrab", answer: "asing", support: "tidak dekat" },
  { headword: "apatis", answer: "peduli", support: "perhatian" },
  { headword: "arogan", answer: "rendah hati", support: "tidak sombong", partOfSpeech: "frasa adjektival" },
  { headword: "basah", answer: "kering", support: "tidak berair" },
  { headword: "bebas", answer: "terikat", support: "terkungkung" },
  { headword: "berani", answer: "takut", support: "gentar" },
  { headword: "cair", answer: "beku", support: "padat" },
  { headword: "cermat", answer: "teledor", support: "lalai" },
  { headword: "dominan", answer: "subordinat", support: "terbawah" },
  { headword: "elok", answer: "buruk", support: "jelek" },
  { headword: "gencar", answer: "jarang", support: "tidak sering" },
  { headword: "halus", answer: "kasar", support: "tidak lembut" },
  { headword: "hemat", answer: "konsumtif", support: "boros" },
  { headword: "inklusif", answer: "eksklusif", support: "tertutup" },
  { headword: "keras", answer: "lunak", support: "lembut" },
  { headword: "konstan", answer: "berubah", support: "tidak tetap" },
  { headword: "kritis", answer: "pasrah", support: "menerima saja" },
  { headword: "longgar", answer: "ketat", support: "sempit" },
  { headword: "minor", answer: "mayor", support: "utama" },
  { headword: "optimis", answer: "skeptis", support: "ragu" },
  { headword: "penuh", answer: "kosong", support: "hampa" },
  { headword: "rancu", answer: "jelas", support: "tidak kabur" },
  { headword: "rapi", answer: "acak-acakan", support: "berantakan" },
  { headword: "sengaja", answer: "tidak sengaja", support: "kebetulan", partOfSpeech: "frasa adjektival" },
  { headword: "tajam", answer: "tumpul", support: "tidak runcing" },
  { headword: "tebal", answer: "tipis", support: "tidak tebal" },
  { headword: "tenang", answer: "gelisah", support: "resah" },
  { headword: "utuh", answer: "pecah", support: "terbelah" },
];

const optionKeys: OptionKey[] = ["A", "B", "C", "D"];
const packageSize = 10;

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const packageSlugFor = (type: RelationType, index: number) =>
  `${type === "synonym" ? "sinonim" : "antonim"}-${String(Math.floor(index / packageSize) + 1).padStart(2, "0")}`;

const packageTitleFor = (type: RelationType, order: number) =>
  `${type === "synonym" ? "Sinonim" : "Antonim"} ${String(order).padStart(2, "0")}`;

const uniqueTerms = (terms: Array<string | undefined>) =>
  terms.filter((term): term is string => Boolean(term?.trim())).filter((term, index, list) => list.indexOf(term) === index);

const buildGroups = (type: RelationType, seeds: PairSeed[]): RelationGroup[] =>
  seeds.map((seed, index) => {
    const order = index + 1;
    const difficulty = seed.difficulty ?? (order <= 40 ? "Core" : order <= 80 ? "Exam-support" : "Extended");
    const packageSlug = packageSlugFor(type, index);
    const relationLabel = type === "synonym" ? "sinonim" : "antonim";
    const relationAction = type === "synonym" ? "sepadan makna dengan" : "berlawanan makna dengan";
    const relatedTermCandidates = type === "synonym" ? synonymRelatedTerms[seed.headword] ?? [] : [];

    return {
      id: `${type.slice(0, 3)}-${String(order).padStart(3, "0")}-${slugify(seed.headword)}`,
      type,
      headword: seed.headword,
      relatedTerms: uniqueTerms([seed.answer, ...relatedTermCandidates, seed.support]).slice(0, 10),
      answer: seed.answer,
      meaning: `Dalam latihan TPA verbal ini, "${seed.headword}" dipakai dalam makna yang ${relationAction} "${seed.answer}".`,
      partOfSpeech: seed.partOfSpeech ?? "adjektiva",
      difficulty,
      tier: difficulty,
      senseBoundary: `Gunakan makna umum/formal "${seed.headword}" yang paling dekat dengan latihan ${relationLabel}.`,
      commonTrap:
        type === "synonym"
          ? `Jangan memilih kata yang hanya mirip nuansa tetapi tidak sepadan dengan "${seed.headword}".`
          : `Jangan memilih kata yang masih searah makna dengan "${seed.headword}".`,
      packageSlug,
      order,
      sourceEvidence,
    };
  });

const chooseDistractors = (group: RelationGroup, pool: RelationGroup[]) => {
  const sameType = pool.filter(
    (item) => item.id !== group.id && item.type === group.type && item.partOfSpeech === group.partOfSpeech,
  );
  const startIndex = Math.max(
    sameType.findIndex((item) => item.order > group.order),
    0,
  );
  const candidates = [...sameType.slice(startIndex), ...sameType.slice(0, startIndex)];
  const unique = candidates
    .map((item) => item.answer)
    .filter((answer) => answer !== group.answer)
    .filter((answer, index, list) => list.indexOf(answer) === index);

  return unique.slice(0, 3);
};

const buildQuestions = (groups: RelationGroup[]): Question[] =>
  groups.map((group, index) => {
    const correctIndex = index % optionKeys.length;
    const distractors = chooseDistrorsWithFallback(group, groups);
    const optionValues = [...distractors];
    optionValues.splice(correctIndex, 0, group.answer);
    const options = Object.fromEntries(optionKeys.map((key, keyIndex) => [key, optionValues[keyIndex]])) as Record<
      OptionKey,
      string
    >;
    const correctOption = optionKeys[correctIndex];
    const relationLabel = group.type === "synonym" ? "sinonim" : "antonim";
    const prompt = `Pilih ${relationLabel} paling tepat dari kata berikut: "${group.headword}".`;

    return {
      id: `q-${group.id}`,
      packageSlug: group.packageSlug,
      relationGroupId: group.id,
      type: group.type,
      prompt,
      options,
      correctOption,
      explanation:
        group.type === "synonym"
          ? `"${group.answer}" adalah sinonim paling tepat karena sepadan dengan makna "${group.headword}" pada konteks latihan ini. Opsi lain dipakai sebagai pengecoh karena tidak berada pada relasi makna yang sama.`
          : `"${group.answer}" adalah antonim paling tepat karena berlawanan dengan makna "${group.headword}" pada konteks latihan ini. Opsi lain tidak membentuk lawan makna yang paling kuat.`,
      originNote: "Original practice question generated from the curated relation group; not copied from official or internet test banks.",
    };
  });

const chooseDistrorsWithFallback = (group: RelationGroup, groups: RelationGroup[]) => {
  const distractors = chooseDistractors(group, groups);
  if (distractors.length >= 3) return distractors;

  const fallback = groups
    .filter((item) => item.id !== group.id && item.type === group.type)
    .map((item) => item.answer)
    .filter((answer) => answer !== group.answer && !distractors.includes(answer));

  return [...distractors, ...fallback].filter((answer, index, list) => list.indexOf(answer) === index).slice(0, 3);
};

const buildPackages = (type: RelationType, questions: Question[]): LearningPackage[] => {
  const filtered = questions.filter((question) => question.type === type);
  const packageCount = filtered.length / packageSize;

  return Array.from({ length: packageCount }, (_, index) => {
    const order = index + 1;
    const slug = packageSlugFor(type, index * packageSize);
    return {
      slug,
      title: packageTitleFor(type, order),
      type,
      order: type === "synonym" ? order : order + packageCount,
      questionIds: filtered.slice(index * packageSize, index * packageSize + packageSize).map((question) => question.id),
    };
  });
};

export const relationGroups: RelationGroup[] = [
  ...buildGroups("synonym", synonymSeeds),
  ...buildGroups("antonym", antonymSeeds),
];

export const questions: Question[] = buildQuestions(relationGroups);

export const learningPackages: LearningPackage[] = [
  ...buildPackages("synonym", questions),
  ...buildPackages("antonym", questions),
].sort((a, b) => a.order - b.order);

export const questionById = new Map(questions.map((question) => [question.id, question]));
export const groupById = new Map(relationGroups.map((group) => [group.id, group]));

export const contentStats = {
  synonymGroups: relationGroups.filter((item) => item.type === "synonym").length,
  antonymGroups: relationGroups.filter((item) => item.type === "antonym").length,
  totalGroups: relationGroups.length,
  totalQuestions: questions.length,
  totalPackages: learningPackages.length,
};

const findDuplicates = (values: string[]) => {
  const seen = new Set<string>();
  const duplicates = new Set<string>();
  for (const value of values) {
    if (seen.has(value)) duplicates.add(value);
    seen.add(value);
  }
  return [...duplicates];
};

const duplicateGroupIds = findDuplicates(relationGroups.map((item) => item.id));
const duplicateQuestionIds = findDuplicates(questions.map((item) => item.id));
const duplicateAnswersByType = ["synonym", "antonym"].flatMap((type) =>
  findDuplicates(relationGroups.filter((item) => item.type === type).map((item) => item.answer)).map(
    (answer) => `${type}:${answer}`,
  ),
);
const incompletePackages = learningPackages.filter((item) => item.questionIds.length !== packageSize);
const invalidQuestions = questions.filter((item) => {
  const optionValues = Object.values(item.options);
  return (
    optionValues.length !== 4 ||
    new Set(optionValues).size !== 4 ||
    !optionValues.includes(item.options[item.correctOption]) ||
    !item.explanation.trim()
  );
});

if (
  contentStats.synonymGroups !== 100 ||
  contentStats.antonymGroups !== 100 ||
  contentStats.totalQuestions !== 200 ||
  contentStats.totalPackages !== 20 ||
  incompletePackages.length > 0 ||
  invalidQuestions.length > 0 ||
  duplicateGroupIds.length > 0 ||
  duplicateQuestionIds.length > 0 ||
  duplicateAnswersByType.length > 0
) {
  throw new Error(
    `TPA synonym-antonym content integrity failed. Stats=${JSON.stringify(contentStats)}, incomplete=${incompletePackages.length}, invalid=${invalidQuestions.length}, duplicateGroups=${duplicateGroupIds.join(",")}, duplicateQuestions=${duplicateQuestionIds.join(",")}, duplicateAnswers=${duplicateAnswersByType.join(",")}`,
  );
}
