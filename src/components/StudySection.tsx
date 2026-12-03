import { useEffect, useState } from 'react';
import { Search, RotateCcw } from 'lucide-react';
import { getMuseumContent } from '../data/museumDataEn';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/uiCopy';
import type { SearchNavigationCommand } from '../App';
import { evaluateQuizRank, searchGlossary } from '../utils/museumLogic';

interface StudySectionProps {
  navCommand?: SearchNavigationCommand | null;
}

export function StudySection({ navCommand }: StudySectionProps) {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].study;
  const { glossaryTerms, quizQuestions } = getMuseumContent(lang);

  const [query, setQuery] = useState('');
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  useEffect(() => {
    if (!navCommand || navCommand.target.sectionId !== 'studium') return;
    if (navCommand.target.glossaryQuery) {
      setQuery(navCommand.target.glossaryQuery);
    }
  }, [navCommand]);

  const filteredTerms = searchGlossary(glossaryTerms, query);
  const isFinished = quizIndex >= quizQuestions.length;
  const currentQ = !isFinished ? quizQuestions[quizIndex] : null;
  const rank = evaluateQuizRank(quizScore, quizQuestions.length, lang);

  function handleAnswer(optionIdx: number) {
    if (selectedOption !== null || !currentQ) return;
    setSelectedOption(optionIdx);
    if (optionIdx === currentQ.correct) {
      setQuizScore((prev) => prev + 1);
    }
  }

  function handleNextQuestion() {
    setQuizIndex((prev) => prev + 1);
    setSelectedOption(null);
  }

  function handleRestart() {
    setQuizIndex(0);
    setQuizScore(0);
    setSelectedOption(null);
  }

  return (
    <section
      id="studium"
      aria-labelledby="heading-studium"
      className="py-16 lg:py-20"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs tracking-wider text-[var(--accent-sky)]">
            {t.eyebrowPrefix}
            {quizQuestions.length} {t.eyebrowSuffix}
          </p>
          <h2
            id="heading-studium"
            className="mt-1.5 font-serif text-3xl font-medium text-[var(--ink)] sm:text-4xl"
          >
            {t.titleStart}
            <em className="font-normal italic text-[var(--accent-brass)]">
              {t.titleAccent}
            </em>
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
        {/* Left: Searchable Museology Glossary */}
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-6">
          <p className="font-mono text-xs text-[var(--accent-sky)]">
            {t.glossaryEyebrow}
          </p>
          <h3 className="mt-1 font-serif text-2xl font-medium text-[var(--ink)]">
            {t.glossaryTitle}
          </h3>

          <div className="relative mt-4">
            <label htmlFor="glossary-search" className="sr-only">
              {t.searchLabel}
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
              aria-hidden="true"
            />
            <input
              id="glossary-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="min-h-[44px] w-full rounded-md border border-[var(--border-strong)] bg-[var(--canvas)] pr-4 pl-10 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
            />
          </div>

          <div className="mt-4 max-h-[520px] space-y-3 overflow-y-auto pr-1">
            {filteredTerms.length === 0 ? (
              <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--canvas)] p-4 text-sm text-[var(--ink-muted)]">
                {t.noMatchesPrefix}{' '}
                {lang === 'pl' ? `„${query}”.` : `“${query}”.`}
              </div>
            ) : (
              filteredTerms.map((item, idx) => (
                <div
                  key={`${lang}-${idx}`}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--canvas)] p-4"
                >
                  <h4 className="font-serif text-lg font-medium text-[var(--accent-brass)]">
                    {item.term}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {item.def}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right: 20-Question Interactive Curatorial Quiz */}
        <div
          aria-live="polite"
          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-6"
        >
          {isFinished ? (
            <div>
              <p className="font-mono text-xs text-[var(--accent-sky)]">
                {t.quizResultEyebrowPrefix}
                {quizQuestions.length} {t.quizResultEyebrowSuffix}
              </p>
              <h3 className="mt-2 font-serif text-3xl font-medium text-[var(--ink)]">
                {rank.title}
              </h3>
              <p className="mt-3 text-base text-[var(--ink)]">
                {t.correctAnswersLabel}{' '}
                <strong className="tabular-nums text-[var(--accent-brass)]">
                  {quizScore} / {quizQuestions.length}
                </strong>{' '}
                ({rank.percent}%).
              </p>
              <p className="mt-4 rounded-md border border-[var(--border-subtle)] bg-[var(--canvas)] p-4 text-sm leading-relaxed text-[var(--ink-muted)]">
                {t.quizSummary}
              </p>
              <button
                type="button"
                onClick={handleRestart}
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--accent-brass)] px-5 py-2.5 text-sm font-medium text-[var(--accent-brass-contrast)] transition-opacity hover:opacity-90"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>{t.restartQuiz}</span>
              </button>
            </div>
          ) : (
            currentQ && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <span className="tabular-nums text-[var(--accent-sky)]">
                    {t.questionOf(quizIndex + 1, quizQuestions.length)}
                  </span>
                  <span className="tabular-nums text-[var(--accent-brass)]">
                    {t.scoreLabel(quizScore)}
                  </span>
                </div>

                <div
                  aria-hidden="true"
                  className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--canvas)]"
                >
                  <div
                    className="h-full rounded-full bg-[var(--accent-brass)] transition-all duration-300"
                    style={{
                      width: `${Math.round(
                        ((quizIndex + 1) / quizQuestions.length) * 100
                      )}%`,
                    }}
                  />
                </div>

                <h3 className="mt-5 font-serif text-xl font-medium leading-snug text-[var(--ink)] sm:text-2xl">
                  {currentQ.q}
                </h3>

                <div className="mt-5 flex flex-col gap-2.5">
                  {currentQ.options.map((opt, idx) => {
                    const answered = selectedOption !== null;
                    const isCorrectOpt = idx === currentQ.correct;
                    const isChosenWrong =
                      answered && selectedOption === idx && !isCorrectOpt;

                    let stateClasses =
                      'border-[var(--border-strong)] bg-[var(--canvas)] text-[var(--ink)] hover:border-[var(--accent-brass)] hover:bg-[var(--surface-high)]';
                    if (answered && isCorrectOpt) {
                      stateClasses =
                        'border-[var(--accent-mint)] bg-[var(--accent-mint-soft)] text-[var(--ink)]';
                    } else if (isChosenWrong) {
                      stateClasses =
                        'border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)] text-[var(--ink)]';
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={answered}
                        onClick={() => handleAnswer(idx)}
                        className={`min-h-[48px] w-full rounded-md border px-4 py-3 text-left text-sm transition-colors disabled:cursor-default ${stateClasses}`}
                      >
                        <span className="mr-2 font-mono text-xs font-semibold text-[var(--accent-brass)]">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <div className="mt-5">
                    <div
                      className={`rounded-md border p-4 text-sm leading-relaxed text-[var(--ink)] ${
                        selectedOption === currentQ.correct
                          ? 'border-[var(--accent-mint)] bg-[var(--accent-mint-soft)]'
                          : 'border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)]'
                      }`}
                    >
                      <strong
                        className={
                          selectedOption === currentQ.correct
                            ? 'text-[var(--accent-mint)]'
                            : 'text-[var(--accent-crimson)]'
                        }
                      >
                        {selectedOption === currentQ.correct
                          ? t.correctFeedback
                          : t.wrongFeedback}
                      </strong>{' '}
                      {currentQ.explain}
                    </div>
                    <button
                      type="button"
                      onClick={handleNextQuestion}
                      className="mt-4 inline-flex min-h-[44px] items-center rounded-md bg-[var(--accent-brass)] px-5 py-2.5 text-sm font-medium text-[var(--accent-brass-contrast)] transition-opacity hover:opacity-90"
                    >
                      {quizIndex + 1 < quizQuestions.length
                        ? t.nextQuestion
                        : t.seeFinalResult}
                    </button>
                  </div>
                )}
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
