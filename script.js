const MAX_QUESTIONS = 10;

// Quiz Data Sets
const beginnerData = [
    {
        question: "私の誕生日はいつ？",
        options: ["10月13日", "11月10日", "11月13日"],
        correct: 2,
        explanation: "木村拓哉・倖田來未とお誕生日が一緒です"
    },
    {
        question: "子供のころ、私がなりたかった職業は？",
        options: ["カーレーサー", "看護師さん", "小説家"],
        correct: 1,
        explanation: "幼稚園の頃は本当に看護師さんに憧れていました。小学6年生くらいに、小説家にも憧れましたね！"
    },
    {
        question: "私の出身地はどこでしょうか？",
        options: ["埼玉県", "福井県", "福岡県"],
        correct: 0,
        explanation: "ダサいたまとよばれても、私にとって最高の場所です"
    },
    {
        question: "私の好きな動物は？",
        options: ["はりねずみ", "犬", "うさぎ"],
        correct: 2,
        explanation: "いつかうさぎは飼いたいなと思ってます"
    },
    {
        question: "私のきょうだい構成は？",
        options: ["姉がいる", "弟がいる", "妹がいる"],
        correct: 1,
        explanation: "姉がいたらいいな、と思ったこともありました…でもそれはそれで大変そうなので今がいいです"
    },
    {
        question: "私の血液型は何型？",
        options: ["A型", "O型", "B型"],
        correct: 2,
        explanation: "家族みんなB型です"
    },
    {
        question: "私の好きな飲み物は？",
        options: ["ミルクティー", "緑茶", "紅茶"],
        correct: 1,
        explanation: "緑茶しか勝たん！！！"
    },
    {
        question: "わたしの一番好きな色は何色でしょう？",
        options: ["桃色", "オレンジ", "水色"],
        correct: 0,
        explanation: "桃色と水色で悩みますが…僅差で桃色！淡い色が好きです。"
    },
    {
        question: "私の趣味はなんでしょう？",
        options: ["映画鑑賞", "サウナ", "書道"],
        correct: 2,
        explanation: "書道はもう一度習いなおしたいですね…"
    },
    {
        question: "私の一番好きな食べ物はなんでしょう？",
        options: ["お寿司", "オムライス", "焼肉"],
        correct: 0,
        explanation: "死ぬときはお寿司を食べてから死にたいとまで思っています"
    },
    {
        question: "私がどうしても苦手な食べ物は何でしょう？",
        options: ["パクチー", "鳥のなんこつ", "セロリ"],
        correct: 2,
        explanation: "セロリを食べるときは、本気でひもじいときです。"
    },
    {
        question: "私の好きな映画は何でしょう？",
        options: ["サマーウォーズ", "天空の城ラピュタ", "劇場版「相棒」"],
        correct: 1,
        explanation: "バルス！！！！！！！"
    }
];

const middleData = [
    {
        question: "私は朝ごはん、どれ派でしょう？",
        options: ["パン派", "ごはん派", "食べない派"],
        correct: 1,
        explanation: "まぁ…ごはんしか勝たんよね"
    },
    {
        question: "私の普段の荷物量は？",
        options: ["心配性だからいつも大荷物", "必要最低限で身軽", "財布とスマホしか持たない"],
        correct: 0,
        explanation: "荷物は軽くしたいけど、結局色々持っちゃいます。"
    },
    {
        question: "私が買い物をするとき、どういうタイプ？",
        options: ["即断即決", "いったん保留してフロアをぐるぐる迷う", "いったん家に帰って考える"],
        correct: 1,
        explanation: "洋服とかは特に悩みます"
    },
    {
        question: "私の好きな季節は？",
        options: ["夏", "秋", "冬"],
        correct: 1,
        explanation: "過ごしやすい気候で、誕生日もあるので！"
    },
    {
        question: "周りからどんな人と言われる？",
        options: ["しっかり者", "天然", "シャイ"],
        correct: 0,
        explanation: "しっかりしてると言われることもあるのですが、実は…"
    },
    {
        question: "遊園地の絶叫マシン、私は乗れる？",
        options: ["一生無理", "まぁ、付き合いなら乗れる", "何回でも乗る！！！"],
        correct: 1,
        explanation: "乗れないことはないですが、乗った後しばらく呆然として使い物にならなくなります。ご注意を。"
    },
    {
        question: "待ち合わせの時間、私はどういうタイプ？",
        options: ["ぴったり到着", "5分前到着", "遅れがち"],
        correct: 1,
        explanation: "基本は5分～10分前につくようにしています。でも遅れたらごめんね。"
    },
    {
        question: "映画やドラマを見るなら、どれをよく見る？",
        options: ["コメディ", "恋愛もの", "ミステリー"],
        correct: 0,
        explanation: "頭空っぽにして見られるくらい面白いものが好きです。クレヨンしんちゃんとか。"
    },
    {
        question: "私が旅行に行くときのスタイルは？",
        options: ["ホテルも当日決める", "ホテルだけ決めて行き当たりばったりで楽しむ", "分刻みでスケジュール組む"],
        correct: 2,
        explanation: "現地で迷ったり、ミスするのが怖くて、全部組みまくります。でも、かつて1度だけ行き当たりばったりもしたことあります！"
    },
    {
        question: "私のスマホの充電、普段どうなってる？",
        options: ["基本80％以上", "50％を切ったら充電", "切れる寸前まで充電しない"],
        correct: 2,
        explanation: "新しいモバイルバッテリー買わなきゃ。"
    }
];

const advancedData = [
    {
        question: "私が「これは無理」と一瞬で冷める相手の行動は？",
        options: ["LINEの返信が遅い", "店員さんへの態度が悪い", "風呂キャンセル2日"],
        correct: 1,
        explanation: "店員さんへの態度が悪いのはダメな気が…"
    },
    {
        question: "私が落ち込んだとき、まず最初にしてほしい対応は？",
        options: ["とりあえず話を聞いてほしい", "放っておく", "アドバイス"],
        correct: 0,
        explanation: "話を聞いてもらえるだけで満足することってありませんか？"
    },
    {
        question: "私が実はずっと気にしている自分の弱点は？",
        options: ["自分に甘すぎる", "落ち込みグセ", "飽きっぽいところ"],
        correct: 0,
        explanation: "なにかにつけて自分を甘やかしがち…反省"
    },
    {
        question: "私が人に頼みごとをするときの特徴は？",
        options: ["基本頼まない", "かなり人と言葉を選ぶ", "遠慮なく頼む"],
        correct: 1,
        explanation: "相手の状況とか、いろいろ考えたうえで頼むのがマナーかなって思ってます。無理なときは言ってくださいね。"
    },
    {
        question: "私がテンション高く話しているときの本音は？",
        options: ["本当に楽しいだけ", "盛り上げ役を演じている", "「あ～、つまんね～」と実は思っている"],
        correct: 0,
        explanation: "まぁ本当に楽しくないとテンションも上がらないよね！！！"
    },
    {
        question: "私が「この人！信頼できるぞ！」と思う決め手は？",
        options: ["話が面白い", "目を見て話してくれる", "高学歴"],
        correct: 1,
        explanation: "目を見て話してくれるだけで、「あぁ～、この人は今私のことを考えて会話しようとしてくれているんだなぁ」と思います"
    },
    {
        question: "私が選択に迷ったとき、最終的に決める基準は？",
        options: ["直感", "周囲の意見", "後悔しないかどうか"],
        correct: 2,
        explanation: "周囲の意見は「決める」基準ではなく、「参考」にした上で、自分が後悔しないかどうかで決めます。自分の人生だしね！！！"
    },
    {
        question: "私が人間関係で一番ストレスを感じるのは？",
        options: ["意見の衝突", "ひとりになること", "空気が悪い状態が続くこと"],
        correct: 2,
        explanation: "ひとりでもいいし、意見の衝突も人生しょうがないとは思うけど、悪い空気がある場所にずっといるのはしんどい…泣"
    },
    {
        question: "私が「実はひそかに憧れている生き方」は？",
        options: ["気ままな海外暮らし", "キャンピングカーで旅しながら暮らす", "田舎で自給自足"],
        correct: 0,
        explanation: "インドネシアとかでバカンス気分で暮らしてみたい！！！な～んて。"
    },
    {
        question: "私が中学時代、一番力を入れていたことは？",
        options: ["部活", "勉強", "書道"],
        correct: 1,
        explanation: "なんか…ブツクサ言いながらもなんだかんだ勉強頑張ろう！って思っていた気がします。というか得意なことが勉強くらいしかなかったかも。"
    },
    {
        question: "私が「これだけはお金を掛けたい」ものは？",
        options: ["洋服（トップス・アウター・ボトムス）", "食事", "メイクグッズ"],
        correct: 1,
        explanation: "健康維持に必要なものにはお金を掛けたい！ちなみに、2番目にお金を掛けたいのは「リラックスグッズ」です。ペットロボット欲しいな～～～"
    },
    {
        question: "私が選びがちな服のテイストは？",
        options: ["ストリート", "フェミニン寄り", "モノトーン"],
        correct: 1,
        explanation: "花柄の服があったら吸い寄せられることが多いです。"
    },
    {
        question: "私が休日にひとりで過ごすなら、何をしている可能性が高い？",
        options: ["ひたすら寝る", "お買い物", "カフェでのんびり"],
        correct: 2,
        explanation: "実は気になったカフェやレストランはメモしてためています。ひとりになった時に行ったりします。誰か一緒にいこ～～～"
    },
    {
        question: "私が「これは向いてない」と自覚していることは？",
        options: ["マルチタスク", "人前で話すこと", "継続すること"],
        correct: 0,
        explanation: "脳内CPUが不足しているため、マルチタスクになった瞬間にシャットダウンします"
    },
    {
        question: "私の食生活でありがちなパターンは？",
        options: ["毎日自炊", "外食中心", "偏りがちだけど気にしている"],
        correct: 2,
        explanation: "健康意識はあります。意識は。"
    },
    {
        question: "私が勉強・作業に集中できる環境は？",
        options: ["図書館", "カフェなど少しざわつく場所", "自分の部屋"],
        correct: 0,
        explanation: "ざわついていると集中できないし、自分の部屋だとだらけちゃう。周りの視線があるかつ、静かな場所が理想です。"
    },
    {
        question: "私が苦手だけど必要だと思っていることは？",
        options: ["計画立て", "自己主張", "自律"],
        correct: 2,
        explanation: "自分を律して、もっとしっかりした大人になりたいんじゃ～～～"
    },
    {
        question: "私の「これがないと不安」な持ち物は？",
        options: ["折りたたみ傘", "メイクポーチ", "ハンカチ"],
        correct: 1,
        explanation: "メイクポーチ、だんだん物が多くなって重くなってきたのに、毎日リュックに入れてます。たいして使わないのに、持っていないと落ち着かない！！！"
    },
    {
        question: "私が実は「得意」だと思っていることは？",
        options: ["なわとび", "料理", "反復横跳び"],
        correct: 2,
        explanation: "中学の際の反復横跳びの記録は、男子の平均値と同じでした。"
    }
];

const demonData = [
    {
        question: "私がこの世で一番苦手な家事は？",
        options: ["食器洗い", "洗濯物を干す", "料理"],
        correct: 1,
        explanation: "洗濯物、湿ってるし重いし、すぐ乾かないし…ちょっとヤダ泣"
    },
    {
        question: "私が幸せに感じる地味～な瞬間は？",
        options: ["Suicaの残額が777円になる", "お昼まで寝ていても誰にも怒られない朝", "お財布から小銭がすっきり消えたとき"],
        correct: 0,
        explanation: "777ってラッキーだし…"
    },
    {
        question: "私が好きな食べ物を食べるタイミングは？",
        options: ["最初に食べる", "三角食べの間に食べる", "最後に食べる"],
        correct: 2,
        explanation: "おいしい余韻で心とおなかを満たしたい！途中で食べられたら泣きます…"
    },
    {
        question: "私が譲れない、自室で寝るときの条件は？",
        options: ["真っ暗にする", "抱き枕を抱く", "アロマを焚く"],
        correct: 1,
        explanation: "社会人になってからお気に入りの抱き枕（ぬいぐるみ？）があります。もちもちしていて落ち着く～～～"
    },
    {
        question: "私が高校で所属していたクラスは次のうちどれ？",
        options: ["選抜Aクラス", "選抜Bクラス", "選抜Cクラス"],
        correct: 2,
        explanation: "私文狙いの選抜Cクラスでした！入学前に本当は選抜Bに行きたかったのだけど…そこまでの偏差値はなかったです…無念…"
    },
    {
        question: "私が人生で初めてやったアルバイトは何？",
        options: ["イベントスタッフ", "塾講師", "コールセンター"],
        correct: 0,
        explanation: "イベントスタッフで単発バイトをして、そのあとにコールセンターで固定バイトを始めました！イベントスタッフも楽しかった～～～"
    },
    {
        question: "私が人生で初めての習い事は？",
        options: ["お子さま向け塾", "書き方教室", "くもん"],
        correct: 1,
        explanation: "ひらがなの練習から始まりました！うまく書けないと悔しくて、ひとりで泣いてました。（笑）"
    },
    {
        question: "私がひとりカラオケで最初に歌いがちな曲は？",
        options: ["ポルノグラフィティ：サウダージ", "柴咲コウ：月のしずく", "JUJU：やさしさで溢れるように"],
        correct: 1,
        explanation: "ひとりカラオケなら声出し代わりの”月のしずく”！人と行くときは”やさしさで溢れるように”！どちらも素敵な曲すぎる～！ちなみにサウダージは好きすぎて歌いません。（笑）"
    },
    {
        question: "私の足のサイズは？",
        options: ["23.5cm", "24.0cm", "24.5cm"],
        correct: 0,
        explanation: "身長のわりに小さめです。"
    },
    {
        question: "センター試験で最も得点率が高かった科目はどれ？",
        options: ["現代文", "世界史", "英語"],
        correct: 2,
        explanation: "逆に一番得点率が低かったのは世界史でした。あんなに勉強したのになぁ。"
    },
    {
        question: "私が子供のころ、家で飼って”いなかった”ペットは？",
        options: ["犬", "ヤドカリ", "ハムスター"],
        correct: 0,
        explanation: "ハムスターの”てんちゃん”（弟命名）とヤドカリたちを飼っていました。どちらもかわいかったな。"
    },
    {
        question: "私が大学の学食でもっともよく食べていたメニューは？",
        options: ["ふわとろオムカレー", "カレーライスの小サイズ", "かけうどん"],
        correct: 1,
        explanation: "250円で安かったのです…"
    },
    {
        question: "私の名前を付ける際に上がった候補の名前は？",
        options: ["祥穂（さちほ）", "千秋（ちあき）", "彩華（さやか）"],
        correct: 2,
        explanation: "母が、「女の子らしい名前がいい！」と熱望し、彩華が上がっていたそうです。「華」って画数多すぎるから、美穂でよかったなぁと思ってます。ありがとう両親！！！"
    },
    {
        question: "中学時代のソフトテニス部で、わたしのポジションはどこ？",
        options: ["前衛", "中衛", "後衛"],
        correct: 0,
        explanation: "なんか背が高いほうが前衛っていう風潮がありました。ちなみに中衛というポジションはありません。"
    },
    {
        question: "私が今までの人生で最も「やらかした」ことのうち、”事実でないもの”はどれ？",
        options: ["旅行の日程を1日間違えていた", "海外旅行でパスポートを忘れた", "仕事のメールで相手を激怒させた"],
        correct: 1,
        explanation: "旅行の日程を間違えたときは本当にビビりました。信じられないくらい怒られたときも、めちゃくちゃ怖かったです。"
    },
    {
        question: "私が「うわ、数学苦手かも…」と思ったきっかけとなる単元は？",
        options: ["割合の計算", "分数の割り算", "三平方の定理"],
        correct: 0,
        explanation: "それまでなんとなく解けていた算数が、なんとなく解けなくなった瞬間でした。"
    },
    {
        question: "私が通っていた幼稚園の名前は？",
        options: ["エンゼル幼稚園", "森の詩幼稚園", "どんぐり幼稚園"],
        correct: 1,
        explanation: "これ知ってる人はすごい…逆に何の話したら幼稚園を知るんだろうね…"
    },
    {
        question: "私が中学の合唱コンクールで聞いた曲の中で最も好きな曲は？",
        options: ["響きあう命", "星に誓いを", "COSMOS"],
        correct: 1,
        explanation: "響きあう命は私たちのクラスが金賞を取った曲！星に誓いをは他のクラスが歌ってて、難しすぎて引いた曲！COSMOSはよく歌いがちなやつ！"
    },
    {
        question: "私が小学校6年生の合奏で担当した楽器は？",
        options: ["ドラム", "アコーディオン", "ティンパニ"],
        correct: 1,
        explanation: "アコーディオンでした。左手で鍵盤弾きながら、右手で空気を送らないといけなくて、手が壊れるかと思いました。"
    }
];

// State
let currentLevel = 'beginner';
let activeQuizData = [];
let currentQuestionIndex = 0;
let score = 0;

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const nextBtn = document.getElementById('next-btn');
const retryBtn = document.getElementById('retry-btn');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const qNumber = document.getElementById('q-number');
const progressBar = document.getElementById('progress');
const feedbackOverlay = document.getElementById('feedback-overlay');
const feedbackTitle = document.getElementById('feedback-title');
const explanationText = document.getElementById('explanation-text');
const finalScore = document.getElementById('final-score');
const resultMessage = document.getElementById('result-message');
const passPopup = document.getElementById('pass-popup');
const closePopupBtn = document.getElementById('close-popup-btn');

// Demon Certificate Elements
const demonPassPopup = document.getElementById('demon-pass-popup');
const closeDemonPopupBtn = document.getElementById('close-demon-popup-btn');
const certDate = document.getElementById('cert-date');

// Event Listeners
nextBtn.addEventListener('click', nextQuestion);
retryBtn.addEventListener('click', resetQuiz);
if (closePopupBtn) {
    closePopupBtn.addEventListener('click', () => {
        passPopup.classList.add('hidden'); // Fix: should hide using hidden class
    });
}
if (closeDemonPopupBtn) {
    closeDemonPopupBtn.addEventListener('click', () => {
        demonPassPopup.classList.add('hidden');
    });
}

function startQuiz(level) {
    currentLevel = level;

    // Select Data
    if (level === 'middle') {
        activeQuizData = [...middleData];
    } else if (level === 'advanced') {
        activeQuizData = [...advancedData];
    } else if (level === 'demon') {
        activeQuizData = [...demonData];
    } else {
        activeQuizData = [...beginnerData];
    }

    startScreen.classList.remove('active');
    quizScreen.classList.add('active');
    currentQuestionIndex = 0;
    score = 0;

    // Shuffle Array
    for (let i = activeQuizData.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [activeQuizData[i], activeQuizData[j]] = [activeQuizData[j], activeQuizData[i]];
    }

    // Limit to MAX_QUESTIONS if array is larger
    if (activeQuizData.length > MAX_QUESTIONS) {
        activeQuizData = activeQuizData.slice(0, MAX_QUESTIONS);
    }

    loadQuestion();
}

function loadQuestion() {
    const currentQuiz = activeQuizData[currentQuestionIndex];
    qNumber.textContent = currentQuestionIndex + 1;
    questionText.textContent = currentQuiz.question;
    optionsContainer.innerHTML = '';

    // Update progress bar
    const progressPercent = ((currentQuestionIndex) / MAX_QUESTIONS) * 100;
    progressBar.style.width = `${progressPercent}% `;

    currentQuiz.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.classList.add('option-btn');
        btn.textContent = option;
        btn.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(btn);
    });
}

function selectOption(selectedIndex) {
    const currentQuiz = activeQuizData[currentQuestionIndex];
    const isCorrect = selectedIndex === currentQuiz.correct;

    if (isCorrect) {
        score++;
        showFeedback(true, currentQuiz.explanation, currentQuiz.options[currentQuiz.correct]);
    } else {
        showFeedback(false, currentQuiz.explanation, currentQuiz.options[currentQuiz.correct]);
    }
}

function showFeedback(isCorrect, explanation, correctAnswer) {
    feedbackOverlay.classList.remove('hidden');
    feedbackOverlay.classList.remove('feedback-correct', 'feedback-wrong'); // Reset classes

    if (isCorrect) {
        feedbackTitle.textContent = "正解！";
        feedbackOverlay.classList.add('feedback-correct');
        explanationText.textContent = explanation;
    } else {
        feedbackTitle.textContent = "残念...";
        feedbackOverlay.classList.add('feedback-wrong');
        // Add correct answer info to explanation
        explanationText.textContent = `正解は「${correctAnswer}」です。\n\n${explanation}`;
    }
}

function nextQuestion() {
    feedbackOverlay.classList.add('hidden');
    currentQuestionIndex++;

    if (currentQuestionIndex < MAX_QUESTIONS && currentQuestionIndex < activeQuizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    quizScreen.classList.remove('active');
    resultScreen.classList.add('active');

    finalScore.textContent = score;
    resultMessage.className = 'result-message'; // Reset animation class

    let msg = "";

    // Fanfare effect for full score
    if (score === MAX_QUESTIONS) {
        resultMessage.classList.add('fanfare-effect');
    }

    if (currentLevel === 'beginner') {
        // Beginner Messages
        if (score === 10) {
            msg = "すごい！！！わたしの基本情報を抑えまくってくれている！！！ありがとうございます！！！";
        } else if (score >= 7) {
            msg = "合格です！！！ぜひもっともっと仲良くさせてください！";
        } else if (score >= 3) {
            msg = "惜しい！！！もっと仲良くなるために今度ごはんでも行きましょ！";
        } else {
            msg = "かなちい…";
        }
    } else if (currentLevel === 'middle') {
        // Middle Messages
        if (score === 10) {
            msg = "中級を満点！？結構難しいはずなのに…上級にもチャレンジしてみてくださいね";
        } else if (score >= 7) {
            msg = "合格！すごい～～～！間違えた問題はなんでしたか？今度その話題でおしゃべりしましょ！";
        } else if (score >= 3) {
            msg = "もう少しで合格！！！わたしもあなたのこともっと知りたいので、ごはん行きましょ！";
        } else {
            msg = "中級難しかったですよね！！！仕方ない！！！私がもっと自己開示すればいい話なのです！！！";
        }
    } else if (currentLevel === 'advanced') {
        // Advanced Messages
        if (score === 10) {
            msg = "上級を満点合格！？わたしのこと知りすぎじゃないですか！？逆に私の何を知らないんだ…？";
        } else if (score >= 7) {
            msg = "合格です！！！合格してくれて、ありがとう！！！心からの感謝！！！";
        } else if (score >= 3) {
            msg = "不合格だけど、上級だし仕方ない！！！わたしでも難しいもん！！！受けてくれてありがとう！！！";
        } else {
            msg = "いやもう受けてくれたことがすごい！！！美穂ファンだよ！！！";
        }
    } else if (currentLevel === 'demon') {
        // Demon Messages
        if (score === 10) {
            msg = "満点合格！？！？あなたは私の親ですか…？私のことを知ろうとしてくれてありがとう！これからも末永く仲良くしてください♡";
        } else if (score >= 7) {
            msg = "合格！！！もうあなたは美穂のことを知り尽くしています…周りに自慢しよう！";
        } else if (score >= 4) {
            msg = "合格まであと少し！！！私のことをこんなに知ってくれてありがとう！！！Danke！謝謝！Thank　You！！！";
        } else {
            msg = "いや…鬼レベルを受けていること自体がすごいです。もはや美穂マスター。";
        }
    }

    resultMessage.textContent = msg;

    // Show Pass Popup or Certificate if score >= 7
    if (score >= 7) {
        setTimeout(() => {
            if (currentLevel === 'demon') {
                // Set date for certificate
                const now = new Date();
                certDate.textContent = `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日`;
                demonPassPopup.classList.remove('hidden');
            } else {
                passPopup.classList.remove('hidden');
            }
        }, 500); // Small delay
    }
}

function resetQuiz() {
    resultScreen.classList.remove('active');
    startScreen.classList.add('active');
}
