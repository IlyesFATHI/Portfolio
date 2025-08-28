import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Download,
  Github,
  Linkedin,
  MapPin,
  Printer,
  CheckCircle2,
  CircleAlert,
  FileSpreadsheet,
  ListChecks,
  FileText,
  ExternalLink,
  Layers,
  Briefcase,
  Sun,
  Moon,
  ArrowUp,
  Filter,
  Grid3X3,
} from "lucide-react";

/**
 * BUT 3 — Portfolio conforme aux consignes (sept. 2025)
 * -----------------------------------------------------
 * - 2 SAÉ + 1 Projet (LOTO)
 * - Auto-évaluations complètes (deroulement, points forts, vigilance, surprises, problèmes, acquis, à refaire)
 * - Volets Alternance & Stage
 * - Navigation fluide, dark/light, impression, liens Drive/GitHub/LinkedIn
 */

// ====== MÉTADONNÉES ======
const NAME = "Ilyes Fathi";
const EMAIL = "mailto:pro.ilyes.fathi@gmail.com";
const LOCATION = "Île‑de‑France, FR";
const LINKEDIN = "https://www.linkedin.com/in/fathi-ilyes-523797255/";
const GITHUB = "https://github.com/Ilyes-fathi";
const DRIVE_PORTFOLIO =
  "https://drive.google.com/drive/folders/1d2OC4bOYP4pb_6eZNWIHIxnBWEn5txm_?usp=drive_link";
const RESUME_URL = DRIVE_PORTFOLIO; // CV hébergé dans le Drive (évite 'sandbox:')

// ====== Référentiel des 6 compétences BUT Info ======
const COMPETENCES = [
  {
    code: "C1",
    titre: "Réaliser un développement d’application",
    resume:
      "Concevoir, coder, tester et documenter des applications répondant à un besoin utilisateur.",
  },
  {
    code: "C2",
    titre: "Optimiser des applications informatiques",
    resume: "Améliorer performances, qualité, sécurité et maintenabilité des applications.",
  },
  {
    code: "C3",
    titre: "Administrer des systèmes et des réseaux complexes",
    resume: "Déployer, configurer, superviser des SI (OS, réseaux, ToIP, MCO).",
  },
  {
    code: "C4",
    titre: "Gérer des données de l’information",
    resume: "Modéliser, collecter, transformer et valoriser des données (ETL/BI/ML).",
  },
  { code: "C5", titre: "Conduire un projet", resume: "Piloter phases, risques, ressources, communication et qualité." },
  {
    code: "C6",
    titre: "Collaborer au sein d’une équipe informatique",
    resume: "Travailler en équipe, pratiques collaboratives, posture pro et éthique.",
  },
];

// ====== Faits marquants par compétence ======
const COMP_HIGHLIGHTS = {
  C1: [
    "Flask + API REST (Chatbot) : endpoints, auth, historique",
    "MVC + SQLAlchemy (LOTO) : modèles, routes, templates",
    "TensorFlow/Keras (UTKFace) : pipeline d'entraînement",
  ],
  C2: [
    "Pondération des pertes + EarlyStopping (UTKFace)",
    "Recherche vectorielle + chunks/embeddings (Chatbot)",
    "Tests unitaires & refactor (LOTO)",
  ],
  C3: [
    "Docker : volumes (bind mounts, volumes nommés) & périphériques hôte (loop device, losetup, mount, df)",
    "Réseaux Docker : bridge/NAT, iptables MASQUERADE, network ls/inspect, ping",
    "LAMP sur Debian : apache2 enable/start, MySQL/PHP & PDO; sudo, chown, tar",
  ],
  C4: [
    "Indexation documentaire + embeddings (Chatbot)",
    "ETL images + split train/val/test (UTKFace)",
    "Modélisation MCD & ORM (LOTO)",
  ],
  C5: [
    "Cahier des charges & cas d'acceptation (LOTO)",
    "Recette/démo : Render & HF Spaces",
    "Travail en équipe de 4 : planification & suivi",
  ],
  C6: [
    "Docs & restitutions (rapports, doc technique)",
    "Collaboration équipe de 4 (revues, répartition)",
    "Communication opérationnelle (alternance)",
  ],
};

// (Types supprimés pour compatibilité .jsx)

// ====== Contenu (2 SAÉ + 1 Projet) ======
const SAES = [
  {
    id: "SAE-CHATBOT-AUTO",
    kind: "SAE",
    intitule: "Chatbot intelligent pour la maintenance automobile (RAG + LLM)",
    objectif:
      "Fournir un assistant conversationnel fiable sur l’automobile en s’appuyant sur une base documentaire PDF et un modèle LLM via RAG.",
    equipe: "équipe de 4",
    duree: "",
    taches: [
      "Conception backend Flask et API REST",
      "Indexation des PDF : découpage en chunks, embeddings (MiniLM)",
      "Recherche sémantique/vectorielle dans MongoDB",
      "Intégration LLM (Mistral 7B) avec RAG",
      "Développement frontend Angular (authentification, historique, sessions)",
    ],
    outils: [
      "Python",
      "Flask",
      "MongoDB (vector search)",
      "HuggingFace (Mistral 7B)",
      "MiniLM",
      "Angular",
    ],
    resultats:
      "Application full‑stack opérationnelle : chat spécialisé automobile, réponses contextualisées sourcées, authentification et historique.",
    valorisation: "Démonstration de compétences IA + Web (RAG, LLM, base vectorielle).",
    preuves: [
      {
        label: "Dossier Drive — Chatbot Auto",
        href: "https://drive.google.com/drive/folders/10_EetgEm7EFVUrjN_H-wkcJK4gRBdUpR?usp=sharing",
      },
      {
        label: "Rapport de SAE (PDF)",
        href: "https://drive.google.com/drive/folders/10_EetgEm7EFVUrjN_H-wkcJK4gRBdUpR?usp=sharing",
      },
    ],
    competences: ["C1", "C2", "C4", "C5", "C6"],
  },
  {
    id: "SAE-UTKFACE-AGE-GENRE",
    kind: "SAE",
    intitule: "Reconnaissance du genre et de l’âge (CNN + Transfert d’apprentissage)",
    objectif:
      "Construire et comparer plusieurs CNN (from scratch, multitâche, transfert) pour prédire le genre et estimer l’âge sur UTKFace, avec interface et déploiement.",
    equipe: "équipe de 4",
    duree: "",
    taches: [
      "Prétraitement UTKFace, split train/val/test (~80/10/10)",
      "Modèles CNN : genre (binaire) et âge (régression)",
      "Apprentissage multitâche (double sortie)",
      "Transfert d’apprentissage MobileNetV2",
      "Interface utilisateur (Streamlit) et déploiement Hugging Face",
    ],
    outils: ["Python", "TensorFlow", "Keras", "Streamlit", "Hugging Face Spaces"],
    resultats:
      "Genre ~92–94% selon modèle; âge MAE ~5–7 ans. Meilleur compromis avec MobileNetV2 (MAE ~5, ~92% genre).",
    valorisation: "Démonstrateur vision/IA prêt à l’emploi.",
    preuves: [
      {
        label: "Dossier Drive — Classification d’âge",
        href: "https://drive.google.com/drive/folders/1HNfh9uY_HU2MIV6reFiSDXBMXkJfG0-X?usp=sharing",
      },
      {
        label: "Rapport de SAE (PDF)",
        href: "https://drive.google.com/drive/folders/1HNfh9uY_HU2MIV6reFiSDXBMXkJfG0-X?usp=sharing",
      },
    ],
    competences: ["C1", "C2", "C4", "C5", "C6"],
  },
  {
    id: "SAE-LOTO-FLASK",
    kind: "PROJET",
    intitule: "Projet BUT3 — Jeu du LOTO (Flask, MVC, MySQL, tests)",
    objectif:
      "Développer une application web complète simulant le LOTO : inscription/génération de participants, tirage, classement par correspondances et proximité, redistribution de la cagnotte.",
    equipe: "projet individuel",
    duree: "",
    taches: [
      "Rédaction du cahier des charges et cas d’acceptation",
      "Architecture MVC (Flask/Jinja2/SQLAlchemy) et organisation modulaire",
      "Modélisation des données (MCD) et implémentation ORM",
      "Développement des vues : accueil, inscription, tirage, résultats, réglages",
      "Validation des entrées et messages d’erreur (limites, doublons, bornes)",
      "Tests unitaires (unittest) : modèles, routes, utilitaires (proximité)",
      "Déploiement Render et recette fonctionnelle",
    ],
    outils: [
      "Python 3.10",
      "Flask",
      "SQLAlchemy",
      "MySQL/SQLite",
      "Jinja2",
      "Unittest",
      "Render",
    ],
    resultats:
      "Application déployée, code homogène (PEP 8, docstrings), tests unitaires en place, règles de classement/redistribution conformes.",
    valorisation: "Démonstrateur web robuste (qualité de code, tests, MVC).",
    preuves: [
      { label: "GitHub (code)", href: "https://github.com/Ilyes-fathi/lotto-game-flask1" },
      { label: "Démo en ligne", href: "https://lotto-game-flask1.onrender.com" },
      {
        label: "Dossier Drive — Jeu du LOTO",
        href: "https://drive.google.com/drive/folders/1S9qS47mPLBbfN-MwAGzaJvdpBNT2nkWi?usp=sharing",
      },
    ],
    competences: ["C1", "C2", "C4", "C5", "C6"],
  },
];

const AUTO_EVALUATIONS = [
  {
    saeId: "SAE-CHATBOT-AUTO",
    deroulement:
      "Itérations backend/IA/Frontend en parallèle, mise en place RAG, puis enrichissement UX (authentification, historique, suggestions).",
    pointsForts: [
      "Intégration RAG propre (LLM + base documentaire)",
      "Architecture full‑stack claire (Flask/Angular)",
      "Recherche vectorielle efficace (MongoDB)",
    ],
    vigilance: ["Scalabilité/coûts d’inférence LLM", "Qualité/actualisation du corpus PDF", "Sécurité des accès/données"],
    surprises: ["Amélioration nette des réponses avec contexte RAG"],
    problemes: ["Équilibrage performance entre recherche et génération"],
    acquisPourLaSuite: ["Automatiser l’ingestion documentaire", "Mesurer/collecter feedback utilisateur"],
    aRefaire: ["Plus tôt : définition des KPIs (qualité réponse)", "Différemment : séparation micro‑services"],
  },
  {
    saeId: "SAE-UTKFACE-AGE-GENRE",
    deroulement:
      "Comparaison incrémentale : from‑scratch → multitâche → transfert; évaluation continue et déploiement Streamlit/HF.",
    pointsForts: [
      "Transfert d’apprentissage performant (MobileNetV2)",
      "Pipeline d’évaluation clair (accuracy/MAE)",
      "Interface démo déployée",
    ],
    vigilance: ["Biais/éthique (visages)", "Pas d’augmentation de données", "Déséquilibre des tranches d’âge"],
    surprises: ["Multitâche a amélioré la MAE âge"],
    problemes: ["Surapprentissage initial", "Déséquilibre des pertes (genre vs âge)"],
    acquisPourLaSuite: ["Régularisation (Dropout/BN, EarlyStopping)", "Réglage LR / pondération des pertes"],
    aRefaire: ["Plus tôt : data augmentation", "Différemment : régression ordinale"],
  },
  {
    saeId: "SAE-LOTO-FLASK",
    deroulement:
      "Conception → cas d’acceptation → architecture MVC → implémentation modulaire → tests unitaires → déploiement Render.",
    pointsForts: [
      "Structure MVC claire et modulaire",
      "Qualité de code (PEP 8, docstrings)",
      "Tests unitaires sur modèles/routes/utilitaires",
      "Règles métier robustes (classement, égalités, redistribution)",
    ],
    vigilance: ["Étendre la couverture de tests", "Validation des formulaires exhaustive", "Performance si très grand nombre de joueurs"],
    surprises: ["La mesure de proximité numérique départage efficacement des égalités"],
    problemes: ["Cas limites (doublons de pseudos) à fiabiliser"],
    acquisPourLaSuite: ["Renforcer CI/CD & couverture", "Standardiser messages d’erreur", "Logs/monitoring en prod"],
    aRefaire: [
      "Plus tôt : gabarits de tests",
      "Différemment : services métiers séparés",
      "Plus vite : génération automatisée de données de test",
    ],
  },
];

// ====== UI State ======
const filters = ["Tous", "SAÉ", "Projet"];

export default function PortfolioBUT3() {
  const [dark, setDark] = useState(() => {
    if (typeof window === "undefined") return true;
    const stored = localStorage.getItem("theme");
    if (stored === "dark") return true;
    if (stored === "light") return false;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  const [activeFilter, setActiveFilter] = useState("Tous");
  const [showTop, setShowTop] = useState(false);

  // sync 'dark' with <html> + persist
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {}
  }, [dark]);

  // keep in sync across tabs
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === "theme" && e.newValue) setDark(e.newValue === "dark");
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const saeById = useMemo(() => Object.fromEntries(SAES.map((s) => [s.id, s])), []);
  const autoBySae = useMemo(
    () => Object.fromEntries(AUTO_EVALUATIONS.map((a) => [a.saeId, a])),
    []
  );

  const visibleItems = useMemo(() => {
    if (activeFilter === "Tous") return SAES;
    if (activeFilter === "SAÉ") return SAES.filter((s) => s.kind === "SAE");
    return SAES.filter((s) => s.kind === "PROJET");
  }, [activeFilter]);

  // --- Sanity tests & UX helpers ---
  useEffect(() => {
    const allowed = new Set(COMPETENCES.map((c) => c.code));
    console.assert(
      Array.isArray(SAES) && SAES.length === 3,
      "[TEST] SAES doit contenir exactement 3 entrées (2 SAÉ + LOTO)"
    );
    const ids = new Set();
    for (const s of SAES) {
      console.assert(!!s.id && !ids.has(s.id), "[TEST] ID SAÉ dupliqué ou vide: " + s.id);
      ids.add(s.id);
      if (s.kind === "SAE") {
        console.assert(
          s.equipe === "équipe de 4",
          "[TEST] SAÉ → équipe doit être 'équipe de 4' → " + s.equipe
        );
      } else if (s.kind === "PROJET") {
        console.assert(
          s.equipe === "projet individuel",
          "[TEST] Projet → équipe doit être 'projet individuel' → " + s.equipe
        );
      }
      console.assert(
        s.competences.every((x) => allowed.has(x)),
        "[TEST] Compétence inconnue dans " + s.id
      );
      console.assert(!JSON.stringify(s).includes("$1"), "[TEST] Placeholder $1 trouvé dans SAEs");
      console.assert(
        s.kind === "SAE" || s.kind === "PROJET",
        "[TEST] kind doit être 'SAE' ou 'PROJET' → " + s.kind
      );
    }
    const nbSAE = SAES.filter((s) => s.kind === "SAE").length;
    const nbPROJ = SAES.filter((s) => s.kind === "PROJET").length;
    console.assert(nbSAE === 2 && nbPROJ === 1, "[TEST] Répartition SAE/PROJET attendue 2/1 → ", nbSAE, nbPROJ);

    const keys = Object.keys(COMP_HIGHLIGHTS);
    console.assert(keys.length === 6, "[TEST] 6 compétences dans COMP_HIGHLIGHTS");
    for (const k of keys) {
      console.assert(
        Array.isArray(COMP_HIGHLIGHTS[k]) && COMP_HIGHLIGHTS[k].length > 0,
        "[TEST] Faits marquants manquants pour " + k
      );
      console.assert(COMP_HIGHLIGHTS[k].length <= 3, "[TEST] Max 3 faits marquants par compétence");
    }
    const sig = (arr) => arr.join("|");
    const setSig = new Set(keys.map((k) => sig(COMP_HIGHLIGHTS[k])));
    console.assert(setSig.size >= 5, "[TEST] Les faits marquants semblent trop identiques → revoir le contenu");

    console.assert(
      AUTO_EVALUATIONS.every((a) => SAES.some((s) => s.id === a.saeId)),
      "[TEST] Auto‑évaluation sans SAÉ associée"
    );

    const sectionIds = ["intro", "competences", "sae", "alternance", "stage", "conclusion"];
    console.assert(sectionIds.every((id) => !!document.getElementById(id)), "[TEST] Sections manquantes pour ancrage");
    console.assert(LINKEDIN.startsWith("http"), "[TEST] LI invalide");
    console.assert(GITHUB.startsWith("http"), "[TEST] GH invalide");

    // tests additionnels
    console.assert(!!document.querySelector('style'), '[TEST] Balise <style> absente');

    const onScroll = () => setShowTop(window.scrollY > 320);
    window.addEventListener("scroll", onScroll);
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "p") {
        e.preventDefault();
        window.print();
      }
      if (e.key.toLowerCase() === "t") setDark((d) => !d);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div>
      <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-50 selection:bg-indigo-200/50 dark:selection:bg-indigo-400/30 relative overflow-hidden">
        {/* Decorative background */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full bg-gradient-to-br from-indigo-500/20 to-fuchsia-500/20 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/3 -left-40 h-[420px] w-[420px] rounded-full bg-gradient-to-br from-emerald-400/10 to-cyan-400/10 blur-3xl"
        />

        {/* Header */}
        <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/70 dark:supports-[backdrop-filter]:bg-slate-950/60 border-b border-slate-200/60 dark:border-slate-800/60">
          <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-md">
                IF
              </span>
              <div className="leading-tight">
                <p className="font-semibold">{NAME}</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Portfolio — BUT 3</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm opacity-90">
              <NavLink to="intro">Intro</NavLink>
              <NavLink to="competences">Compétences</NavLink>
              <NavLink to="sae">SAÉ & Projet</NavLink>
              <NavLink to="alternance">Alternance</NavLink>
              <NavLink to="stage">Stage</NavLink>
              <NavLink to="conclusion">Conclusion</NavLink>
            </nav>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setDark((v) => !v)}
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-xs inline-flex items-center gap-2"
                title="Basculer thème (t)"
              >
                {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />} {dark ? "Light" : "Dark"}
              </button>
              <button
                onClick={() => window.print()}
                className="hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-indigo-600 text-white text-xs hover:bg-indigo-700 shadow"
                title="Imprimer / PDF (Ctrl/Cmd+P)"
              >
                <Printer className="h-4 w-4" /> PDF
              </button>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 text-white text-xs hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white shadow"
              >
                <Download className="h-4 w-4" /> CV (Drive)
              </a>
            </div>
          </div>
        </header>

        {/* Hero */}
        <section id="intro" className="mx-auto max-w-6xl px-4 pt-10 pb-6">
          <div className="grid md:grid-cols-12 gap-8 md:gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="md:col-span-7"
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">{NAME}</h1>
              <p className="mt-2 text-lg text-slate-600 dark:text-slate-300">Data • IA • Analytics</p>
              <p className="mt-4 max-w-2xl text-slate-600 dark:text-slate-300">
                Étudiant BUT3 orienté Data / Data Science / IA. Expérience en Python, SQL, Pandas, Power BI et déploiement (Flask, Render, HF Spaces). Admis à l’ESIEA, je recherche une alternance Data/IA (2025–2028).
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={EMAIL}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-900"
                >
                  <Mail className="h-4 w-4" /> Me contacter
                </a>
                <a
                  href={GITHUB}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-900"
                >
                  <Github className="h-4 w-4" /> GitHub
                </a>
                <a
                  href={LINKEDIN}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-900"
                >
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </a>
              </div>
              <div className="mt-3 flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
                <MapPin className="h-4 w-4" /> {LOCATION}
              </div>
            </motion.div>
            {/* Colonne droite (Fil rouge) retirée */}
          </div>
        </section>

        {/* Compétences */}
        <section id="competences" className="mx-auto max-w-6xl px-4 py-10">
          <h2 className="text-2xl font-bold">Synthèse des 6 compétences</h2>
          <div className="mt-4 grid md:grid-cols-2 gap-4">
            {COMPETENCES.map((c) => (
              <div
                key={c.code}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 p-5 bg-white/60 dark:bg-slate-950/40 backdrop-blur"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <h3 className="font-semibold">
                    {c.code} — {c.titre}
                  </h3>
                  <span className="text-xs inline-flex items-center gap-1 bg-slate-100 dark:bg-slate-900 px-2 py-1 rounded-full">
                    <Layers className="h-4 w-4" /> SAÉ liées : {SAES.filter((s) => s.competences.includes(c.code)).length}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{c.resume}</p>
                <div className="mt-3 text-sm">
                  <p className="font-medium">Faits marquants</p>
                  <ul className="mt-1 list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-300">
                    {(COMP_HIGHLIGHTS[c.code] && COMP_HIGHLIGHTS[c.code].length > 0
                      ? COMP_HIGHLIGHTS[c.code]
                      : SAES.filter((s) => s.competences.includes(c.code))
                          .slice(0, 3)
                          .map((s) => `${s.intitule} — ${s.outils.slice(0, 3).join(', ')}`)
                    ).map((txt, i) => (
                      <li key={i}>{txt}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SAÉ & Projet */}
        <section id="sae" className="mx-auto max-w-6xl px-4 py-10">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <h2 className="text-2xl font-bold">SAÉ & Projet</h2>
            <div className="flex items-center gap-2 text-sm">
              <Filter className="h-4 w-4" />
              <div className="flex rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                {filters.map((f) => (
                  <button
                    key={f}
                    onClick={() => setActiveFilter(f)}
                    className={`${activeFilter === f ? 'bg-indigo-600 text-white' : 'bg-transparent'} px-3 py-1.5 text-xs hover:bg-slate-100 dark:hover:bg-slate-900`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleItems.map((s, idx) => (
              <motion.a
                key={s.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.03 }}
                className="group rounded-2xl border border-slate-200 dark:border-slate-800 p-5 hover:shadow-xl hover:-translate-y-0.5 transition bg-white/60 dark:bg-slate-950/40 backdrop-blur block"
                href={s.preuves?.[0]?.href || '#'}
                target="_blank"
                rel="noreferrer"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600/10 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
                      {s.kind === 'PROJET' ? <Grid3X3 className="h-5 w-5" /> : <Briefcase className="h-5 w-5" />}
                    </span>
                    <h3 className="font-semibold leading-snug max-w-[18rem] line-clamp-2">{s.intitule}</h3>
                  </div>
                  <span className="text-xs inline-flex items-center gap-2 bg-slate-100 dark:bg-slate-900 px-2 py-1 rounded-full">
                    {s.kind === 'PROJET' ? 'Projet' : 'SAÉ'}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  <span className="font-medium">Objectif : </span>
                  {s.objectif}
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
                  <Field label="Équipe" value={s.equipe} />
                </div>
                <div className="mt-3 grid grid-cols-2 gap-4 text-sm">
                  <ItemList label="Tâches" items={s.taches.slice(0, 4)} icon={ListChecks} />
                  <ItemList label="Outils" items={s.outils.slice(0, 4)} icon={FileSpreadsheet} />
                </div>
                <p className="mt-3 text-sm">
                  <span className="font-medium">Résultats : </span>
                  {s.resultats}
                </p>
                <div className="mt-4 flex flex-wrap gap-3 text-sm">
                  {s.preuves.map((p, i) => (
                    <a
                      key={i}
                      className="inline-flex items-center gap-1 underline hover:no-underline"
                      href={p.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <ExternalLink className="h-4 w-4" />
                      {p.label}
                    </a>
                  ))}
                </div>
                {autoBySae[s.id] && (
                  <div className="mt-4 rounded-xl border border-slate-200 dark:border-slate-800 p-3">
                    <p className="text-sm text-slate-600 dark:text-slate-300">{autoBySae[s.id].deroulement}</p>
                    <div className="mt-2 grid md:grid-cols-3 gap-2 text-xs">
                      <TagList label="Points forts" items={autoBySae[s.id].pointsForts} ok />
                      <TagList label="Vigilance" items={autoBySae[s.id].vigilance} />
                      <TagList label="Acquis" items={autoBySae[s.id].acquisPourLaSuite} />
                      <TagList label="Surprises" items={autoBySae[s.id].surprises} />
                      <TagList label="Problèmes" items={autoBySae[s.id].problemes} />
                      <TagList label="À refaire" items={autoBySae[s.id].aRefaire} />
                    </div>
                  </div>
                )}
              </motion.a>
            ))}
          </div>
        </section>

        {/* Alternance BUT3 */}
        <section id="alternance" className="mx-auto max-w-6xl px-4 py-10">
          <h2 className="text-2xl font-bold">Alternance BUT3 — SNCF Réseau (2024–2025)</h2>
          <div className="mt-4 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 bg-white/60 dark:bg-slate-950/40 backdrop-blur">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <p className="font-semibold">UTM Moret — Melun</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">Année d'alternance BUT3</p>
              </div>
              <div className="text-xs flex gap-2">
                {["C1", "C2", "C4", "C5", "C6"].map((c) => (
                  <span key={c} className="inline-flex items-center gap-1 bg-slate-100 dark:bg-slate-900 px-2 py-1 rounded-full">
                    {c}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-3 grid md:grid-cols-2 gap-4 text-sm">
              <ItemList
                label="Missions principales"
                items={[
                  "Automatisations Excel/VBA (fiabilisation des flux récurrents)",
                  "Dashboards Power BI (suivi opérationnel, automatisations d’actualisation)",
                  "Intégrations SharePoint & nettoyage de données",
                ]}
                icon={Briefcase}
              />
              <ItemList
                label="Outils"
                items={["Excel", "VBA", "Power Query", "Power BI", "SharePoint", "PowerPoint (liens dynamiques)"]}
                icon={FileSpreadsheet}
              />
            </div>
            <div className="mt-3 grid md:grid-cols-2 gap-4 text-xs">
              <TagList
                label="Points forts"
                items={["Automatisations robustes (VBA/Power Query)", "Restitutions lisibles (Power BI)"]}
                ok
              />
              <TagList label="Vigilance" items={["Performance des rafraîchissements", "Communication"]} />
              <TagList label="Surprises" items={["Coopération des collègues pour collecter les différentes données"]} />
              <TagList label="Problèmes" items={["Sources hétérogènes (SharePoint, fichiers)", "Données manquantes/incohérentes"]} />
              <TagList
                label="Acquis"
                items={[
                  "Automatisations de fichiers Excel (VBA/macros)",
                  "Dashboards Power BI",
                  "Préparation / nettoyage de données (Power Query)",
                ]}
              />
              <TagList label="À refaire" items={["Faire tous les tests possibles avant le déploiement"]} />
            </div>
            <div className="mt-4 flex flex-wrap gap-3 text-sm">
              <a
                className="inline-flex items-center gap-1 underline hover:no-underline"
                href={DRIVE_PORTFOLIO}
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink className="h-4 w-4" /> Dossier Drive — Alternance
              </a>
            </div>
          </div>
        </section>

        {/* Stage */}
        <section id="stage" className="mx-auto max-w-6xl px-4 py-10">
          <h2 className="text-2xl font-bold">Stage BUT2 — LIPN (Février–Mars 2024)</h2>
          <div className="mt-4 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 bg-white/60 dark:bg-slate-950/40 backdrop-blur">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <p className="font-semibold">Laboratoire d’Informatique de Paris‑Nord (LIPN) — USPN/CNRS</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">Villetaneuse — 8 semaines (février → mars 2024)</p>
              </div>
              <div className="text-xs flex gap-2">
                {["C1", "C4", "C6"].map((c) => (
                  <span key={c} className="inline-flex items-center gap-1 bg-slate-100 dark:bg-slate-900 px-2 py-1 rounded-full">
                    {c}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-3 grid md:grid-cols-2 gap-4 text-sm">
              <ItemList
                label="Missions principales"
                items={[
                  "Interface Web pour la navigation/visualisation du RGPD (maquettes Figma → implémentation)",
                  "Parsing d’un XML annoté : XPath + XMLDOM côté serveur (Node.js/Express)",
                  "Extraction d’articles & sections, table des matières dynamique, mise en évidence des passages",
                  "Déploiement sur VM (Tal), gestion CORS et encodage (accents)",
                ]}
                icon={Briefcase}
              />
              <ItemList
                label="Outils"
                items={["HTML/CSS/JS", "Node.js", "Express", "XPath", "XMLDOM", "Git", "Figma"]}
                icon={FileSpreadsheet}
              />
            </div>
            <div className="mt-3 grid md:grid-cols-2 gap-4 text-xs">
              <TagList
                label="Points forts"
                items={["Autonomie & itérations rapides", "Intégration des retours (juristes)", "Interface claire"]}
                ok
              />
              <TagList label="Vigilance" items={["Performance d’extraction", "Encodage & CORS"]} />
              <TagList label="Surprises" items={["Retours positifs sur la navigation & les filtres"]} />
              <TagList label="Problèmes" items={["Structure XML complexe", "Pistes techniques écartées (jQuery → XPath/XMLDOM)"]} />
              <TagList label="Acquis" items={["HTML/CSS/JS", "Node.js/Express", "Manipulation XML", "Figma"]} />
              <TagList label="À refaire" items={["Tests utilisateurs plus tôt", "Règles d’encodage & CORS formalisées"]} />
            </div>
            <div className="mt-4 flex flex-wrap gap-3 text-sm">
              <a
                className="inline-flex items-center gap-1 underline hover:no-underline"
                href={DRIVE_PORTFOLIO}
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink className="h-4 w-4" /> Dossier Drive — Stage
              </a>
            </div>
          </div>
        </section>

        {/* Conclusion */}
        <section id="conclusion" className="mx-auto max-w-6xl px-4 py-10">
          <h2 className="text-2xl font-bold">Conclusion — Points clés & suite</h2>
          <div className="mt-3 grid md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-5 bg-white/60 dark:bg-slate-950/40 backdrop-blur">
              <h3 className="font-semibold flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5" /> Points forts
              </h3>
              <ul className="mt-2 list-disc pl-5 text-sm space-y-1">
                <li>Data/BI : modélisation propre, DAX, automatisations.</li>
                <li>Systèmes & réseaux : Docker (volumes, réseaux bridge/NAT, iptables), LAMP Debian.</li>
                <li>Posture : collaboration, documentation, sens client.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-5 bg-white/60 dark:bg-slate-950/40 backdrop-blur">
              <h3 className="font-semibold flex items-center gap-2">
                <CircleAlert className="h-5 w-5" /> Points de vigilance
              </h3>
              <ul className="mt-2 list-disc pl-5 text-sm space-y-1">
                <li>Fiabilité des rafraîchissements Power BI (gateways, horaires, retries).</li>
                <li>Standardisation des transformations (Power Query/SQL).</li>
                <li>Documentation utilisateur des dashboards et support de prise en main.</li>
              </ul>
            </div>
          </div>
          <div className="mt-4 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 text-sm bg-white/60 dark:bg-slate-950/40 backdrop-blur">
            <p className="font-medium">Acquis pour la suite</p>
            <ul className="mt-1 list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-300">
              <li>Automatisations Excel/VBA & Power Query</li>
              <li>Dashboards Power BI (suivi opérationnel)</li>
              <li>Python pour la data (Pandas, NumPy)</li>
              <li>Bases ML utiles (CNN, RAG) + évaluation simple (accuracy/MAE)</li>
              <li>Tests unitaires & bonnes pratiques</li>
              <li>Déploiement simple (Flask/Render, Streamlit/HF)</li>
            </ul>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-8 border-t border-slate-200 dark:border-slate-800">
          <div className="mx-auto max-w-6xl px-4 py-8 flex flex-wrap items-center gap-4">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 text-white px-4 py-2 hover:bg-indigo-700 shadow text-sm"
            >
              <Download className="h-4 w-4" /> CV (Drive)
            </a>
            <a
              href={GITHUB}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 underline text-sm"
            >
              <Github className="h-4 w-4" /> GitHub
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 underline text-sm"
            >
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
            <span className="text-xs text-slate-500 dark:text-slate-400 ml-auto">
              © {new Date().getFullYear()} {NAME}. Tous droits réservés.
            </span>
          </div>
        </footer>

        {/* Floating actions */}
        <div className="fixed bottom-4 right-4 flex flex-col gap-2 print:hidden">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full bg-indigo-600 text-white px-4 py-2 shadow hover:bg-indigo-700 text-xs"
          >
            <Printer className="h-4 w-4" /> PDF
          </button>
          {showTop && (
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center justify-center rounded-full bg-slate-900 text-white h-10 w-10 shadow hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900"
            >
              <ArrowUp className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>

      {/* Styles d’impression + ancrage */}
      <style jsx global>{`
        html { scroll-behavior: smooth; }
        [id] { scroll-margin-top: 88px; }
        @media print {
          header, footer, .print\\:hidden, .fixed { display: none !important; }
          a { text-decoration: none !important; }
          body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        }
      `}</style>
    </div>
  );
}

// ====== Composants utilitaires ======
function NavLink({ to, children }) {
  return (
    <a
      href={`#${to}`}
      onClick={(e) => {
        e.preventDefault();
        document.getElementById(to)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }}
      className="hover:opacity-100 cursor-pointer"
    >
      {children}
    </a>
  );
}

function Field({ label, value }) {
  return (
    <div>
      <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  );
}

function ItemList({ label, items, icon: Icon }) {
  return (
    <div>
      <p className="font-medium inline-flex items-center gap-2">
        <Icon className="h-4 w-4" />
        {label}
      </p>
      <ul className="mt-1 list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-300">
        {items.map((it, i) => (
          <li key={i}>{it}</li>
        ))}
      </ul>
    </div>
  );
}

function TagList({ label, items, ok }) {
  return (
    <div>
      <p className="font-medium inline-flex items-center gap-2">
        {ok ? <CheckCircle2 className="h-4 w-4" /> : <CircleAlert className="h-4 w-4" />}
        {label}
      </p>
      <div className="mt-1 flex flex-wrap gap-2">
        {items.map((it, i) => (
          <span
            key={i}
            className="inline-flex items-center justify-center text-[11px] leading-tight px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-800 text-center whitespace-normal break-words hyphens-auto min-h-[32px] max-w-[220px]"
          >
            {it}
          </span>
        ))}
      </div>
    </div>
  );
}
