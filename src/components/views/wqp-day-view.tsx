
          ? "border-emerald-500/45"
          : status === "redo"
            ? "border-amber-500/55"
            : "border-border"
      )}
    >
      {/* header strip */}
      <div className="flex flex-wrap items-center gap-2 border-b border-border bg-muted/40 px-3 py-2">
        <span className="text-[10px] font-black tabular-nums text-muted-foreground">
          #{index}
        </span>
        <Badge
          className={cn(
            "h-5 text-[10px] font-bold capitalize",
            DIFF_TONE[q.difficulty]
          )}
        >
          {q.difficulty}
        </Badge>
        <Badge
          variant="outline"
          className="h-5 max-w-[240px] truncate text-[10px] text-muted-foreground"
        >
          {q.subtopic}
        </Badge>
        {q.kind === "pyq" ? (
          <Badge className="h-5 bg-rose-500 text-[9px] font-bold text-white">
            PYQ {q.year ?? ""}
            {q.qNumber ? ` · ${q.qNumber}` : ""}
          </Badge>
        ) : (
          <Badge className="h-5 bg-amber-500 text-[9px] font-bold text-white">
            EXAMPLE
          </Badge>
        )}
        {q.marks ? (
          <Badge variant="outline" className="h-5 text-[9px] tabular-nums">
            {q.marks}m
          </Badge>
        ) : null}
        <span className="ml-auto flex items-center gap-1.5">
          {status === "got" ? (
            <Badge className="h-5 gap-1 bg-emerald-600 text-[9px] font-bold text-white">
              <CheckCircle2 className="h-3 w-3" /> Got it
            </Badge>
          ) : status === "redo" ? (
            <Badge className="h-5 gap-1 bg-amber-500 text-[9px] font-bold text-white">
              <RotateCcw className="h-3 w-3" /> Redo queued
            </Badge>
          ) : null}
        </span>
      </div>

      {/* question */}
      <div className="space-y-2.5 p-3 sm:p-4">
        <p className="whitespace-pre-wrap text-[13.5px] leading-relaxed text-foreground">
          {q.question}
        </p>

        {/* reveal 1 — formulas */}
        <Collapsible
          open={open.formulas}
          onOpenChange={(v) => setOpen((o) => ({ ...o, formulas: v }))}
        >
          <CollapsibleTrigger
            className="group flex min-h-11 w-full items-center gap-2 rounded-lg border border-teal-500/35 bg-teal-50/40 px-3 text-left text-[12px] font-bold text-teal-700 transition-colors hover:bg-teal-50/80 dark:border-teal-800/40 dark:bg-teal-950/15 dark:text-teal-400 dark:hover:bg-teal-950/25"
            aria-label={`Reveal formulas for drill ${index}`}
          >
            <Sigma className="h-4 w-4 shrink-0" />
            Formulas
            <ChevronDown className="ml-auto h-4 w-4 shrink-0 transition-transform group-data-[state=open]:rotate-180" />
          </CollapsibleTrigger>
          <CollapsibleContent>
            <div className="space-y-2 rounded-lg border border-teal-500/25 bg-teal-50/30 p-2.5 dark:border-teal-900/40 dark:bg-teal-950/10">
              {q.formulas.map((f, i) => (
                <div key={i}>
                  <div className="text-[11px] font-bold text-teal-700 dark:text-teal-400">
                    {f.name}
                  </div>
                  <div className="mt-0.5 break-words rounded bg-background/80 px-2 py-1.5 font-mono text-[12px] leading-relaxed text-foreground">
                    {f.expression}
                  </div>
                  {f.note ? (
                    <div className="mt-1 text-[10.5px] text-muted-foreground">
                      {f.note}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </CollapsibleContent>
        </Collapsible>

        {/* reveal 2 — symbols & units */}
        <Collapsible
          open={open.symbols}
          onOpenChange={(v) => setOpen((o) => ({ ...o, symbols: v }))}
        >
          <CollapsibleTrigger
            className="group flex min-h-11 w-full items-center gap-2 rounded-lg border border-border bg-muted/30 px-3 text-left text-[12px] font-bold text-foreground/80 transition-colors hover:bg-muted/60"
            aria-label={`Reveal symbols and units for drill ${index}`}
          >
            <Table2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            Symbols &amp; Units
            <ChevronDown className="ml-auto h-4 w-4 shrink-0 transition-transform group-data-[state=open]:rotate-180" />
          </CollapsibleTrigger>
          <CollapsibleContent>
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-[11.5px]">
                <thead className="bg-muted/40 text-[9.5px] uppercase tracking-wide text-muted-foreground">
                  <tr>
                    <th className="px-2 py-1.5 text-left font-semibold">
                      Symbol
                    </th>
                    <th className="px-2 py-1.5 text-left font-semibold">
                      Meaning
                    </th>
                    <th className="px-2 py-1.5 text-left font-semibold">
                      Unit
                    </th>
                    <th className="px-2 py-1.5 text-left font-semibold">
                      Value
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {q.symbols.map((s, i) => (
                    <tr key={i} className="bg-background/60">
                      <td className="whitespace-nowrap px-2 py-1.5 font-mono font-bold text-teal-700 dark:text-teal-400">
                        {s.symbol}
                      </td>
                      <td className="px-2 py-1.5 text-foreground/85">{s.name}</td>
                      <td className="whitespace-nowrap px-2 py-1.5 font-mono text-[11px] text-muted-foreground">
                        {s.unit}
                      </td>
                      <td className="whitespace-nowrap px-2 py-1.5 font-mono text-[11px] text-emerald-700 dark:text-emerald-400">
                        {s.value ?? "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CollapsibleContent>
        </Collapsible>

        {/* reveal 3 — solution + answer + tip */}
        <Collapsible
          open={open.solution}
          onOpenChange={(v) => setOpen((o) => ({ ...o, solution: v }))}
        >
          <CollapsibleTrigger
            className="group flex min-h-11 w-full items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-50/40 px-3 text-left text-[12px] font-bold text-emerald-700 transition-colors hover:bg-emerald-50/80 dark:border-emerald-800/40 dark:bg-emerald-950/15 dark:text-emerald-400 dark:hover:bg-emerald-950/25"
            aria-label={`Reveal the step-by-step solution for drill ${index}`}
          >
            <Calculator className="h-4 w-4 shrink-0" />
            Step-by-step Solution + Answer
            <ChevronDown className="ml-auto h-4 w-4 shrink-0 transition-transform group-data-[state=open]:rotate-180" />
          </CollapsibleTrigger>
          <CollapsibleContent>
            <div className="rounded-lg border border-emerald-500/35 bg-emerald-50/60 p-3 dark:border-emerald-900/40 dark:bg-emerald-950/15">
              <ol className="space-y-1.5 text-[12.5px] leading-relaxed text-foreground/90">
                {q.steps.map((s, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-[9px] font-bold text-white">
                      {i + 1}
                    </span>
                    <span className="whitespace-pre-wrap">{s}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-2.5 flex flex-wrap items-center gap-2 rounded-md border border-emerald-500/50 bg-emerald-100/70 px-2.5 py-1.5 dark:bg-emerald-900/30">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
                <span className="text-[10px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                  Answer:
                </span>
                <span className="font-mono text-[13px] font-bold text-foreground">
                  {q.answer}
                </span>
              </div>
              {q.tip ? (
                <div className="mt-2 flex gap-1.5 text-[11.5px] leading-relaxed text-foreground/80">
                  <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
                  <span>
                    <strong className="font-semibold">Tip:</strong> {q.tip}
                  </span>
                </div>
              ) : null}

              {open.solution ? (
                <div className="mt-3 flex flex-wrap gap-2 border-t border-emerald-500/25 pt-3">
                  <Button
                    size="sm"
                    onClick={() => onMark("got")}
                    className="h-11 gap-1.5 bg-emerald-600 font-bold hover:bg-emerald-700"
                    aria-label={`Mark drill ${index} as got`}
                  >
                    <CheckCircle2 className="h-4 w-4" /> Got it ✓
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onMark("redo")}
                    className="h-11 gap-1.5 border-amber-500/50 font-bold text-amber-700 hover:bg-amber-50 dark:text-amber-400 dark:hover:bg-amber-950/20"
                    aria-label={`Queue drill ${index} for redo`}
                  >
                    <RotateCcw className="h-4 w-4" /> Need to redo
                  </Button>
                </div>
              ) : null}
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </div>
  );
}

/** PYQ gauntlet card — interactive MCQ/MSQ/NAT answering with instant feedback. */
function WQPPYQCard({
  q,
  num,
  done,
  onAnswered,
  recordQuestionEvent,
}: {
  q: UnifiedQuestion;
  num: number;
  done: boolean;
  onAnswered: (id: string) => void;
  recordQuestionEvent: (e: { questionId: string } & AnswerRecord) => void;
}) {
  const [answer, setAnswer] = React.useState("");
  const [checked, setChecked] = React.useState(false);
  const [result, setResult] = React.useState(false);
  const shownAtRef = React.useRef<number>(Date.now());

  React.useEffect(() => {
    shownAtRef.current = Date.now();
  }, [q.id]);

  const toggleMsq = (letter: string) => {
    const parts = answer
      ? answer
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      : [];
    const has = parts.includes(`(${letter})`);
    const next = has
      ? parts.filter((p) => p !== `(${letter})`)
      : [...parts, `(${letter})`];
    next.sort();
    setAnswer(next.join(", "));
  };

  const doCheck = () => {
    if (!answer.trim() || checked) return;
    const correct = isAnswerCorrect(q, answer);
    const shownAt = shownAtRef.current;
    const answeredAt = Date.now();
    const event = {
      questionId: q.id,
      topicId: q.topicId,
      subjectId: q.subjectId,
      moduleId: q.moduleId,
      source: q.source,
      difficulty: q.difficulty,
      correct,
      chosenAnswer: answer,
      shownAt: new Date(shownAt).toISOString(),
      answeredAt: new Date(answeredAt).toISOString(),
      durationMs: Math.max(0, answeredAt - shownAt),
      timeBoxSec: BENCH_SEC[q.difficulty] ?? 60,
      marks: q.marks,
    };
    recordQuestionEvent(event);
    logAnswerEvent(event); // durable raw log (fire-and-forget)
    setResult(correct);
    setChecked(true);
    onAnswered(q.id);
  };

  const retry = () => {
    setAnswer("");
    setChecked(false);
    setResult(false);
    shownAtRef.current = Date.now();
  };

  const isMulti = q.format === "msq" || q.format === "true_false";

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border bg-background shadow-sm transition-shadow hover:shadow-md",
        checked
          ? result
            ? "border-emerald-500/45"
            : "border-rose-500/45"
          : "border-border"
      )}
    >
      {/* header strip — GATE realism */}
      <div className="flex flex-wrap items-center gap-2 border-b border-border bg-muted/40 px-3 py-2">
        <Badge className="h-5 bg-rose-500 text-[9.5px] font-bold text-white">
          GATE {q.year ?? ""}
        </Badge>
        {q.qNumber ? (
          <Badge variant="secondary" className="h-5 text-[10px] font-semibold">
            {q.qNumber}
          </Badge>
        ) : null}
        <Badge variant="outline" className="h-5 text-[9.5px] tabular-nums">
          {q.marks}m
        </Badge>
        <Badge variant="outline" className="h-5 text-[9.5px] font-bold">
          {FORMAT_LABEL[q.format] ?? q.format}
        </Badge>
        <span className="text-[10px] font-black tabular-nums text-muted-foreground">
          #{num}
        </span>
        {done ? (
          <Badge className="ml-auto h-5 gap-1 bg-emerald-600 text-[9px] font-bold text-white">
            <CheckCircle2 className="h-3 w-3" /> answered
          </Badge>
        ) : null}
      </div>

      <div className="space-y-3 p-3 sm:p-4">
        <p className="whitespace-pre-wrap text-[13.5px] leading-relaxed text-foreground">
          {q.question}
        </p>

        {/* answer area */}
        {q.options ? (
          <div className="space-y-2" role={isMulti ? "group" : "radiogroup"} aria-label="Answer options">
            {q.options.map((opt, i) => {
              const letter = optionLetter(opt, i);
              const isSelected = answer.includes(`(${letter})`);
              const isCorrectOpt = q.correctAnswer.includes(`(${letter})`);
              return (
                <button
                  key={i}
                  type="button"
                  disabled={checked}
                  onClick={() => {
                    if (isMulti) toggleMsq(letter);
                    else setAnswer(`(${letter})`);
                  }}
                  className={cn(
                    "flex min-h-11 w-full items-start gap-2.5 rounded-lg border-2 p-2.5 text-left text-[12.5px] leading-relaxed transition-all",
                    checked
                      ? isCorrectOpt
                        ? "border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/25"
                        : isSelected
                          ? "border-rose-500 bg-rose-50/70 dark:bg-rose-950/25"
                          : "border-border opacity-70"
                      : isSelected
                        ? "border-emerald-500 bg-emerald-50/60 dark:bg-emerald-950/20"
                        : "border-border hover:border-emerald-400/70 hover:bg-emerald-50/30 dark:hover:bg-emerald-950/10"
                  )}
                  aria-label={`Option ${letter}`}
                >
                  <span
                    className={cn(
                      "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold",
                      checked && isCorrectOpt
                        ? "bg-emerald-500 text-white"
                        : checked && isSelected
                          ? "bg-rose-500 text-white"
                          : isSelected
                            ? "bg-emerald-500 text-white"
                            : "bg-muted text-foreground/70"
                    )}
                  >
                    {checked && isCorrectOpt ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : checked && isSelected ? (
                      <XCircle className="h-3.5 w-3.5" />
                    ) : (
                      letter
                    )}
                  </span>
                  <span className="min-w-0 flex-1">{opt}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex gap-2">
            <Input
              value={answer}
              disabled={checked}
              onChange={(e) => setAnswer(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") doCheck();
              }}
              inputMode="decimal"
              placeholder="Enter your answer (numbers only)…"
              aria-label="Numeric answer input"
              className="h-11 flex-1 font-mono text-sm"
            />
          </div>
        )}

        {/* check / retry */}
        {!checked ? (
          <Button
            onClick={doCheck}
            disabled={!answer.trim()}
            className="h-11 w-full gap-1.5 bg-emerald-600 font-bold hover:bg-emerald-700 sm:w-auto sm:px-6"
            aria-label="Check answer"
          >
            <CheckCircle2 className="h-4 w-4" /> Check answer
          </Button>
        ) : (
          <div className="space-y-2.5">
            <div
              className={cn(
                "flex flex-wrap items-center gap-2 rounded-lg border px-3 py-2.5 text-[12px] font-bold",
                result
                  ? "border-emerald-500/50 bg-emerald-50/70 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400"
                  : "border-rose-500/50 bg-rose-50/70 text-rose-700 dark:bg-rose-950/20 dark:text-rose-400"
              )}
              role="status"
            >
              {result ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              ) : (
                <XCircle className="h-4 w-4 shrink-0" />
              )}
              {result
                ? "Correct — well done"
                : `Incorrect — correct answer: ${q.correctAnswer}`}
            </div>

            <div className="rounded-lg border border-teal-500/40 bg-teal-50/50 p-3 dark:border-teal-900/40 dark:bg-teal-950/15">
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-teal-700 dark:text-teal-400">
                <Lightbulb className="h-3.5 w-3.5" /> Explanation
              </div>
              <p className="mt-1 text-[12px] leading-relaxed text-foreground/85">
                {q.explanation}
              </p>
            </div>

            <Button
              variant="ghost"
              size="sm"
              onClick={retry}
              className="h-9 gap-1.5 text-[11.5px] text-muted-foreground"
              aria-label="Clear answer and retry this question"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Retry with a fresh attempt
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
