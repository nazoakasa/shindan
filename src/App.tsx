import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import heroRomanceImg from './assets/images/hero_normal_romance_1796726828797.jpg';
import {
  QUIZ_QUESTIONS,
  QuizOption,
  evaluateQuiz,
} from './data/quizData';
import { EditorialArtwork } from './components/EditorialArtwork';
import { QuizFlow } from './components/QuizFlow';
import { ResultView } from './components/ResultView';

type AppStage = 'intro' | 'quiz' | 'result';

export default function App() {
  const [stage, setStage] = useState<AppStage>('intro');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, QuizOption>>({});

  const evaluation = useMemo(() => evaluateQuiz(answers), [answers]);

  const handleStartQuiz = () => {
    setAnswers({});
    setCurrentIndex(0);
    setStage('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReturnIntro = (anchorId?: string) => {
    setStage('intro');
    if (anchorId) {
      window.setTimeout(() => {
        const el = document.getElementById(anchorId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectOption = (questionId: number, option: QuizOption) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: option,
    }));

    const qIdx = QUIZ_QUESTIONS.findIndex((q) => q.id === questionId);
    if (qIdx >= 0 && qIdx < QUIZ_QUESTIONS.length - 1) {
      window.setTimeout(() => {
        setCurrentIndex((curr) => (curr === qIdx ? qIdx + 1 : curr));
      }, 180);
    }
  };

  const handleFinishQuiz = () => {
    if (Object.keys(answers).length === QUIZ_QUESTIONS.length) {
      setStage('result');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F5] text-[#1F1A18] flex flex-col">
      {/* Clean 3-Zone Top Bar Contract */}
      <header className="border-b border-[#E6DCDA] bg-[#FAF7F5]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-4 sm:px-6">
          {/* Zone 1: Single text wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleReturnIntro();
            }}
            className="font-editorial text-lg font-bold tracking-tight text-[#1F1A18] whitespace-nowrap shrink-0"
          >
            好きな異性のタイプ診断
          </a>

          {/* Zone 2: 4 single-line navigation links */}
          <nav
            aria-label="主要ナビゲーション"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#6E5F5C]"
          >
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                handleReturnIntro('about');
              }}
              className="underline-offset-4 transition-colors hover:text-[#1F1A18] hover:underline whitespace-nowrap shrink-0"
            >
              この診断について
            </a>
            <a
              href="#insights"
              onClick={(e) => {
                e.preventDefault();
                handleReturnIntro('insights');
              }}
              className="underline-offset-4 transition-colors hover:text-[#1F1A18] hover:underline whitespace-nowrap shrink-0"
            >
              わかること
            </a>
            <a
              href="#questions-preview"
              onClick={(e) => {
                e.preventDefault();
                handleReturnIntro('questions-preview');
              }}
              className="underline-offset-4 transition-colors hover:text-[#1F1A18] hover:underline whitespace-nowrap shrink-0"
            >
              10の質問
            </a>
            <a
              href="#guide"
              onClick={(e) => {
                e.preventDefault();
                handleReturnIntro('guide');
              }}
              className="underline-offset-4 transition-colors hover:text-[#1F1A18] hover:underline whitespace-nowrap shrink-0"
            >
              診断のポイント
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleStartQuiz}
              className="min-h-[40px] rounded-lg bg-[#9F1239] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#881337] whitespace-nowrap shrink-0"
            >
              {stage === 'intro' ? '診断をはじめる' : '最初からやり直す'}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {stage === 'intro' && (
          <>
            {/* Hero Two-Column Romance Editorial Split */}
            <section className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 lg:pt-16 lg:pb-16">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
                <div className="flex flex-col justify-between lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs tracking-wider text-[#6E5F5C]">
                      <span>恋愛パーソナリティ診断</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">全10問</span>
                      <span aria-hidden="true">·</span>
                      <span>所要時間 約2分</span>
                    </div>

                    <h1 className="mt-5 font-editorial text-4xl font-bold leading-[1.22] tracking-tight text-[#1F1A18] sm:text-5xl lg:text-[3.15rem]">
                      あなたが本当に惹かれる
                      <br />
                      「理想の異性のタイプ」を
                      <br />
                      10の質問で診断。
                    </h1>

                    <p className="mt-6 max-w-xl text-base leading-relaxed text-[#44403C]">
                      デートの会計や記念日の贈り物、休日の距離感からピンチのときの支え方まで。
                      日常の何気ない恋愛シチュエーションに直感で答えるだけで、あなたが心の奥で求めている理想のパートナー像がはっきりと見えてきます。
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={handleStartQuiz}
                      className="inline-flex min-h-[46px] items-center gap-2.5 rounded-lg bg-[#9F1239] px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-[#881337] whitespace-nowrap shrink-0"
                    >
                      <span>診断をはじめる</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <a
                      href="#insights"
                      className="inline-flex min-h-[46px] items-center rounded-lg border border-[#E6DCDA] bg-white px-5 py-3 text-sm font-medium text-[#1F1A18] transition-colors hover:border-[#9F1239] whitespace-nowrap shrink-0"
                    >
                      この診断でわかること
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col">
                  <div className="flex-1 flex flex-col">
                    <EditorialArtwork
                      src={heroRomanceImg}
                      alt="柔らかな日差しが差し込むカフェのテーブルに置かれた2つのラテと淡いバラの花束"
                      caption="ふとしたデートの選択に、あなたの理想の恋愛観が表れます"
                      aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
                      accentColor="#9F1239"
                      fallbackTitle="好きな異性のタイプ診断"
                    />
                  </div>
                </div>
              </div>

              {/* Clean Summary Strip */}
              <dl className="mt-12 grid grid-cols-2 border-y border-[#E6DCDA] bg-white sm:grid-cols-4">
                <div className="border-b border-r border-[#E6DCDA] p-5 sm:border-b-0">
                  <dt className="text-xs text-[#6E5F5C]">質問数</dt>
                  <dd className="mt-1 font-mono text-2xl font-medium text-[#1F1A18] tabular-nums">
                    10問
                  </dd>
                </div>
                <div className="border-b border-[#E6DCDA] p-5 sm:border-b-0 sm:border-r">
                  <dt className="text-xs text-[#6E5F5C]">所要時間</dt>
                  <dd className="mt-1 font-mono text-2xl font-medium text-[#1F1A18] tabular-nums">
                    約2分
                  </dd>
                </div>
                <div className="border-r border-[#E6DCDA] p-5">
                  <dt className="text-xs text-[#6E5F5C]">チェック領域</dt>
                  <dd className="mt-1 font-mono text-2xl font-medium text-[#1F1A18] tabular-nums">
                    4項目
                  </dd>
                </div>
                <div className="p-5">
                  <dt className="text-xs text-[#6E5F5C]">回答形式</dt>
                  <dd className="mt-1 font-editorial text-2xl font-bold text-[#1F1A18]">
                    4択直感
                  </dd>
                </div>
              </dl>
            </section>

            {/* About Section */}
            <section
              id="about"
              className="border-t border-[#E6DCDA] bg-[#F4ECEA]/60 py-14 lg:py-20"
            >
              <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <p className="text-xs tracking-wider text-[#9F1239]">01. この診断について</p>
                    <h2 className="mt-2 font-editorial text-3xl font-bold text-[#1F1A18]">
                      「優しい人」のその先にある、本当の本音。
                    </h2>
                  </div>
                  <div className="lg:col-span-8">
                    <p className="max-w-2xl text-base leading-[1.85] text-[#292524]">
                      「どんな異性がタイプ？」と聞かれたとき、多くの人は「優しい人」「一緒にいて楽しい人」と答えます。でも実際に恋に落ちる瞬間や、長く付き合えるかどうかを分けるのは、お金の使い方・距離感・休日の過ごし方・ピンチの乗り越え方といった日々の感覚の一致です。10の身近な場面を通じて、あなたが無意識に惹かれているパートナーの本質を読み解きます。
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* What You Will Discover (Completely Natural Romance Quiz Framing) */}
            <section id="insights" className="border-t border-[#E6DCDA] py-14 lg:py-20">
              <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E6DCDA] pb-6">
                  <div>
                    <p className="text-xs tracking-wider text-[#9F1239]">02. わかること</p>
                    <h2 className="mt-2 font-editorial text-3xl font-bold text-[#1F1A18]">
                      診断結果でお伝えする3つのポイント
                    </h2>
                  </div>
                  <p className="text-sm text-[#6E5F5C]">
                    相性の良い相手の特徴から恋の落とし穴まで詳しく解説します。
                  </p>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
                  <div className="rounded-xl border border-[#E6DCDA] bg-white p-7">
                    <p className="font-mono text-xs text-[#9F1239] tabular-nums">01</p>
                    <h3 className="mt-3 font-editorial text-xl font-bold text-[#1F1A18]">
                      惹かれやすい愛情表現
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#44403C]">
                      スマートなエスコートにときめくのか、飾らない心のこもった寄り添いに安心するのか。あなたの心が動くポイントを整理します。
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#E6DCDA] bg-white p-7">
                    <p className="font-mono text-xs text-[#9F1239] tabular-nums">02</p>
                    <h3 className="mt-3 font-editorial text-xl font-bold text-[#1F1A18]">
                      心地よい2人の距離感
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#44403C]">
                      お互いに自立した大人の関係が向いているのか、何でも分かち合う一体感のある関係が理想なのかを見極めます。
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#E6DCDA] bg-white p-7">
                    <p className="font-mono text-xs text-[#9F1239] tabular-nums">03</p>
                    <h3 className="mt-3 font-editorial text-xl font-bold text-[#1F1A18]">
                      相性の良い恋人像と注意点
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#44403C]">
                      これから出会う理想のタイプの特徴と、価値観が違う相手を好きになったときの歩み寄りのヒントをお届けします。
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* 10 Questions Preview & Guide */}
            <section
              id="guide"
              className="border-t border-[#E6DCDA] bg-[#F4ECEA]/60 py-14 lg:py-20"
            >
              <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <p className="text-xs tracking-wider text-[#9F1239]">03. 診断のポイント</p>
                    <h2 className="mt-2 font-editorial text-3xl font-bold text-[#1F1A18]">
                      迷ったら、直感で選ぶのがおすすめです
                    </h2>
                    <p className="mt-4 text-sm leading-relaxed text-[#44403C]">
                      「世間的に良さそう」「格好がつきそう」という基準ではなく、実際に恋人とその場面にいたら思わず笑顔になりそうな選択肢を直感で選んでみてください。全10問に答え終わると、あなたの回答バランスから導き出された最終タイプが判定されます。
                    </p>
                  </div>

                  <div id="questions-preview" className="lg:col-span-7">
                    <div className="rounded-xl border border-[#E6DCDA] bg-white p-6 sm:p-8">
                      <div className="flex items-center justify-between border-b border-[#EFE7E4] pb-4">
                        <h3 className="font-editorial text-xl font-bold text-[#1F1A18]">
                          診断で聞かれる10の質問
                        </h3>
                        <span className="font-mono text-xs text-[#6E5F5C] tabular-nums">
                          Q01 — Q10
                        </span>
                      </div>
                      <ol className="mt-4 divide-y divide-[#EFE7E4]">
                        {QUIZ_QUESTIONS.map((q) => (
                          <li
                            key={q.id}
                            className="flex items-baseline justify-between gap-4 py-2.5 text-sm"
                          >
                            <div className="flex items-baseline gap-3">
                              <span className="font-mono text-xs text-[#9F1239] tabular-nums">
                                {String(q.id).padStart(2, '0')}
                              </span>
                              <span className="text-[#1F1A18]">{q.prompt}</span>
                            </div>
                            <span className="hidden sm:inline text-xs text-[#6E5F5C] whitespace-nowrap shrink-0">
                              {q.axisLabel}
                            </span>
                          </li>
                        ))}
                      </ol>

                      <div className="mt-6 flex justify-end border-t border-[#EFE7E4] pt-5">
                        <button
                          type="button"
                          onClick={handleStartQuiz}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#9F1239] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#881337] whitespace-nowrap shrink-0"
                        >
                          <span>10の質問に答える</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {stage === 'quiz' && (
          <QuizFlow
            currentIndex={currentIndex}
            answers={answers}
            onSelectOption={handleSelectOption}
            onGoToQuestion={(idx) => setCurrentIndex(idx)}
            onFinish={handleFinishQuiz}
            onAbort={() => handleReturnIntro()}
          />
        )}

        {stage === 'result' && (
          <ResultView
            evaluation={evaluation}
            answers={answers}
            onRestart={handleStartQuiz}
          />
        )}
      </main>

      <footer className="border-t border-[#E6DCDA] bg-[#FAF7F5] py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 text-xs text-[#6E5F5C] sm:px-6">
          <span className="font-editorial text-sm font-medium text-[#1F1A18]">
            好きな異性のタイプ診断
          </span>
          <span>
            全10問 · 理想のパートナー像チェック
          </span>
        </div>
      </footer>
    </div>
  );
}
