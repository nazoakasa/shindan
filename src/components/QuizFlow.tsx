import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { QUIZ_QUESTIONS, QuizOption } from '../data/quizData';

interface QuizFlowProps {
  currentIndex: number;
  answers: Record<number, QuizOption>;
  onSelectOption: (questionId: number, option: QuizOption) => void;
  onGoToQuestion: (index: number) => void;
  onFinish: () => void;
  onAbort: () => void;
}

const OPTION_INDEX_LABELS = ['A', 'B', 'C', 'D'];

export function QuizFlow({
  currentIndex,
  answers,
  onSelectOption,
  onGoToQuestion,
  onFinish,
  onAbort,
}: QuizFlowProps) {
  const question = QUIZ_QUESTIONS[currentIndex];
  const selectedOption = answers[question.id];
  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === QUIZ_QUESTIONS.length;
  const isLastQuestion = currentIndex === QUIZ_QUESTIONS.length - 1;
  const progressPercent = ((currentIndex + 1) / QUIZ_QUESTIONS.length) * 100;

  return (
    <section
      aria-label="恋愛タイプ診断の質問"
      className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-16"
    >
      {/* Top progress header */}
      <div className="mb-8 border-b border-[#E6DCDA] pb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-xs tracking-wider text-[#6E5F5C]">
            <span className="font-mono font-medium text-[#9F1239] tabular-nums">
              質問 {String(currentIndex + 1).padStart(2, '0')} / {QUIZ_QUESTIONS.length}
            </span>
            <span aria-hidden="true">·</span>
            <span>テーマ：{question.axisLabel}</span>
          </div>
          <button
            type="button"
            onClick={onAbort}
            className="text-xs text-[#6E5F5C] underline-offset-4 transition-colors hover:text-[#1F1A18] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9F1239] whitespace-nowrap shrink-0"
          >
            トップへ戻る
          </button>
        </div>

        {/* Hairline progress bar */}
        <div
          className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#EFE7E4]"
          role="progressbar"
          aria-valuenow={currentIndex + 1}
          aria-valuemin={1}
          aria-valuemax={QUIZ_QUESTIONS.length}
          aria-label="診断の進行状況"
        >
          <div
            className="h-full rounded-full bg-[#9F1239] transition-[width] duration-200 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Step index jump bar */}
        <div className="mt-4 grid grid-cols-10 gap-1.5" aria-label="質問一覧">
          {QUIZ_QUESTIONS.map((q, idx) => {
            const isCurrent = idx === currentIndex;
            const isAnswered = Boolean(answers[q.id]);
            const canJump = isAnswered || idx <= answeredCount;
            return (
              <button
                key={q.id}
                type="button"
                disabled={!canJump}
                onClick={() => canJump && onGoToQuestion(idx)}
                aria-label={`質問${q.id}へ`}
                aria-current={isCurrent ? 'step' : undefined}
                className={`h-8 rounded-md font-mono text-xs tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9F1239] ${
                  isCurrent
                    ? 'border border-[#9F1239] bg-[#9F1239] font-medium text-white'
                    : isAnswered
                      ? 'border border-[#E6DCDA] bg-white text-[#1F1A18] hover:border-[#9F1239]'
                      : 'border border-[#EFE7E4] bg-[#F4ECEA]/60 text-[#B4A7A4] cursor-not-allowed'
                }`}
              >
                {String(q.id).padStart(2, '0')}
              </button>
            );
          })}
        </div>
      </div>

      {/* Question card */}
      <div className="rounded-xl border border-[#E6DCDA] bg-white p-6 shadow-xs sm:p-10">
        <h2 className="font-editorial text-2xl font-bold leading-snug text-[#1F1A18] sm:text-3xl">
          {question.prompt}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#6E5F5C]">
          {question.context}
        </p>

        {/* Options list */}
        <div className="mt-8 flex flex-col gap-3" role="radiogroup" aria-label={question.prompt}>
          {question.options.map((option, optionIdx) => {
            const isSelected = selectedOption?.id === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelectOption(question.id, option)}
                className={`group flex w-full items-start gap-4 rounded-lg border p-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9F1239] sm:p-5 ${
                  isSelected
                    ? 'border-[#9F1239] bg-[#FDF2F4]'
                    : 'border-[#E6DCDA] bg-[#FAF7F5]/60 hover:border-[#C9A3AB] hover:bg-[#FDF2F4]/50'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-medium transition-colors ${
                    isSelected
                      ? 'border-[#9F1239] bg-[#9F1239] text-white'
                      : 'border-[#E6DCDA] bg-white text-[#6E5F5C] group-hover:border-[#9F1239] group-hover:text-[#9F1239]'
                  }`}
                >
                  {isSelected ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : OPTION_INDEX_LABELS[optionIdx]}
                </span>
                <span className="flex-1 text-base font-medium leading-relaxed text-[#1F1A18]">
                  {option.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Navigation footer */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#EFE7E4] pt-6">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => onGoToQuestion(currentIndex - 1)}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#E6DCDA] bg-white px-4 py-2 text-sm font-medium text-[#1F1A18] transition-colors hover:border-[#9F1239] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>前の質問へ</span>
          </button>

          {isLastQuestion ? (
            <button
              type="button"
              disabled={!allAnswered}
              onClick={onFinish}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#9F1239] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#881337] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
            >
              <span>診断結果を見る</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              disabled={!selectedOption}
              onClick={() => onGoToQuestion(currentIndex + 1)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#9F1239] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#881337] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
            >
              <span>次の質問へ</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
