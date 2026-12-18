          value={`${correctCount}/${attempted}`}
            accent="amber"
          />
          <ResultStat
            label="Time"
            value={`${Math.floor(timeTaken / 60)}m ${timeTaken % 60}s`}
            accent="rose"
          />
        </div>

        {/* Per-question review */}
        <div className="mt-6">
          <h2 className="mb-3 text-base font-bold">Question Review</h2>
          <div className="space-y-2">
            {questions.map((q, i) => {
              const ans = answers[q.id];
              const correct = ans?.correct;
              const mod = q.moduleId ? getModule(q.moduleId) : null;
              return (
                <Card
                  key={q.id}
                  className={cn(
                    "p-3",
                    correct
                      ? "border-emerald-300/60 bg-emerald-50/40 dark:border-emerald-800/40 dark:bg-emerald-950/20"
                      : "border-rose-300/60 bg-rose-50/40 dark:border-rose-800/40 dark:bg-rose-950/20"
                  )}
                >
                  <div className="flex items-start gap-2">
                    {correct ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    ) : (
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex flex-wrap items-center gap-1.5">
                        <Badge variant="outline" className="h-5 text-[10px] font-bold">
                          Q{i + 1}
                        </Badge>
                        <Badge variant="outline" className="h-5 text-[10px]">
                          {q.year} · {q.marks}m
                        </Badge>
                        {mod ? (
                          <span className="truncate text-[10px] text-muted-foreground">
                            {mod.title}
                          </span>
                        ) : null}
                      </div>
                      <p className="text-[12.5px] leading-relaxed text-foreground/90">
                        {q.question}
                      </p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[11px]">
                        <span className="text-muted-foreground">
                          Your answer:{" "}
                          <span
                            className={cn(
                              "font-mono font-semibold",
                              correct
                                ? "text-emerald-600 dark:text-emerald-400"
                                : "text-rose-600 dark:text-rose-400"
                            )}
                          >
                            {ans?.selected || "—"}
                          </span>
                        </span>
                        {!correct ? (
                          <span className="text-muted-foreground">
                            Correct:{" "}
                            <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                              {q.correctAnswer}
                            </span>
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                        {q.explanation}
                      </p>
                      {q.topicId ? (
                        <Button
                          variant="link"
                          size="sm"
                          onClick={() => setActiveTopic(q.topicId!, q.moduleId)}
                          className="mt-1 h-6 gap-1 p-0 text-[11px] text-primary"
                        >
                          Review topic <ChevronRight className="h-3 w-3" />
                        </Button>
                      ) : null}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <Button
            onClick={resetQuiz}
            className="h-10 gap-1.5 bg-emerald-600 text-white hover:bg-emerald-700"
          >
            <RotateCcw className="h-4 w-4" /> New Quiz
          </Button>
          <Button
            variant="outline"
            onClick={() => setView("pyq")}
            className="h-10 gap-1.5"
          >
            Browse all PYQs
          </Button>
        </div>
      </div>
    );
  }

  // ===== ACTIVE QUIZ =====
  const q = questions[currentIdx];
  const mod = q?.moduleId ? getModule(q.moduleId) : null;
  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const timePct = questions.length
    ? (timeLeft / (questions.reduce((s, x) => s + x.marks, 0) * QUESTION_TIME_PER_MARK)) * 100
    : 0;

  return (
    <div className="mx-auto w-full max-w-3xl">
      {/* Top bar: progress + timer */}
      <div className="sticky top-14 z-10 -mx-2 mb-3 rounded-lg border border-border bg-background/90 px-3 py-2 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold tabular-nums">
            Q {currentIdx + 1}/{questions.length}
          </span>
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all"
              style={{
                width: `${((currentIdx + (showFeedback ? 1 : 0)) / questions.length) * 100}%`,
              }}
            />
          </div>
          <span
            className={cn(
              "flex items-center gap-1 rounded-md px-2 py-0.5 font-mono text-xs font-bold tabular-nums",
              timeLeft < 60
                ? "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300"
                : "bg-muted text-foreground"
            )}
          >
            <Timer className="h-3.5 w-3.5" />
            {mins}:{secs.toString().padStart(2, "0")}
          </span>
        </div>
        <div className="mt-1.5 h-0.5 w-full overflow-hidden rounded-full bg-muted">
          <div
            className={cn(
              "h-full transition-all",
              timeLeft < 60 ? "bg-rose-500" : "bg-amber-400"
            )}
            style={{ width: `${timePct}%` }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={q.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          <Card className="p-5">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge className="h-5 text-[10px] font-bold">
                {q.type.toUpperCase()}
              </Badge>
              <Badge variant="outline" className="h-5 text-[10px]">
                {q.year}
              </Badge>
              <Badge variant="outline" className="h-5 text-[10px]">
                {q.marks}-mark
              </Badge>
              {mod ? (
                <Badge variant="outline" className="h-5 max-w-[240px] truncate text-[10px] text-muted-foreground">
                  {mod.title}
                </Badge>
              ) : null}
            </div>
            <p className="text-[15px] font-medium leading-relaxed text-foreground">
              {q.question}
            </p>

            {q.options ? (
              <div className="mt-4 space-y-2">
                {q.options.map((opt, i) => {
                  const letter = opt.trim().startsWith("(")
                    ? opt.trim().slice(1, 2)
                    : String.fromCharCode(65 + i);
                  const isSelected = selectedOpt === `(${letter})`;
                  const isCorrect = q.correctAnswer.includes(`(${letter})`);
                  const showCorrect = showFeedback && isCorrect;
                  const showWrong = showFeedback && isSelected && !isCorrect;
                  return (
                    <button
                      key={i}
                      onClick={() => !showFeedback && setSelectedOpt(`(${letter})`)}
                      disabled={showFeedback}
                      className={cn(
                        "flex w-full items-start gap-2.5 rounded-lg border-2 p-2.5 text-left text-[13px] transition-all",
                        showCorrect
                          ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30"
                          : showWrong
                          ? "border-rose-500 bg-rose-50 dark:bg-rose-950/30"
                          : isSelected
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/40 hover:bg-accent/40",
                        showFeedback && "cursor-default"
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold",
                          showCorrect
                            ? "bg-emerald-500 text-white"
                            : showWrong
                            ? "bg-rose-500 text-white"
                            : isSelected
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                        )}
                      >
                        {showCorrect ? (
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        ) : showWrong ? (
                          <XCircle className="h-3.5 w-3.5" />
                        ) : (
                          letter
                        )}
                      </span>
                      <span className="flex-1">{opt}</span>
                    </button>
                  );
                })}
              </div>
            ) : (
              // NAT input
              <div className="mt-4">
                <input
                  type="text"
                  value={selectedOpt || ""}
                  onChange={(e) => !showFeedback && setSelectedOpt(e.target.value)}
                  disabled={showFeedback}
                  placeholder="Enter your numerical answer..."
                  className="h-10 w-full rounded-lg border-2 border-border bg-background px-3 font-mono text-sm focus:border-primary focus:outline-none disabled:opacity-60"
                />
              </div>
            )}

            {/* Feedback */}
            <AnimatePresence>
              {showFeedback ? (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div
                    className={cn(
                      "mt-3 rounded-lg border p-3",
                      answers[q.id]?.correct
                        ? "border-emerald-300 bg-emerald-50/60 dark:border-emerald-800/40 dark:bg-emerald-950/20"
                        : "border-rose-300 bg-rose-50/60 dark:border-rose-800/40 dark:bg-rose-950/20"
                    )}
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide">
                      {answers[q.id]?.correct ? (
                        <span className="text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="mr-1 inline h-3.5 w-3.5" />
                          Correct!
                        </span>
                      ) : (
                        <span className="text-rose-700 dark:text-rose-400">
                          <XCircle className="mr-1 inline h-3.5 w-3.5" />
                          Incorrect
                        </span>
                      )}
                      <span className="ml-auto text-muted-foreground">
                        Answer:{" "}
                        <span className="font-mono">{q.correctAnswer}</span>
                      </span>
                    </div>
                    <p className="mt-1.5 text-[12px] leading-relaxed text-foreground/85">
                      {q.explanation}
                    </p>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </Card>

          <div className="mt-3 flex justify-end gap-2">
            {showFeedback ? (
              <Button
                onClick={nextQuestion}
                className="h-10 gap-1.5 bg-emerald-600 text-white hover:bg-emerald-700"
              >
                {currentIdx >= questions.length - 1 ? "Finish Quiz" : "Next Question"}
                <ChevronRight className="h-4 w-4" />
              </Button>
            ) : (
              <>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSelectedOpt(null);
                    setShowFeedback(false);
                    if (currentIdx > 0) setCurrentIdx((i) => i - 1);
                  }}
                  className="h-10"
                  disabled={currentIdx === 0}
                >
                  Previous
                </Button>
                <Button
                  onClick={submitAnswer}
                  disabled={!selectedOpt}
                  className="h-10 gap-1.5"
                >
                  Submit Answer
                </Button>
              </>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {questions.map((qq, i) => {
          const ans = answers[qq.id];
          return (
            <button
              key={qq.id}
              onClick={() => {
                setCurrentIdx(i);
                setSelectedOpt(null);
                setShowFeedback(!!ans);
              }}
              className={cn(
                "flex h-7 w-7 items-center justify-center rounded-md border text-[10px] font-bold transition-colors",
                i === currentIdx
                  ? "border-primary bg-primary text-primary-foreground"
                  : ans
                  ? ans.correct
                    ? "border-emerald-400 bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                    : "border-rose-400 bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300"
                  : "border-border hover:bg-accent"
              )}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ResultStat({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent: "emerald" | "teal" | "amber" | "rose";
}) {
  const accentMap = {
    emerald: "from-emerald-500 to-emerald-600",
    teal: "from-teal-500 to-teal-600",
    amber: "from-amber-500 to-amber-600",
    rose: "from-rose-500 to-rose-600",
  } as const;
  return (
    <div className="rounded-xl border border-border bg-card p-3 text-center">
      <div
        className={cn(
          "mx-auto mb-1 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br text-white",
          accentMap[accent]
        )}
      >
        <span className="text-xs font-bold">{value.charAt(0)}</span>
      </div>
      <div className="text-lg font-extrabold tabular-nums leading-none">
        {value}
      </div>
      <div className="mt-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </div>
    </div>
  );
}
