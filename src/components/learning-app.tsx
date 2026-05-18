"use client";

import {
  ArrowUp,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CircleDashed,
  ClipboardCheck,
  Eye,
  Layers3,
  Lock,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import { type ComponentType, type ReactNode, useEffect, useMemo, useState } from "react";
import {
  contentStats,
  groupById,
  learningPackages,
  questionById,
  relationGroups,
  type LearningPackage,
  type OptionKey,
  type Question,
  type RelationGroup,
  type RelationType,
} from "@/lib/content";

type View = "dashboard" | "search" | "materi" | "flipcard" | "tes" | "admin";
type AttemptState = {
  answers: Record<string, OptionKey>;
  submittedAt?: string;
  score?: number;
};
type ProgressState = {
  viewedGroups: string[];
  drafts: Record<string, AttemptState>;
  submitted: Record<string, AttemptState>;
};

const storageKey = "tpa-sinonim-antonim-progress-v1";
const packagePageSize = 10;

const emptyProgress: ProgressState = {
  viewedGroups: [],
  drafts: {},
  submitted: {},
};

const views: Array<{ id: View; label: string; icon: ComponentType<{ size?: number }> }> = [
  { id: "dashboard", label: "Dashboard", icon: BarChart3 },
  { id: "search", label: "Pencarian", icon: Search },
  { id: "materi", label: "Materi", icon: BookOpen },
  { id: "flipcard", label: "Flipcard", icon: Layers3 },
  { id: "tes", label: "Tes", icon: ClipboardCheck },
  { id: "admin", label: "SuperAdmin", icon: ShieldCheck },
];

const relationLabel: Record<RelationType, string> = {
  synonym: "Sinonim",
  antonym: "Antonim",
};

const relationInstruction: Record<RelationType, string> = {
  synonym: "Pilih kata yang paling sepadan makna.",
  antonym: "Pilih kata yang paling berlawanan makna.",
};

const relationTypes: RelationType[] = ["synonym", "antonym"];

const percent = (value: number, total: number) => Math.round((value / Math.max(total, 1)) * 100);

function RelatedTermList({ terms, type }: { terms: string[]; type: RelationType }) {
  return (
    <ul className={`term-list ${type}`} aria-label="Daftar relasi kata">
      {terms.slice(0, 10).map((term) => (
        <li key={term}>{term}</li>
      ))}
    </ul>
  );
}

const readProgress = (): ProgressState => {
  if (typeof window === "undefined") return emptyProgress;

  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return emptyProgress;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;

    return {
      viewedGroups: Array.isArray(parsed.viewedGroups) ? parsed.viewedGroups : [],
      drafts: parsed.drafts ?? {},
      submitted: parsed.submitted ?? {},
    };
  } catch {
    return emptyProgress;
  }
};

const writeProgress = (progress: ProgressState) => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch {
    // Static MVP fallback: keep in-memory state even when browser storage is unavailable.
  }
};

const scrollToTop = () => {
  if (typeof window === "undefined") return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
};

const getPackageQuestions = (item: LearningPackage): Question[] =>
  item.questionIds.map((id) => questionById.get(id)).filter((question): question is Question => Boolean(question));

const getPackageGroups = (item: LearningPackage): RelationGroup[] =>
  getPackageQuestions(item)
    .map((question) => groupById.get(question.relationGroupId))
    .filter((group): group is RelationGroup => Boolean(group));

const getPackageStatus = (item: LearningPackage, progress: ProgressState) => {
  if (progress.submitted[item.slug]) return "submitted";
  if (progress.drafts[item.slug]) return "draft";
  return "new";
};

function StatBlock({
  label,
  value,
  total,
  tone,
  icon,
}: {
  label: string;
  value: number;
  total: number;
  tone: "teal" | "amber" | "ink";
  icon: ReactNode;
}) {
  return (
    <section className="stat-block" aria-label={label}>
      <div className="stat-topline">
        <span className={`stat-icon stat-icon-${tone}`}>{icon}</span>
        <span className="mono-label">{percent(value, total)}%</span>
      </div>
      <p className="eyebrow">{label}</p>
      <p className="stat-value">
        {value}
        <span>/{total}</span>
      </p>
      <div className="meter" aria-hidden="true">
        <div className={`meter-fill meter-${tone}`} style={{ width: `${percent(value, total)}%` }} />
      </div>
    </section>
  );
}

function PackageStatusIcon({ status }: { status: string }) {
  if (status === "submitted") return <CheckCircle2 aria-hidden="true" />;
  if (status === "draft") return <CircleDashed aria-hidden="true" />;
  return null;
}

function PackageRail({
  label,
  packages,
  selectedSlug,
  progress,
  onSelect,
}: {
  label: string;
  packages: LearningPackage[];
  selectedSlug: string;
  progress: ProgressState;
  onSelect: (slug: string) => void;
}) {
  const selectedPackage = packages.find((item) => item.slug === selectedSlug) ?? packages[0];
  const selectedType = selectedPackage?.type ?? "synonym";
  const filteredPackages = packages.filter((item) => item.type === selectedType);
  const selectedIndex = Math.max(
    filteredPackages.findIndex((item) => item.slug === selectedSlug),
    0,
  );
  const [pageIndex, setPageIndex] = useState(() => Math.floor(selectedIndex / packagePageSize));
  const pageCount = Math.max(Math.ceil(filteredPackages.length / packagePageSize), 1);
  const boundedPageIndex = Math.min(pageIndex, pageCount - 1);
  const pageStart = boundedPageIndex * packagePageSize;
  const visiblePackages = filteredPackages.slice(pageStart, pageStart + packagePageSize);

  return (
    <aside className="package-rail" aria-label={label}>
      <div className="rail-heading">
        <div>
          <p className="eyebrow">Paket</p>
          <strong>Pilih paket</strong>
        </div>
        <span className="mono-label">
          {pageStart + 1}-{Math.min(pageStart + packagePageSize, filteredPackages.length)}
        </span>
      </div>

      <div className="relation-switch" aria-label="Pilih jenis relasi">
        {relationTypes.map((type) => {
          const active = selectedType === type;
          const firstPackage = packages.find((item) => item.type === type);
          return (
            <button
              type="button"
              key={type}
              className={active ? "is-active" : ""}
              aria-pressed={active}
              onClick={() => {
                if (!firstPackage) return;
                setPageIndex(0);
                onSelect(firstPackage.slug);
                scrollToTop();
              }}
            >
              {relationLabel[type]}
            </button>
          );
        })}
      </div>

      <div className="rail-controls" aria-label="Navigasi rentang paket">
        <button
          type="button"
          className="icon-button"
          aria-label="Paket sebelumnya"
          disabled={boundedPageIndex === 0}
          onClick={() => setPageIndex((value) => Math.max(value - 1, 0))}
        >
          <ChevronLeft aria-hidden="true" />
        </button>
        <button
          type="button"
          className="icon-button"
          aria-label="Paket berikutnya"
          disabled={boundedPageIndex >= pageCount - 1}
          onClick={() => setPageIndex((value) => Math.min(value + 1, pageCount - 1))}
        >
          <ChevronRight aria-hidden="true" />
        </button>
      </div>

      <div className="package-list">
        {visiblePackages.map((item) => {
          const active = item.slug === selectedSlug;
          const status = getPackageStatus(item, progress);

          return (
            <button
              type="button"
              key={item.slug}
              className={`package-button ${active ? "is-active" : ""}`}
              aria-current={active ? "true" : undefined}
              onClick={() => {
                onSelect(item.slug);
                scrollToTop();
              }}
            >
              <span>
                <strong>{item.title}</strong>
                <small>{relationInstruction[item.type]}</small>
              </span>
              <PackageStatusIcon status={status} />
            </button>
          );
        })}
      </div>
    </aside>
  );
}

function Dashboard({ progress, onJump }: { progress: ProgressState; onJump: (view: View) => void }) {
  const submittedCount = learningPackages.filter((item) => progress.submitted[item.slug]).length;
  const draftCount = learningPackages.filter((item) => progress.drafts[item.slug] && !progress.submitted[item.slug]).length;
  const nextPackage = learningPackages.find((item) => !progress.submitted[item.slug]) ?? learningPackages[0];
  const viewedCount = progress.viewedGroups.length;

  return (
    <div className="dashboard-grid">
      <section className="hero-band" aria-labelledby="page-title">
        <div>
          <p className="eyebrow">Persiapantubel TPA</p>
          <h1 id="page-title">TPA - Sinonim & Antonim</h1>
          <p className="hero-copy">
            Latihan relasi makna kata untuk memperkuat penalaran verbal melalui Materi, Flipcard, dan Tes
            pilihan ganda A-D.
          </p>
        </div>
        <div className="hero-actions">
          <button type="button" className="primary-button" onClick={() => onJump("tes")}>
            <ClipboardCheck aria-hidden="true" />
            Lanjut tes
          </button>
          <button type="button" className="secondary-button" onClick={() => onJump("flipcard")}>
            <Layers3 aria-hidden="true" />
            Buka flipcard
          </button>
        </div>
      </section>

      <div className="stats-grid">
        <StatBlock label="Flipcard Dibuka" value={viewedCount} total={contentStats.totalGroups} tone="teal" icon={<Eye />} />
        <StatBlock label="Tes Submit" value={submittedCount} total={learningPackages.length} tone="ink" icon={<Lock />} />
        <StatBlock label="Draft Tes" value={draftCount} total={learningPackages.length} tone="amber" icon={<CircleDashed />} />
      </div>

      <section className="next-panel" aria-label="Aksi belajar berikutnya">
        <div>
          <p className="eyebrow">Paket berikutnya</p>
          <h2>{nextPackage.title}</h2>
          <p>{relationInstruction[nextPackage.type]}</p>
        </div>
        <button type="button" className="primary-button" onClick={() => onJump("tes")}>
          Mulai paket
        </button>
      </section>
    </div>
  );
}

function SearchView() {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const results = useMemo(() => {
    if (!normalizedQuery) return relationGroups.slice(0, 12);
    return relationGroups
      .filter((item) => {
        const searchable = [
          item.headword,
          item.answer,
          item.relatedTerms.join(" "),
          item.meaning,
          item.partOfSpeech,
          item.difficulty,
          relationLabel[item.type],
        ]
          .join(" ")
          .toLowerCase();
        return searchable.includes(normalizedQuery);
      })
      .slice(0, 24);
  }, [normalizedQuery]);

  return (
    <section className="content-panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Pencarian</p>
          <h2>Cari seluruh bank kata aktif</h2>
        </div>
        <span className="mono-label" aria-live="polite">
          {results.length} hasil
        </span>
      </div>
      <label className="search-box" htmlFor="global-search">
        <span>Kata, jawaban, makna, atau paket</span>
        <input
          id="global-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Contoh: stabil, konkret, antonim"
        />
      </label>
      <div className="result-list">
        {results.map((item) => (
          <article className="result-row" key={item.id}>
            <div>
              <span className={`relation-pill ${item.type}`}>{relationLabel[item.type]}</span>
              <h3>{item.headword}</h3>
              <p>{item.meaning}</p>
            </div>
            <dl>
              <div>
                <dt>Relasi</dt>
                <dd>
                  <RelatedTermList terms={item.relatedTerms} type={item.type} />
                </dd>
              </div>
              <div>
                <dt>Paket</dt>
                <dd>{learningPackages.find((pkg) => pkg.slug === item.packageSlug)?.title}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}

function Materi({ progress }: { progress: ProgressState }) {
  const [selectedSlug, setSelectedSlug] = useState(learningPackages[0]?.slug ?? "");
  const selectedPackage = learningPackages.find((item) => item.slug === selectedSlug) ?? learningPackages[0];
  const groups = getPackageGroups(selectedPackage);

  return (
    <div className="learning-layout">
      <PackageRail label="Paket materi" packages={learningPackages} selectedSlug={selectedSlug} progress={progress} onSelect={setSelectedSlug} />
      <section className="content-panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Materi</p>
            <h2>{selectedPackage.title}</h2>
          </div>
          <span className={`relation-pill ${selectedPackage.type}`}>{relationLabel[selectedPackage.type]}</span>
        </div>
        <div className="study-list">
          {groups.map((item) => (
            <article className="study-row" key={item.id}>
              <div>
                <span className="mono-label">{String(item.order).padStart(3, "0")}</span>
                <h3>{item.headword}</h3>
              </div>
              <dl>
                <div>
                  <dt>Relasi</dt>
                  <dd>
                    <RelatedTermList terms={item.relatedTerms} type={item.type} />
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function Flipcard({
  progress,
  setProgress,
}: {
  progress: ProgressState;
  setProgress: (updater: (progress: ProgressState) => ProgressState) => void;
}) {
  const [selectedSlug, setSelectedSlug] = useState(learningPackages[0]?.slug ?? "");
  const [activeIndex, setActiveIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const selectedPackage = learningPackages.find((item) => item.slug === selectedSlug) ?? learningPackages[0];
  const groups = getPackageGroups(selectedPackage);
  const current = groups[Math.min(activeIndex, groups.length - 1)];

  useEffect(() => {
    if (!current || progress.viewedGroups.includes(current.id)) return;
    setProgress((previous) => ({
      ...previous,
      viewedGroups: [...previous.viewedGroups, current.id],
    }));
  }, [current, progress.viewedGroups, setProgress]);

  return (
    <div className="learning-layout">
      <PackageRail
        label="Paket flipcard"
        packages={learningPackages}
        selectedSlug={selectedSlug}
        progress={progress}
        onSelect={(slug) => {
          setSelectedSlug(slug);
          setActiveIndex(0);
          setFlipped(false);
        }}
      />
      <section className="content-panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Flipcard</p>
            <h2>{selectedPackage.title}</h2>
          </div>
          <span className="mono-label">
            {activeIndex + 1}/{groups.length}
          </span>
        </div>

        {current ? (
          <div className={`flipcard ${flipped ? "is-flipped" : ""}`}>
            <button type="button" className="flip-surface" aria-expanded={flipped} onClick={() => setFlipped((value) => !value)}>
              <span className="flip-face flip-front" aria-hidden={flipped}>
                <span className={`relation-pill ${current.type}`}>{relationLabel[current.type]}</span>
                <strong>{current.headword}</strong>
                <small>{current.partOfSpeech} - {current.difficulty}</small>
              </span>
              <span className="flip-face flip-back" aria-hidden={!flipped}>
                <span className="mono-label">Relasi makna</span>
                <strong>{current.headword}</strong>
                <RelatedTermList terms={current.relatedTerms} type={current.type} />
                <small>{current.meaning}</small>
              </span>
            </button>
          </div>
        ) : null}

        <div className="card-actions">
          <button
            type="button"
            className="secondary-button"
            disabled={activeIndex === 0}
            onClick={() => {
              setActiveIndex((value) => Math.max(value - 1, 0));
              setFlipped(false);
            }}
          >
            <ChevronLeft aria-hidden="true" />
            Sebelumnya
          </button>
          <button
            type="button"
            className="primary-button"
            disabled={activeIndex >= groups.length - 1}
            onClick={() => {
              setActiveIndex((value) => Math.min(value + 1, groups.length - 1));
              setFlipped(false);
            }}
          >
            Berikutnya
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}

function TestPanel({
  progress,
  setProgress,
}: {
  progress: ProgressState;
  setProgress: (updater: (progress: ProgressState) => ProgressState) => void;
}) {
  const [selectedSlug, setSelectedSlug] = useState(learningPackages[0]?.slug ?? "");
  const selectedPackage = learningPackages.find((item) => item.slug === selectedSlug) ?? learningPackages[0];
  const packageQuestions = getPackageQuestions(selectedPackage);
  const submitted = progress.submitted[selectedPackage.slug];
  const draft = progress.drafts[selectedPackage.slug];
  const attempt = submitted ?? draft ?? { answers: {} };
  const answeredIds = Object.keys(attempt.answers);
  const unanswered = packageQuestions.filter((question) => !attempt.answers[question.id]);

  const selectAnswer = (questionId: string, option: OptionKey) => {
    if (submitted) return;
    setProgress((previous) => {
      const currentDraft = previous.drafts[selectedPackage.slug] ?? { answers: {} };
      const nextAnswers = { ...currentDraft.answers };
      if (nextAnswers[questionId] === option) {
        delete nextAnswers[questionId];
      } else {
        nextAnswers[questionId] = option;
      }

      return {
        ...previous,
        drafts: {
          ...previous.drafts,
          [selectedPackage.slug]: { answers: nextAnswers },
        },
      };
    });
  };

  const submit = () => {
    if (submitted) return;
    const score = packageQuestions.reduce(
      (total, question) => total + (attempt.answers[question.id] === question.correctOption ? 1 : 0),
      0,
    );
    setProgress((previous) => {
      const finalAttempt = {
        answers: previous.drafts[selectedPackage.slug]?.answers ?? {},
        score,
        submittedAt: new Date().toISOString(),
      };

      return {
        ...previous,
        submitted: { ...previous.submitted, [selectedPackage.slug]: finalAttempt },
        drafts: Object.fromEntries(Object.entries(previous.drafts).filter(([slug]) => slug !== selectedPackage.slug)),
      };
    });
  };

  return (
    <div className="learning-layout">
      <PackageRail label="Paket tes" packages={learningPackages} selectedSlug={selectedSlug} progress={progress} onSelect={setSelectedSlug} />
      <section className="content-panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Tes</p>
            <h2>{selectedPackage.title}</h2>
          </div>
          <span className={`relation-pill ${selectedPackage.type}`}>{relationLabel[selectedPackage.type]}</span>
        </div>

        <div className="test-summary">
          <span>Total soal <strong>{packageQuestions.length}</strong></span>
          <span>Sudah dijawab <strong>{answeredIds.length}</strong></span>
          <span>Belum dijawab <strong>{unanswered.length}</strong></span>
          {submitted ? (
            <span>Skor <strong>{submitted.score}/{packageQuestions.length}</strong></span>
          ) : (
            <button type="button" className="primary-button" onClick={submit}>
              Final submit
            </button>
          )}
        </div>

        <div className="question-list">
          {packageQuestions.map((question, index) => {
            const selected = attempt.answers[question.id];
            const isCorrect = submitted && selected === question.correctOption;
            const isWrong = submitted && selected && selected !== question.correctOption;

            return (
              <article className="question-card" id={question.id} key={question.id}>
                <div className="question-heading">
                  <span className="mono-label">Soal {index + 1}</span>
                  {isCorrect ? <span className="status good">Benar</span> : null}
                  {isWrong ? <span className="status bad">Salah</span> : null}
                </div>
                <h3>{question.prompt}</h3>
                <div className="option-grid">
                  {(Object.entries(question.options) as Array<[OptionKey, string]>).map(([key, value]) => {
                    const active = selected === key;
                    const revealCorrect = submitted && question.correctOption === key;
                    return (
                      <button
                        type="button"
                        key={key}
                        className={`option-button ${active ? "is-selected" : ""} ${revealCorrect ? "is-correct" : ""}`}
                        aria-pressed={active}
                        disabled={Boolean(submitted)}
                        onClick={() => selectAnswer(question.id, key)}
                      >
                        <span>{key}</span>
                        {value}
                      </button>
                    );
                  })}
                </div>
                {submitted ? (
                  <div className="explanation">
                    <strong>Kunci: {question.correctOption}. {question.options[question.correctOption]}</strong>
                    <p>{question.explanation}</p>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function SuperAdmin({ progress }: { progress: ProgressState }) {
  const submittedCount = learningPackages.filter((item) => progress.submitted[item.slug]).length;
  const draftCount = learningPackages.filter((item) => progress.drafts[item.slug] && !progress.submitted[item.slug]).length;

  return (
    <section className="content-panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">SuperAdmin</p>
          <h2>Ringkasan operasional MVP</h2>
        </div>
        <span className="status neutral">Planning mode</span>
      </div>
      <div className="admin-grid">
        <StatBlock label="Kelompok Sinonim" value={contentStats.synonymGroups} total={contentStats.totalGroups} tone="teal" icon={<BookOpen />} />
        <StatBlock label="Kelompok Antonim" value={contentStats.antonymGroups} total={contentStats.totalGroups} tone="amber" icon={<Sparkles />} />
        <StatBlock label="Submitted Lokal" value={submittedCount} total={learningPackages.length} tone="ink" icon={<Lock />} />
      </div>
      <div className="boundary-note">
        <h3>Batas produksi</h3>
        <p>
          MVP ini memakai localStorage untuk demo progress. SuperAdmin production harus menunggu auth, database, role check,
          attempt snapshot, reset attempt, dan audit log.
        </p>
        <p className="mono-label">Draft lokal: {draftCount} paket</p>
      </div>
    </section>
  );
}

export function LearningApp() {
  const [view, setView] = useState<View>("dashboard");
  const [progress, setProgressState] = useState<ProgressState>(emptyProgress);
  const [hydrated, setHydrated] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setProgressState(readProgress());
      setHydrated(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const setProgress = (updater: (progress: ProgressState) => ProgressState) => {
    setProgressState((previous) => {
      const next = updater(previous);
      writeProgress(next);
      return next;
    });
  };

  useEffect(() => {
    if (!hydrated) return;
    writeProgress(progress);
  }, [hydrated, progress]);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 520);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const activeView = {
    dashboard: <Dashboard progress={progress} onJump={setView} />,
    search: <SearchView />,
    materi: <Materi progress={progress} />,
    flipcard: <Flipcard progress={progress} setProgress={setProgress} />,
    tes: <TestPanel progress={progress} setProgress={setProgress} />,
    admin: <SuperAdmin progress={progress} />,
  }[view];

  return (
    <div className="app-shell">
      <aside className="main-sidebar" aria-label="Navigasi utama">
        <div className="brand-lockup">
          <Image
            src="/persiapantubel-logo.png"
            alt="Persiapantubel"
            width={188}
            height={98}
            priority
            className="brand-logo"
          />
          <span className="sr-only">TPA Verbal</span>
        </div>
        <nav className="main-nav">
          {views.map((item) => {
            const Icon = item.icon;
            const active = view === item.id;
            return (
              <button
                type="button"
                key={item.id}
                className={`nav-button ${active ? "is-active" : ""}`}
                aria-current={active ? "page" : undefined}
                onClick={() => {
                  setView(item.id);
                  scrollToTop();
                }}
              >
                <Icon aria-hidden="true" />
                {item.label}
              </button>
            );
          })}
        </nav>
        <div className="sidebar-summary">
          <span className="mono-label">{contentStats.totalGroups} kelompok</span>
          <span>{contentStats.totalQuestions} soal A-D</span>
        </div>
      </aside>

      <main className="main-content">{activeView}</main>

      <button
        type="button"
        className={`scroll-top-button ${showScrollTop ? "is-visible" : ""}`}
        aria-label="Kembali ke atas"
        onClick={scrollToTop}
      >
        <ArrowUp aria-hidden="true" />
      </button>
    </div>
  );
}
