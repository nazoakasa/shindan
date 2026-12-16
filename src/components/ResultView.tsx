import { useState } from 'react';
import { Check, ChevronDown, ChevronUp, Copy, RotateCcw } from 'lucide-react';
import {
  IDEOLOGY_PROFILES,
  QUIZ_QUESTIONS,
  QuizEvaluation,
  QuizOption,
} from '../data/quizData';
import { EditorialArtwork } from './EditorialArtwork';

interface ResultViewProps {
  evaluation: QuizEvaluation;
  answers: Record<number, QuizOption>;
  onRestart: () => void;
}

export function ResultView({ evaluation, answers, onRestart }: ResultViewProps) {
  const [copied, setCopied] = useState(false);
  const [showLedger, setShowLedger] = useState(false);

  const profile = IDEOLOGY_PROFILES[evaluation.result];
  const oppositeProfile =
    IDEOLOGY_PROFILES[evaluation.result === 'communist' ? 'capitalist' : 'communist'];

  const handleCopyResult = async () => {
    const shareText = `【好きな異性のタイプ診断】\n10の質問からわかった、私の理想の異性のタイプは「${profile.title}」でした！\n（共産主義タイプ ${evaluation.communistRatio}% ／ 資本主義タイプ ${evaluation.capitalistRatio}%）\n${profile.manifestoQuote}`;
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article
      aria-label="診断結果"
      className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-16"
    >
      {/* Verdict Header */}
      <header className="border-b border-[#E6DCDA] pb-10">
        <div className="flex flex-wrap items-center gap-2.5 text-xs tracking-wider text-[#6E5F5C]">
          <span>診断結果</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">全10問完了</span>
          <span aria-hidden="true">·</span>
          <span>{profile.englishTitle}</span>
          {evaluation.decidedByTieBreaker && (
            <>
              <span aria-hidden="true">·</span>
              <span>最後の質問の選択により判定確定</span>
            </>
          )}
        </div>

        <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-medium text-[#6E5F5C]">
              10の質問から導かれた、あなたの好きな異性のタイプは……
            </p>
            <h1
              className="mt-2 font-editorial text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl"
              style={{ color: profile.accentColor }}
            >
              {profile.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#292524] sm:text-lg">
              {profile.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleCopyResult}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#E6DCDA] bg-white px-4 py-2 text-sm font-medium text-[#1F1A18] transition-colors hover:border-[#9F1239] whitespace-nowrap shrink-0"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>結果をコピーしました</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>結果をシェア用にコピー</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onRestart}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#9F1239] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#881337] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>もう一度診断する</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Two-Column Spread */}
      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left: Artwork + Ratio Meter */}
        <div className="lg:col-span-5">
          <EditorialArtwork
            src={profile.imagePath}
            alt={profile.imageAlt}
            caption={profile.imageCaption}
            aspectClass="aspect-[4/3]"
            accentColor={profile.accentColor}
            fallbackTitle={profile.title}
            imageClassName={
              evaluation.result === 'communist'
                ? 'object-contain bg-[#EAE4D9] p-2'
                : 'object-cover'
            }
          />

          {/* Binary Balance Meter */}
          <div className="mt-8 rounded-xl border border-[#E6DCDA] bg-white p-6">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-xs font-medium tracking-wider text-[#6E5F5C]">
                恋愛タイプの傾向バランス
              </h2>
              <span className="font-mono text-xs text-[#6E5F5C] tabular-nums">
                判定スコア {evaluation.totalScore > 0 ? `+${evaluation.totalScore}` : evaluation.totalScore}
              </span>
            </div>

            <div className="mt-4 flex h-3 w-full overflow-hidden rounded-full border border-[#E6DCDA] bg-[#F4ECEA]">
              <div
                className="h-full bg-[#991B1B] transition-[width] duration-300"
                style={{ width: `${evaluation.communistRatio}%` }}
                aria-label={`共産主義タイプ ${evaluation.communistRatio}%`}
              />
              <div
                className="h-full bg-[#1E3A8A] transition-[width] duration-300"
                style={{ width: `${evaluation.capitalistRatio}%` }}
                aria-label={`資本主義タイプ ${evaluation.capitalistRatio}%`}
              />
            </div>

            <div className="mt-3 flex items-center justify-between text-xs">
              <div className="flex flex-col">
                <span className="font-medium text-[#991B1B]">共産主義者</span>
                <span className="font-mono text-base font-medium text-[#1F1A18] tabular-nums">
                  {evaluation.communistRatio}%
                </span>
              </div>
              <div className="flex flex-col text-right">
                <span className="font-medium text-[#1E3A8A]">資本主義者</span>
                <span className="font-mono text-base font-medium text-[#1F1A18] tabular-nums">
                  {evaluation.capitalistRatio}%
                </span>
              </div>
            </div>
          </div>

          {/* 4-Axis Breakdown */}
          <div className="mt-6 rounded-xl border border-[#E6DCDA] bg-white p-6">
            <h2 className="text-xs font-medium tracking-wider text-[#6E5F5C]">
              恋愛項目ごとの判定内訳
            </h2>
            <dl className="mt-4 divide-y divide-[#EFE7E4]">
              {evaluation.axisBreakdown.map((item) => {
                const isComm = item.lean === 'communist';
                return (
                  <div
                    key={item.axis}
                    className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
                  >
                    <dt className="text-sm font-medium text-[#1F1A18]">{item.label}</dt>
                    <dd
                      className="text-sm font-medium"
                      style={{ color: isComm ? '#991B1B' : '#1E3A8A' }}
                    >
                      {isComm ? '共産主義寄り' : '資本主義寄り'}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>

        {/* Right: Narrative Analysis */}
        <div className="lg:col-span-7">
          <blockquote className="border-y border-[#E6DCDA] py-6">
            <p className="font-editorial text-xl italic leading-relaxed text-[#1F1A18] sm:text-2xl">
              {profile.manifestoQuote}
            </p>
          </blockquote>

          <div className="mt-8">
            <p className="text-base leading-[1.85] text-[#292524] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-editorial first-letter:text-5xl first-letter:font-bold first-letter:leading-none first-letter:text-[#1F1A18]">
              {profile.summary}
            </p>
          </div>

          {/* 3 Behavioral Traits */}
          <div className="mt-10 border-t border-[#E6DCDA] pt-8">
            <h2 className="font-editorial text-2xl font-bold text-[#1F1A18]">
              あなたの恋愛における三つの傾向
            </h2>
            <div className="mt-6 divide-y divide-[#EFE7E4] border-y border-[#EFE7E4]">
              {profile.traits.map((trait, idx) => (
                <div key={trait.heading} className="py-5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-[#8C7A76] tabular-nums">
                      0{idx + 1}.
                    </span>
                    <h3 className="font-editorial text-lg font-bold text-[#1F1A18]">
                      {trait.heading}
                    </h3>
                  </div>
                  <p className="mt-2 pl-7 text-sm leading-relaxed text-[#44403C]">
                    {trait.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Ideal Partner / Pitfall / Cross-Ideology Note */}
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-[#E6DCDA] bg-white p-6">
              <h3 className="font-editorial text-lg font-bold text-[#1F1A18]">
                相性抜群なパートナー像
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#44403C]">
                {profile.idealPartner}
              </p>
            </div>
            <div className="rounded-xl border border-[#E6DCDA] bg-white p-6">
              <h3 className="font-editorial text-lg font-bold text-[#1F1A18]">
                気をつけたい恋愛の癖
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#44403C]">
                {profile.pitfall}
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-[#E6DCDA] bg-[#F4ECEA] p-6">
            <p className="text-xs font-medium tracking-wider text-[#6E5F5C]">
              真逆のタイプと恋に落ちたら · 対極：{oppositeProfile.title}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#292524]">
              {profile.prescription}
            </p>
          </div>
        </div>
      </div>

      {/* Expandable 10-Question Answer Ledger */}
      <section className="mt-14 border-t border-[#E6DCDA] pt-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-editorial text-2xl font-bold text-[#1F1A18]">
              なぜこの結果になったのか？
            </h2>
            <p className="mt-1 text-sm text-[#6E5F5C]">
              先ほど選んだ10の回答がどのように「共産主義者」または「資本主義者」へ結びついたか振り返れます。
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowLedger((prev) => !prev)}
            aria-expanded={showLedger}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#E6DCDA] bg-white px-4 py-2 text-sm font-medium text-[#1F1A18] transition-colors hover:border-[#9F1239] whitespace-nowrap shrink-0"
          >
            <span>{showLedger ? '回答の振り返りを閉じる' : '全10問の回答と判定根拠を見る'}</span>
            {showLedger ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        {showLedger && (
          <div className="mt-6 overflow-x-auto rounded-xl border border-[#E6DCDA] bg-white">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E6DCDA] bg-[#F4ECEA] text-xs text-[#6E5F5C]">
                  <th className="px-4 py-3 font-medium">番号</th>
                  <th className="px-4 py-3 font-medium">テーマ</th>
                  <th className="px-4 py-3 font-medium">質問とあなたの回答</th>
                  <th className="px-4 py-3 font-medium text-right whitespace-nowrap">判定傾向</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE7E4]">
                {QUIZ_QUESTIONS.map((q) => {
                  const ans = answers[q.id];
                  const isComm = ans?.leaning === 'communist';
                  return (
                    <tr key={q.id} className="align-top">
                      <td className="px-4 py-4 font-mono text-xs text-[#6E5F5C] tabular-nums">
                        {String(q.id).padStart(2, '0')}
                      </td>
                      <td className="px-4 py-4 text-xs text-[#6E5F5C] whitespace-nowrap">
                        {q.axisLabel}
                      </td>
                      <td className="px-4 py-4">
                        <p className="font-medium text-[#1F1A18]">{q.prompt}</p>
                        {ans && (
                          <p className="mt-1 text-xs text-[#44403C]">
                            あなたの選択：{ans.label}
                            <span className="text-[#6E5F5C]"> — {ans.subnote}</span>
                          </p>
                        )}
                      </td>
                      <td
                        className="px-4 py-4 text-right text-xs font-medium whitespace-nowrap"
                        style={{ color: isComm ? '#991B1B' : '#1E3A8A' }}
                      >
                        {isComm ? '共産主義' : '資本主義'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </article>
  );
}
