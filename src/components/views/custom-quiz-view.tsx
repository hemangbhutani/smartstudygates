 </Badge>
            {currentQ.year ? (
              <Badge variant="outline" className="h-5 text-[10px] font-bold">
                {currentQ.year}
              </Badge>
            ) : null}
            <span className="text-[10px] capitalize text-muted-foreground">
              · {currentQ.skill}
            </span>
            {/* NO Reveal button during quiz — answers shown only after completion */}
          </div>

          <div className="p-4">
            <p className="text-[14px] leading-relaxed text-foreground">
              {currentQ.question}
            </p>

            {/* Answer area — NO auto-reveal. Options are just selectable, no green/red during quiz. */}
            {currentQ.format === "nat" ? (
              <input
                type="text"
                value={selectedOpt}
                onChange={(e) => setSelectedOpt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    if (selectedOpt) {
                      const newAnswers = { ...answers, [currentQ.id]: selectedOpt };
                      setAnswers(newAnswers);
                      const correct = isAnswerCorrect(currentQ, selectedOpt);
                      recordAnswer(currentQ.id, currentQ.topicId, correct, currentQ.difficulty);
                    }
                    if (currentIdx < quizQuestions.length - 1) {
                      nextQuestion();
                    } else {
                      finishQuiz();
                    }
                  }
                }}
                placeholder="Enter numerical answer and press Enter (or click Next)..."
                className="mt-3 h-10 w-full rounded-lg border-2 border-border bg-background px-3 font-mono text-sm focus:border-primary focus:outline-none"
              />
            ) : currentQ.options ? (
              <div className="mt-3 space-y-2">
                {currentQ.options.map((opt, i) => {
                  const letter = opt.trim().startsWith("(")
                    ? opt.trim().slice(1, 2)
                    : String.fromCharCode(65 + i);
                  const isSelected = selectedOpt.includes(`(${letter})`);
                  return (
                    <button
                      key={i}
                      onClick={() => {
                        if (currentQ.format === "msq" || currentQ.format === "true_false") {
                          if (isSelected) {
                            setSelectedOpt(selectedOpt.replace(`(${letter})`, "").replace(/^(,\s*)|,\s*$/g, "").replace(/,\s*,/g, ", ").trim());
                          } else {
                            setSelectedOpt((selectedOpt ? selectedOpt + ", " : "") + `(${letter})`);
                          }
                        } else {
                          setSelectedOpt(`(${letter})`);
                          // Auto-save on single-select (but NO reveal)
                          const newAnswers = { ...answers, [currentQ.id]: `(${letter})` };
                          setAnswers(newAnswers);
                          const correct = isAnswerCorrect(currentQ, `(${letter})`);
                          recordAnswer(currentQ.id, currentQ.topicId, correct, currentQ.difficulty);
                        }
                      }}
                      className={cn(
                        "flex w-full items-start gap-2.5 rounded-lg border-2 p-2.5 text-left text-[13px] transition-all",
                        isSelected
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/30"
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold",
                          isSelected
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                        )}
                      >
                        {letter}
                      </span>
                      <span className="flex-1">{opt}</span>
                    </button>
                  );
                })}
              </div>
            ) : null}

            {/* For MSQ/True-False: show Lock button */}
            {(currentQ.format === "msq" || currentQ.format === "true_false") && selectedOpt ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const newAnswers = { ...answers, [currentQ.id]: selectedOpt };
                  setAnswers(newAnswers);
                  const correct = isAnswerCorrect(currentQ, selectedOpt);
                  recordAnswer(currentQ.id, currentQ.topicId, correct, currentQ.difficulty);
                }}
                className="mt-2 gap-1 text-xs"
              >
                Lock Answer
              </Button>
            ) : null}

            {/* NO reveal section during quiz — explanations shown only in results */}
          </div>

          {/* Navigation — Next auto-saves, no separate Save button */}
          <div className="flex flex-wrap items-center gap-2 border-t border-border bg-muted/20 px-4 py-2.5">
            <Button variant="ghost" size="sm" onClick={prevQuestion} disabled={currentIdx === 0} className="gap-1 text-xs">
              <ArrowLeft className="h-3.5 w-3.5" /> Prev
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setMarkedQ((m) => ({ ...m, [currentQ.id]: !m[currentQ.id] }))}
              className={cn("gap-1 border-purple-500/60 text-purple-700 hover:bg-purple-500/10 dark:text-purple-400", markedQ[currentQ.id] && "bg-purple-500/15")}
              aria-pressed={Boolean(markedQ[currentQ.id])}
            >
              <Flag className="h-3.5 w-3.5" /> {markedQ[currentQ.id] ? "Unmark" : "Mark for Review"}
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={nextQuestion}
              className="ml-auto gap-1 text-xs"
            >
              {currentIdx === quizQuestions.length - 1 ? "Submit & Finish" : "Next →"}
              {currentIdx !== quizQuestions.length - 1 ? <ArrowRight className="h-3.5 w-3.5" /> : null}
            </Button>
          </div>
        </Card>
        {/* mobile palette — collapsible GATE panel */}
        <MobilePaletteToggle>
          <GatePalette
            count={quizQuestions.length}
            current={currentIdx}
            state={paletteState}
            onSelect={(i) => { setCurrentIdx(i); setSelectedOpt(answers[quizQuestions[i].id] || ""); }}
            timeLeft={timeLeft}
            timerCritical={timeLeft < 60}
          />
        </MobilePaletteToggle>
        {/* ---------- right column · GATE palette (desktop) ---------- */}
        <GatePalette
          className="hidden lg:flex"
          count={quizQuestions.length}
          current={currentIdx}
          state={paletteState}
          onSelect={(i) => { setCurrentIdx(i); setSelectedOpt(answers[quizQuestions[i].id] || ""); }}
          timeLeft={timeLeft}
          timerCritical={timeLeft < 60}
        />
        </div>
      </div>
    );
  }

  // ============ RESULT STATE ============
  if (state === "result") {
    const correct = quizQuestions.filter((q) => isAnswerCorrect(q, answers[q.id] || "")).length;
    const attempted = quizQuestions.filter((q) => answers[q.id]).length;
    const totalMarks = calcTotalMarks(quizQuestions);
    const score = quizQuestions
      .filter((q) => isAnswerCorrect(q, answers[q.id] || ""))
      .reduce((sum, q) => sum + q.marks, 0);
    const pct = totalMarks ? Math.round((score / totalMarks) * 100) : 0;
    const timeTaken = Math.round((Date.now() - startTime) / 1000);

    return (
      <div className="mx-auto w-full max-w-3xl">
        <Card className="overflow-hidden">
          <div className="bg-gradient-to-br from-violet-500 to-fuchsia-600 p-6 text-center text-white">
            <Trophy className="mx-auto h-12 w-12" />
            <h2 className="mt-2 text-2xl font-extrabold">Custom Quiz Complete!</h2>
            <p className="mt-1 text-sm opacity-90">
              You scored {score} / {totalMarks} marks ({pct}%)
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 p-4">
            <div className="text-center">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Correct</div>
              <div className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-400">{correct}</div>
              <div className="text-[10px] text-muted-foreground">/ {quizQuestions.length}</div>
            </div>
            <div className="text-center">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Attempted</div>
              <div className="text-2xl font-extrabold text-sky-700 dark:text-sky-400">{attempted}</div>
              <div className="text-[10px] text-muted-foreground">/ {quizQuestions.length}</div>
            </div>
            <div className="text-center">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Time</div>
              <div className="text-2xl font-extrabold text-amber-700 dark:text-amber-400">
                {Math.floor(timeTaken / 60)}m
              </div>
              <div className="text-[10px] text-muted-foreground">{timeTaken % 60}s</div>
            </div>
          </div>
          <div className="flex gap-2 border-t border-border p-4">
            <Button variant="outline" size="sm" onClick={() => setState("setup")} className="gap-1">
              <RotateCcw className="h-3.5 w-3.5" /> New Quiz
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setCurrentIdx(0);
                setState("active");
                setSelectedOpt(answers[quizQuestions[0]?.id] || "");
              }}
              className="gap-1"
            >
              Review Answers
            </Button>
          </div>
        </Card>

        {/* Review: all questions with answers + explanations + correct/wrong shown HERE after completion */}
        <div className="mt-4 space-y-3">
          <h3 className="text-sm font-bold text-muted-foreground">Review — All Questions with Explanations</h3>
          {quizQuestions.map((q, i) => {
            const userAns = answers[q.id] || "(no answer)";
            const correctQ = isAnswerCorrect(q, userAns);
            return (
              <Card key={q.id} className={cn("overflow-hidden", correctQ ? "border-emerald-500/40" : "border-rose-500/40")}>
                <div className="flex items-center gap-2 border-b border-border bg-muted/30 px-3 py-2">
                  <span className={cn("flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold text-white", correctQ ? "bg-emerald-500" : "bg-rose-500")}>
                    {correctQ ? <CheckCircle2 className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
                  </span>
                  <span className="text-[10px] font-bold">Q{i + 1}</span>
                  <span className={cn("rounded px-1.5 py-0.5 text-[8px] font-bold", formatColors[q.format])}>
                    {formatLabels[q.format]}
                  </span>
                  <span className={cn("ml-auto rounded px-1.5 py-0.5 text-[8px] font-bold", correctQ ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700")}>
                    {correctQ ? "CORRECT" : "WRONG"}
                  </span>
                </div>
                <div className="p-3">
                  <p className="text-[13px] leading-relaxed text-foreground">{q.question}</p>
                  {q.options ? (
                    <div className="mt-2 space-y-1">
                      {q.options.map((opt, oi) => {
                        const letter = opt.trim().startsWith("(") ? opt.trim().slice(1, 2) : String.fromCharCode(65 + oi);
                        const isCorrectOpt = q.correctAnswer.includes(`(${letter})`);
                        const isUserOpt = userAns.includes(`(${letter})`);
                        return (
                          <div key={oi} className={cn("flex items-center gap-2 rounded-md border px-2 py-1 text-[12px]", isCorrectOpt ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20" : isUserOpt && !isCorrectOpt ? "border-rose-500 bg-rose-50 dark:bg-rose-950/20" : "border-border")}>
                            <span className={cn("flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-bold", isCorrectOpt ? "bg-emerald-500 text-white" : isUserOpt ? "bg-rose-500 text-white" : "bg-muted")}>
                              {isCorrectOpt ? "✓" : isUserOpt ? "✗" : letter}
                            </span>
                            <span className="flex-1">{opt}</span>
                          </div>
                        );
                      })}
                    </div>
                  ) : null}
                  <div className="mt-2 flex flex-wrap gap-2 text-[11px]">
                    <span className="rounded bg-rose-50 px-2 py-0.5 font-mono text-rose-700 dark:bg-rose-950/30 dark:text-rose-400">Your: {userAns}</span>
                    <span className="rounded bg-emerald-50 px-2 py-0.5 font-mono text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400">Correct: {q.correctAnswer}</span>
                  </div>
                  <div className="mt-2 rounded-lg border border-sky-300/50 bg-sky-50/60 p-2.5 dark:border-sky-800/40 dark:bg-sky-950/20">
                    <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-sky-700 dark:text-sky-400">
                      <Lightbulb className="h-3 w-3" /> Explanation
                    </div>
                    <p className="mt-1 text-[11.5px] leading-relaxed text-foreground/85">{q.explanation}</p>
                    {q.formula ? (
                      <div className="mt-1 rounded bg-violet-50/60 px-2 py-0.5 dark:bg-violet-950/20">
                        <code className="font-mono text-[10px]">{q.formula}</code>
                      </div>
                    ) : null}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    );
  }

  return null;
}
