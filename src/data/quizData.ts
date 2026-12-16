import communistArt from '../assets/images/result_communist_1796726651253.jpg';
import capitalistArt from '../assets/images/result_capitalist_1796726650240.jpg';

export type IdeologyType = 'communist' | 'capitalist';

export type AxisKey = 'distribution' | 'market' | 'ownership' | 'solidarity';

export interface QuizOption {
  id: string;
  label: string;
  subnote: string;
  score: -2 | -1 | 1 | 2;
  leaning: IdeologyType;
}

export interface QuizQuestion {
  id: number;
  axis: AxisKey;
  axisLabel: string;
  prompt: string;
  context: string;
  options: QuizOption[];
}

export interface IdeologyProfile {
  type: IdeologyType;
  title: string;
  englishTitle: string;
  tagline: string;
  manifestoQuote: string;
  imagePath: string;
  imageAlt: string;
  imageCaption: string;
  accentColor: string;
  accentBgSubtle: string;
  accentBorder: string;
  summary: string;
  traits: {
    heading: string;
    detail: string;
  }[];
  idealPartner: string;
  pitfall: string;
  prescription: string;
}

// Normal romance-themed axis labels shown during the quiz (disguised)
export const AXIS_LABELS: Record<AxisKey, string> = {
  distribution: 'デート・贈り物',
  market: '仕事・価値観',
  ownership: '距離感・愛情表現',
  solidarity: '暮らし・支え合い',
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    axis: 'distribution',
    axisLabel: 'デート観',
    prompt: '初デートの会計で、思わず「素敵だな」と感じる相手の振る舞いは？',
    context: '初対面の食事シーンで、あなたが心地よいと感じるスマートさを選んでください。',
    options: [
      {
        id: 'q1-a',
        label: '「ここは全部出すよ、気にしないで」とスマートにご馳走してくれる',
        subnote: '余剰資本の単独投資に魅力を感じる（資本主義寄り）',
        score: 2,
        leaning: 'capitalist',
      },
      {
        id: 'q1-b',
        label: '「きっちり割り勘にしよう、対等が一番」と笑顔で言ってくれる',
        subnote: '等価交換による対等な関係を好む（共産主義寄り）',
        score: -1,
        leaning: 'communist',
      },
      {
        id: 'q1-c',
        label: '「ふたりのお財布を作ろう、次のカフェ代もそこからね」と提案する',
        subnote: 'デート資金の共有プール化にときめく（共産主義寄り）',
        score: -2,
        leaning: 'communist',
      },
      {
        id: 'q1-d',
        label: '「端数だけお願い、あとは出すね」とさりげなく多く払ってくれる',
        subnote: '緩やかな経済的リードに安心感を覚える（資本主義寄り）',
        score: 1,
        leaning: 'capitalist',
      },
    ],
  },
  {
    id: 2,
    axis: 'distribution',
    axisLabel: '記念日',
    prompt: '誕生日や記念日に恋人から贈られて、一番嬉しくなるのは？',
    context: '特別な日に相手から受け取りたい愛情のかたちをイメージしてみてください。',
    options: [
      {
        id: 'q2-a',
        label: '値段よりも時間をかけて書いてくれた手紙や、心のこもった手作りギフト',
        subnote: '市場価格では測れない労働価値を尊ぶ（共産主義寄り）',
        score: -2,
        leaning: 'communist',
      },
      {
        id: 'q2-b',
        label: '自分の好みをリサーチして選んでくれた、憧れのブランド品や限定アイテム',
        subnote: '希少価値と積極的な投資の証に惹かれる（資本主義寄り）',
        score: 2,
        leaning: 'capitalist',
      },
      {
        id: 'q2-c',
        label: '少し背伸びして予約してくれた、特別感のあるおしゃれなディナー',
        subnote: '非日常への贅沢な体験投資を評価する（資本主義寄り）',
        score: 1,
        leaning: 'capitalist',
      },
      {
        id: 'q2-d',
        label: '2人で材料を選んで一緒に作って食べる、温かい手料理と時間',
        subnote: '共同作業と成果の共有に幸福を感じる（共産主義寄り）',
        score: -1,
        leaning: 'communist',
      },
    ],
  },
  {
    id: 3,
    axis: 'market',
    axisLabel: '仕事と生き方',
    prompt: '「この人、魅力的だな」と恋に落ちやすい相手の働き方や姿勢は？',
    context: '日々の仕事や夢への向き合い方で、惹かれるポイントに近いものを選んでください。',
    options: [
      {
        id: 'q3-a',
        label: '自分の実力でどんどん結果を出し、上を目指して突き進む野心的な人',
        subnote: '自由競争の勝者に強い色気を感じる（資本主義寄り）',
        score: 2,
        leaning: 'capitalist',
      },
      {
        id: 'q3-b',
        label: '自分の損得よりも、誰かの役に立つことや仲間への貢献を優先する人',
        subnote: '利潤最大化より連帯と奉仕を愛する（共産主義寄り）',
        score: -2,
        leaning: 'communist',
      },
      {
        id: 'q3-c',
        label: '安定した仕事や専門職で、将来に向けて着実にキャリアを積んでいる人',
        subnote: '高い信用力と成長性を評価する（資本主義寄り）',
        score: 1,
        leaning: 'capitalist',
      },
      {
        id: 'q3-d',
        label: '収入や肩書きより、日々の暮らしと周囲との時間を大切にする穏やかな人',
        subnote: '過度な競争から降りた平穏さを好む（共産主義寄り）',
        score: -1,
        leaning: 'communist',
      },
    ],
  },
  {
    id: 4,
    axis: 'ownership',
    axisLabel: '距離感',
    prompt: '恋人と付き合ううえで、理想的なプライベートや持ち物の距離感は？',
    context: '親密さと個人の自由、どちらをどれくらい大切にしたいかを教えてください。',
    options: [
      {
        id: 'q4-a',
        label: '休日の予定や交友関係など、普段のことは何でもオープンに話し合いたい',
        subnote: '透明性と一体感を大切にする（共産主義寄り）',
        score: -1,
        leaning: 'communist',
      },
      {
        id: 'q4-b',
        label: 'お互いの時間やお金には踏み込まず、それぞれ自立した大人でいたい',
        subnote: '私有財産と個人の自由領域を尊重する（資本主義寄り）',
        score: 2,
        leaning: 'capitalist',
      },
      {
        id: 'q4-c',
        label: '1人の時間もしっかり確保しつつ、別々のお財布で気楽に付き合いたい',
        subnote: '自立した契約的パートナーシップを好む（資本主義寄り）',
        score: 1,
        leaning: 'capitalist',
      },
      {
        id: 'q4-d',
        label: '服も本も冷蔵庫の中身も、「私たちのもの」として気兼ねなく共用したい',
        subnote: '私的所有をなくした完全共有スタイル（共産主義寄り）',
        score: -2,
        leaning: 'communist',
      },
    ],
  },
  {
    id: 5,
    axis: 'solidarity',
    axisLabel: '同棲生活',
    prompt: 'もし恋人と一緒に暮らし始めたら、家事の分担はどういうタイプが理想？',
    context: '毎日の生活リズムを一緒に作るなら、どんな進め方が心地よいでしょうか。',
    options: [
      {
        id: 'q5-a',
        label: '忙しいときは家事代行や便利家電に頼って、2人の時間を買う効率派',
        subnote: '労働の外部化と効率最適化を好む（資本主義寄り）',
        score: 2,
        leaning: 'capitalist',
      },
      {
        id: 'q5-b',
        label: '得意不得意に関係なく、毎回2人で並んでおしゃべりしながら一緒に片付ける派',
        subnote: '共同作業の連帯感そのものを愛する（共産主義寄り）',
        score: -2,
        leaning: 'communist',
      },
      {
        id: 'q5-c',
        label: '得意な家事をリストにして、それぞれの担当をきっちり決める分業派',
        subnote: '分業による生産性向上に納得する（資本主義寄り）',
        score: 1,
        leaning: 'capitalist',
      },
      {
        id: 'q5-d',
        label: 'ルールで縛らず、その日余裕がある方が自然に引き受け合う助け合い派',
        subnote: '能力に応じて働き必要に応じて支え合う（共産主義寄り）',
        score: -1,
        leaning: 'communist',
      },
    ],
  },
  {
    id: 6,
    axis: 'market',
    axisLabel: '価値観',
    prompt: '相手が「周囲に負けたくなくて休日もスキルアップに励んでいる」と言ったら？',
    context: '頑張り屋な恋人の姿を見たとき、心の奥でどう感じるか直感で選んでください。',
    options: [
      {
        id: 'q6-a',
        label: '頑張ってて素敵だけど、たまには力を抜いてゆっくり休んでほしいなと思う',
        subnote: '競争よりも心の平穏を優先したい（共産主義寄り）',
        score: -1,
        leaning: 'communist',
      },
      {
        id: 'q6-b',
        label: 'ストイックでかっこいい！自分も負けずに頑張ろうと良い刺激を受ける',
        subnote: '切磋琢磨と自己価値の引き上げに燃える（資本主義寄り）',
        score: 2,
        leaning: 'capitalist',
      },
      {
        id: 'q6-c',
        label: '「そんなに誰かと競わなくても、みんなで楽しく暮らせればいいのに」と思う',
        subnote: '競争原理への根源的な違和感がある（共産主義寄り）',
        score: -2,
        leaning: 'communist',
      },
      {
        id: 'q6-d',
        label: '頼もしくて応援したくなる。デートの予定もできる限り合わせてあげたい',
        subnote: '将来のリターンを見据えた努力を支持する（資本主義寄り）',
        score: 1,
        leaning: 'capitalist',
      },
    ],
  },
  {
    id: 7,
    axis: 'ownership',
    axisLabel: '人間関係',
    prompt: '恋人の「人との接し方やモテ方」で、一番安心できるのはどんなタイプ？',
    context: '恋人を取り巻く人間関係において、あなたが信頼を置けるポイントを教えてください。',
    options: [
      {
        id: 'q7-a',
        label: '誰にでも分け隔てなく優しくて、自分の友人たちともすぐ仲良くなれる人',
        subnote: '開かれたコミュニティの連帯感を重視（共産主義寄り）',
        score: -2,
        leaning: 'communist',
      },
      {
        id: 'q7-b',
        label: '周囲から人気があってモテるけれど、最後に「一番の自分」を選んでくれる人',
        subnote: '高い人気を独占する優越感に惹かれる（資本主義寄り）',
        score: 2,
        leaning: 'capitalist',
      },
      {
        id: 'q7-c',
        label: '「2人の時間が一番大事」と友達の前でもちゃんと示してくれる一途な人',
        subnote: '共同体の規律と揺るがぬ誠実さを愛する（共産主義寄り）',
        score: -1,
        leaning: 'communist',
      },
      {
        id: 'q7-d',
        label: 'それぞれの交友関係は自由、ただし一線を越えたら潔くお別れという誠実な人',
        subnote: '明確なルールと自由裁量の両立を好む（資本主義寄り）',
        score: 1,
        leaning: 'capitalist',
      },
    ],
  },
  {
    id: 8,
    axis: 'distribution',
    axisLabel: '将来の暮らし',
    prompt: '将来2人で住む家について語り合うなら、どんな暮らしに憧れる？',
    context: 'いつか2人で暮らす街や家のイメージに一番近いものを選んでください。',
    options: [
      {
        id: 'q8-a',
        label: '立派な家を持たなくても、気心の知れた仲間と気軽に行き来できる暮らしがいい',
        subnote: '不動産所有より共同体のつながりを尊ぶ（共産主義寄り）',
        score: -2,
        leaning: 'communist',
      },
      {
        id: 'q8-b',
        label: '暮らしやすく人気のエリアに、長く住める素敵なマイホームを持ちたい',
        subnote: '長期的な資産形成を描ける相手に惹かれる（資本主義寄り）',
        score: 1,
        leaning: 'capitalist',
      },
      {
        id: 'q8-c',
        label: '景色のきれいな都心のマンションで、憧れのライフスタイルを叶えたい',
        subnote: '上昇志向と目に見える豊かさを分かち合う（資本主義寄り）',
        score: 2,
        leaning: 'capitalist',
      },
      {
        id: 'q8-d',
        label: '建物の豪華さより、近所の人とも顔見知りになれる温かい商店街の街がいい',
        subnote: '地域の相互扶助と暮らしの実感を愛する（共産主義寄り）',
        score: -1,
        leaning: 'communist',
      },
    ],
  },
  {
    id: 9,
    axis: 'ownership',
    axisLabel: 'コミュニケーション',
    prompt: 'デートの待ち合わせに相手が30分遅刻。思わず許せてしまう態度は？',
    context: 'ちょっとしたトラブルが起きたとき、相手のどんな対応に心がほどけますか？',
    options: [
      {
        id: 'q9-a',
        label: '「待たせてごめん！お詫びに今日のディナーはご馳走するね」と即決してくれる',
        subnote: '時間的損失を資本でスマートに補填（資本主義寄り）',
        score: 2,
        leaning: 'capitalist',
      },
      {
        id: 'q9-b',
        label: '「ごめんごめん、せっかくならこのお店で2人で1つのケーキ分けよう」と笑う',
        subnote: '形式ばらないおおらかさと共有に和む（共産主義寄り）',
        score: -2,
        leaning: 'communist',
      },
      {
        id: 'q9-c',
        label: '「準備の段取りを間違えました、次は15分前に来ます」と潔く謝ってくれる',
        subnote: 'プロ意識のある説明責任に信頼を寄せる（資本主義寄り）',
        score: 1,
        leaning: 'capitalist',
      },
      {
        id: 'q9-d',
        label: '「本当にごめんね、埋め合わせに今度なんでも手伝うから！」と誠実に謝る',
        subnote: '誠意ある労力の提供で心の均衡を保つ（共産主義寄り）',
        score: -1,
        leaning: 'communist',
      },
    ],
  },
  {
    id: 10,
    axis: 'solidarity',
    axisLabel: '支え合い',
    prompt: 'もし2人に大きなピンチや生活の試練が訪れたとき、どんな恋人が理想？',
    context: '最後の質問です。逆境に立たされたとき、隣にいてほしい人の姿を選んでください。',
    options: [
      {
        id: 'q10-a',
        label: '「私がもっと稼いで絶対に立て直すから任せて」と頼もしく引っ張ってくれる',
        subnote: '個人の力で危機をねじ伏せる強さに惚れる（資本主義寄り）',
        score: 2,
        leaning: 'capitalist',
      },
      {
        id: 'q10-b',
        label: '「贅沢できなくても、2人で分け合えばきっと大丈夫だよ」と優しく笑ってくれる',
        subnote: '質素でも分かち合える強さに愛を見る（共産主義寄り）',
        score: -1,
        leaning: 'communist',
      },
      {
        id: 'q10-c',
        label: '冷静に家計や状況を見直して、現実的な立て直しプランを一緒に考えてくれる',
        subnote: '危機管理能力と合理的な再建力を頼りにする（資本主義寄り）',
        score: 1,
        leaning: 'capitalist',
      },
      {
        id: 'q10-d',
        label: '「困ったときはお互い様、何があっても一緒に乗り越えよう」と手を握ってくれる',
        subnote: '損得を超えた運命共同体の覚悟に惹かれる（共産主義寄り）',
        score: -2,
        leaning: 'communist',
      },
    ],
  },
];

export const IDEOLOGY_PROFILES: Record<IdeologyType, IdeologyProfile> = {
  communist: {
    type: 'communist',
    title: '共産主義者',
    englishTitle: 'THE COMMUNIST ROMANTIC',
    tagline: '理想の恋人像：愛情も生活資源も、等しく分かち合う「連帯の同志」',
    manifestoQuote: '「愛とは、私的所有を解体し、ひとつのマフラーを分け合うことである。」',
    imagePath: communistArt,
    imageAlt: '赤いマフラーを分け合いながら歩くカップルのリソグラフ風イラスト',
    imageCaption: 'Fig. 01 — 共同生活と連帯を象徴する理想のペア像',
    accentColor: '#991B1B',
    accentBgSubtle: '#FDF2F2',
    accentBorder: '#E5B8B8',
    summary:
      'あなたが心の奥で求めているのは、年収や肩書きという市場価格ではなく、「同じ釜の飯を食べ、苦楽を分け合える同志」としての恋人です。恋人の成果も失敗も自分ごととして引き受け、過度な競争や見栄から離れた場所で、対等で温かな共同体を築くことに深い幸福を覚えます。',
    traits: [
      {
        heading: '「私」ではなく「私たち」が主語',
        detail:
          'デートの行き先も休日の過ごし方も、一方的なリードより対話と合意を大切にする相手を選びます。',
      },
      {
        heading: '価格より「手間と誠意」に惹かれる',
        detail:
          '高価な贈り物よりも、相手が自分のために割いてくれた時間や手間に何倍も心を動かされます。',
      },
      {
        heading: '危機に強い相互扶助の精神',
        detail:
          '相手が弱っているときほど愛が深まり、「困ったときはお互い様」と支え合える関係に真価を見出します。',
      },
    ],
    idealPartner:
      '見栄を張らず、身近な人や仲間を大切にする誠実な人。派手なサプライズは少なくても、あなたの体調や小さな変化にすぐ気づき、同じ目線で寄り添ってくれるタイプと最高の相性を発揮します。',
    pitfall:
      '「全部平等・全部一緒」を求めすぎると、相手が1人で集中したい時間や秘密まで共有しようとして息苦しさを与えることも。小さな「私有領域」を認める余裕が長続きの鍵です。',
    prescription:
      'もし資本主義者気質の相手に惹かれてしまったら、「奢り・奢られ」の背後にある相手なりの愛情表現を翻訳してあげると、思わぬ名コンビになれます。',
  },
  capitalist: {
    type: 'capitalist',
    title: '資本主義者',
    englishTitle: 'THE CAPITALIST ROMANTIC',
    tagline: '理想の恋人像：魅力と実績で選ばれ続ける「自由市場の覇者」',
    manifestoQuote: '「愛とは、互いの市場価値を高め合い、最高の体験へ投資し合うことである。」',
    imagePath: capitalistArt,
    imageAlt: '夜景を望むバルコニーでグラスを合わせるカップルのアールデコ風イラスト',
    imageCaption: 'Fig. 02 — 自立と投資によって輝く理想のパートナー像',
    accentColor: '#1E3A8A',
    accentBgSubtle: '#EFF4FB',
    accentBorder: '#B9CBE8',
    summary:
      'あなたが本能的に惹かれるのは、自分の力でチャンスを掴み取り、人生を積極的に切り拓いていく「自立した勝者」です。恋愛においても馴れ合いより適度な緊張感とリスペクトを好み、お互いに魅力を磨き合いながら、より豊かな体験へ投資していけるパートナーシップを理想としています。',
    traits: [
      {
        heading: '野心とスマートな突破力に弱い',
        detail:
          '目的意識を持って努力する姿や、ここぞという場面で迷わず行動・投資できる決断力に強い色気を感じます。',
      },
      {
        heading: '自立した個人の「大人な距離感」',
        detail:
          'べったり依存するよりも、それぞれの財布・時間・キャリアを尊重し合う関係に安心します。',
      },
      {
        heading: '愛情を「目に見える形」で味わいたい',
        detail:
          '言葉だけの優しさだけでなく、良質な食事や空間、確かな行動力というリターンが揃ってこそ心が満たされます。',
      },
    ],
    idealPartner:
      '仕事や趣味で自分の軸を持ち、向上心を忘れないスマートな人。あなた自身も頼られたり刺激を受けたりしながら成長できる、対等なライバル兼ベストパートナーと強く惹かれ合います。',
    pitfall:
      '無意識のうちに相手を「スペック」や「コスパ」で査定してしまい、不器用な優しさを見落とすリスクがあります。時には損得勘定をオフにする余白が愛を深めます。',
    prescription:
      '共産主義者気質の相手と恋に落ちたら、効率や数値では測れない「日常のちょっとした共有」に投資してみると、人生のポートフォリオが一気に豊かになります。',
  },
};

export interface QuizEvaluation {
  result: IdeologyType;
  totalScore: number;
  communistRatio: number;
  capitalistRatio: number;
  axisBreakdown: {
    axis: AxisKey;
    label: string;
    lean: IdeologyType;
    score: number;
  }[];
  decidedByTieBreaker: boolean;
}

export function evaluateQuiz(answers: Record<number, QuizOption>): QuizEvaluation {
  let totalScore = 0;
  const axisTotals: Record<AxisKey, number> = {
    distribution: 0,
    market: 0,
    ownership: 0,
    solidarity: 0,
  };

  for (const question of QUIZ_QUESTIONS) {
    const selected = answers[question.id];
    if (selected) {
      totalScore += selected.score;
      axisTotals[question.axis] += selected.score;
    }
  }

  let decidedByTieBreaker = false;
  let result: IdeologyType;

  if (totalScore < 0) {
    result = 'communist';
  } else if (totalScore > 0) {
    result = 'capitalist';
  } else {
    decidedByTieBreaker = true;
    const q10Answer = answers[10];
    result = q10Answer && q10Answer.score > 0 ? 'capitalist' : 'communist';
  }

  const rawCapitalistPct = Math.round(((totalScore + 20) / 40) * 100);
  let capitalistRatio = Math.max(5, Math.min(95, rawCapitalistPct));
  if (capitalistRatio === 50) {
    capitalistRatio = result === 'capitalist' ? 51 : 49;
  }
  const communistRatio = 100 - capitalistRatio;

  const axisBreakdown = (Object.keys(AXIS_LABELS) as AxisKey[]).map((axis) => {
    const score = axisTotals[axis];
    const lean: IdeologyType =
      score === 0 ? result : score > 0 ? 'capitalist' : 'communist';
    return {
      axis,
      label: AXIS_LABELS[axis],
      lean,
      score,
    };
  });

  return {
    result,
    totalScore,
    communistRatio,
    capitalistRatio,
    axisBreakdown,
    decidedByTieBreaker,
  };
}
