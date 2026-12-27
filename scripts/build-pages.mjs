// 症状別ページ（shoujou/*.html）を生成するスクリプト。
// 文章を直したいときは下の PAGES を編集して、 node scripts/build-pages.mjs を実行します。
import { writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = process.argv[2] || fileURLToPath(new URL('..', import.meta.url));
const SITE = 'https://hari-to-yumi.com';
const NAME = 'ゆみメディカル鍼灸サロン';
const AREA = '国立市・府中市・国分寺市（立川市・小金井市・小平市・八王子市）';

const PAGES = [
  {
    slug: 'jiritsu-shinkei', short: '自律神経失調症',
    title: '自律神経失調症の鍼灸｜国立・府中・国分寺の鍼灸院',
    h1: '自律神経失調症の鍼灸',
    desc: '国立・府中・国分寺エリア（西国分寺駅徒歩圏内）の鍼灸院。めまい・動悸・倦怠感・不眠など、検査で異常が見つからない自律神経失調症の不調に、問診と全身の診察にもとづく40〜50分の鍼灸施術で向き合います。',
    lead: 'めまい、動悸、だるさ、眠れない……。検査では「異常なし」と言われたのに続く不調を、体全体から見直していきます。',
    checks: ['めまい・ふらつきがある', '動悸や息苦しさを感じる', '疲れが取れない・体がだるい', '寝つけない、夜中に目が覚める', '頭痛や首・肩のこりが続く', '胃腸の調子が悪い、食欲がない', '手足が冷える、急にほてる'],
    sections: [
      ['自律神経失調症とは', `<p>自律神経は、心臓や呼吸、消化、体温、睡眠など、意識しなくても働く体の機能を調整している神経です。活動するときに働く「交感神経」と、休むときに働く「副交感神経」のバランスが崩れると、体のさまざまな場所に不調があらわれます。こうした状態をまとめて「自律神経失調症」と呼びます。</p>
<p>ストレス、睡眠不足、生活リズムの乱れ、ホルモンの変化、首や肩の筋肉の緊張など、いくつもの要因が重なって起こると考えられています。症状が多岐にわたり、検査で異常が見つからないことも多いのが特徴です。</p>`],
      ['当院の鍼灸の考え方', `<p>まず、いつから・どんなときに症状が出るのか、睡眠や生活リズム、服薬の状況などを丁寧に伺います。そのうえで、首・肩・背中の筋肉の緊張、お腹の状態、脈などを確認し、仰向け・うつ伏せの両面から全身に施術します。</p>
<p>体が緊張しやすい方、鍼がはじめての方には、刺激量を抑えた鍼から始めます。症状の変化を一緒に確認しながら、通院の間隔をご相談します。</p>`],
      ['医療機関との連携について', `<p>めまいや動悸などの症状は、心臓・脳・耳・甲状腺などの病気が原因のこともあります。まだ医療機関で検査を受けていない方には、先に受診をおすすめしています。通院中の方は、主治医の治療と並行して施術を行います。</p>`],
      ['料金', `<p>自律神経失調症は、鍼灸の保険診療（療養費）の対象外のため、<strong>自由診療</strong>となります（鍼灸治療 4,000円＋初診料 3,000円）。首や肩の痛みなど、保険の対象となる症状をお持ちの場合はご相談ください。</p>`],
    ],
  },
  {
    slug: 'kounenki', short: '更年期障害',
    title: '更年期障害の鍼灸｜国立・府中・国分寺の鍼灸院',
    h1: '更年期障害の鍼灸',
    desc: '国立・府中・国分寺エリア（西国分寺駅徒歩圏内）の鍼灸院。ほてり・のぼせ・発汗、肩こり、気分の浮き沈み、不眠など更年期障害の不調に、婦人科での治療とも並行できる鍼灸施術で向き合います。',
    lead: 'ほてりやのぼせ、気分の浮き沈み、眠れない夜。更年期のつらさを、体質を診る東洋医学の視点も取り入れて整えていきます。',
    checks: ['急にほてる・のぼせる・汗が出る', '肩こりや頭痛がひどくなった', '気分が落ち込む・イライラする', '眠りが浅い、夜中に目が覚める', '疲れやすい、やる気が出ない', '手足は冷えるのに顔はほてる', '動悸を感じることがある'],
    sections: [
      ['更年期障害とは', `<p>閉経をはさんだ前後約10年間（一般に45〜55歳ごろ）を更年期といいます。この時期には女性ホルモン（エストロゲン）が大きく減少し、ほてり・発汗・肩こり・不眠・気分の変化など、さまざまな不調があらわれることがあります。これらのうち、日常生活に支障が出るものを「更年期障害」と呼びます。</p>
<p>男性でも、男性ホルモンの低下にともなって似た不調があらわれることがあります（LOH症候群）。</p>`],
      ['当院の鍼灸の考え方', `<p>更年期の不調は「上半身はほてるのに足は冷える」といった、体のバランスの偏りとしてあらわれることが少なくありません。当院では、東洋医学の体質を診る視点と、首・肩・背中の筋肉や自律神経の状態を診る西洋医学の視点を組み合わせて施術します。必要に応じてお灸も併用します。</p>`],
      ['婦人科での治療と並行できます', `<p>ホルモン補充療法や漢方薬など、婦人科での治療と並行して鍼灸を受けていただけます。甲状腺の病気など、似た症状が出るほかの病気もあるため、まだ婦人科を受診していない方には受診をおすすめしています。</p>`],
      ['料金', `<p>更年期障害は鍼灸の保険診療（療養費）の対象外のため、<strong>自由診療</strong>となります（鍼灸治療 4,000円＋初診料 3,000円）。</p>`],
    ],
  },
  {
    slug: 'utsu-panic', short: 'うつ病・パニック症',
    title: 'うつ病・パニック症の鍼灸｜国立・府中・国分寺の鍼灸院',
    h1: 'うつ病・パニック症にともなう<br class="sp-only">体の不調への鍼灸',
    desc: '国立・府中・国分寺エリア（西国分寺駅徒歩圏内）の鍼灸院。うつ病・パニック症にともなう首肩の強いこり、不眠、体のこわばりなどに、精神科・心療内科での治療と並行して鍼灸施術を行います。',
    lead: '精神科・心療内科での治療を続けながら、首や肩の強いこり、眠れなさ、体のこわばりといった「体のつらさ」に鍼灸で寄り添います。',
    checks: ['首・肩のこりが強く、頭が重い', '眠れない・眠りが浅い', '疲れやすく、体がだるい', '動悸・息苦しさ・胸の圧迫感がある', '胃腸の調子が悪い', '体に力が入り、こわばっている'],
    sections: [
      ['うつ病・パニック症とは', `<p>うつ病は、気分の落ち込みや意欲・興味の低下が長く続く病気です。パニック症は、突然の強い不安とともに動悸・息苦しさ・めまいなどの発作（パニック発作）が起こり、「また起きるのでは」という不安が続く病気です。</p>
<p>どちらも、気持ちの面だけでなく、こり・不眠・倦怠感・胃腸の不調など、体の症状をともなうことが多くあります。治療の基本は、精神科・心療内科での診察と治療です。</p>`],
      ['当院の鍼灸の考え方', `<p>当院は、医療機関での治療を中心に据えたうえで、それにともなう体のつらさに鍼灸で向き合います。お話を急かすことはありません。刺激量はごく軽いものから始め、その日の体調にあわせて施術の内容や時間を調整します。</p>
<p><strong>服薬の中止や減量を当院からおすすめすることはありません。</strong>お薬のことは必ず主治医にご相談ください。</p>`],
      ['ご来院にあたって', `<p>通院中の方は、主治医の治療と並行して施術を行います。外出や待ち時間に不安がある方は、ご予約の際にお申し付けください。できるだけ配慮いたします。</p>
<p>つらい気持ちが強いとき、発作がおさまらないときは、施術より先に、主治医や医療機関にご相談ください。</p>`],
      ['料金', `<p>うつ病・パニック症にともなう症状は、鍼灸の保険診療（療養費）の対象外のため、<strong>自由診療</strong>となります（鍼灸治療 4,000円＋初診料 3,000円）。</p>`],
    ],
  },
  {
    slug: 'keisei-shinkei-kin', short: '頸性神経筋症候群（首こり病）',
    title: '頸性神経筋症候群（首こり病）の鍼灸｜国立・府中・国分寺',
    h1: '頸性神経筋症候群（首こり病）の鍼灸',
    desc: '国立・府中・国分寺エリア（西国分寺駅徒歩圏内）の鍼灸院。首こりから頭痛・めまい・自律神経の不調が続く頸性神経筋症候群（首こり病）に、首の深い筋肉と全身の状態を診る鍼灸施術で向き合います。',
    lead: 'ひどい首こりとともに、頭痛やめまい、だるさ、気分の落ち込みまで続いている。そんな方は、首の状態から見直してみませんか。',
    checks: ['首こり・肩こりがひどい', '頭痛・頭が重い感じが続く', 'めまい・ふらつきがある', '目が疲れる、光がまぶしい', '動悸がする、汗をかきやすい', 'よく眠れない、だるさが抜けない', '気分が落ち込みやすい'],
    sections: [
      ['頸性神経筋症候群（首こり病）とは', `<p>首の筋肉の過度な緊張や異常が、首のこりだけでなく、頭痛・めまい・自律神経の不調・気分の落ち込みなど、首以外の症状にもつながっているとする考え方で、脳神経外科医によって提唱された病名です。「首こり病」とも呼ばれます。</p>
<p>一般的な診断名として広く定着しているものではありませんが、首のこりと全身の不調との関係に注目した考え方として知られています。</p>`],
      ['当院の鍼灸の考え方', `<p>首の後ろの深い筋肉（後頭下筋群など）や、肩・背中の筋肉の状態を、触診で丁寧に確認します。首だけでなく、姿勢や背中・胸まわりの硬さも原因になるため、仰向け・うつ伏せの両面から全身に施術します。</p>`],
      ['保険診療の対象になる場合があります', `<p>首から肩・腕にかけての痛みやしびれ（頸腕症候群）や、むち打ち後の首の痛み（頸椎捻挫後遺症）として、医師が鍼灸治療に同意した場合は、保険診療（療養費）の対象になります。対象かどうか分からない場合は、お電話でご相談ください。</p>
<p>頭痛やめまいが急に強くなった、手足に力が入らないなどの症状があるときは、すぐに医療機関を受診してください。</p>`],
      ['料金', `<p>保険診療の場合は1術 1,760円／2術 1,930円（療養費の算定額）、自由診療の場合は鍼灸治療 4,000円です（いずれも別途初診料）。詳しくは<a href="/#price">料金案内</a>をご覧ください。</p>`],
    ],
  },
  {
    slug: 'futei-shuso', short: '不定愁訴',
    title: '不定愁訴の鍼灸｜国立・府中・国分寺の鍼灸院',
    h1: '不定愁訴の鍼灸',
    desc: '国立・府中・国分寺エリア（西国分寺駅徒歩圏内）の鍼灸院。頭が重い、疲れやすい、肩がこる、眠れないなど、原因がはっきりしない不定愁訴に、西洋医学と東洋医学の両面から全身を診る鍼灸施術で向き合います。',
    lead: '「どこが悪いのか、自分でもうまく説明できない」。そんな不調こそ、時間をかけて伺い、全身から見立てます。',
    checks: ['頭が重い、すっきりしない', '疲れやすく、休んでも回復しない', '肩こり・腰の重だるさが続く', '眠れない、朝起きられない', '胃もたれや便通の乱れがある', '冷えやむくみが気になる', '検査では「異常なし」と言われた'],
    sections: [
      ['不定愁訴とは', `<p>はっきりとした原因が見つからないまま、頭痛・肩こり・疲労感・不眠・冷え・胃腸の不調など、いくつもの自覚症状が続く状態を「不定愁訴」といいます。日によって症状が変わったり、ひとつ良くなると別の場所がつらくなったりすることもあります。</p>`],
      ['当院の鍼灸の考え方', `<p>症状をひとつずつ伺い、筋肉の緊張・姿勢・お腹の状態・脈などを確認します。解剖学・神経学にもとづく西洋医学の視点と、体質を診る東洋医学の視点を組み合わせ、症状の出ている場所だけでなく全身に施術します。</p>
<p>新しい症状や強い症状がある場合には、ほかの病気が隠れていないか、医療機関の受診をおすすめすることがあります。</p>`],
      ['料金', `<p>不定愁訴は、鍼灸の保険診療（療養費）の対象外のため、<strong>自由診療</strong>となります（鍼灸治療 4,000円＋初診料 3,000円）。腰痛症・頸腕症候群など保険の対象となる症状がある場合はご相談ください。</p>`],
    ],
  },
  {
    slug: 'trigger-point', short: 'トリガーポイント鍼治療',
    title: 'トリガーポイント鍼治療｜国立・府中・国分寺の鍼灸院',
    h1: 'トリガーポイント鍼治療<br class="sp-only">― それだけに頼らない鍼を',
    desc: '国立・府中・国分寺エリア（西国分寺駅徒歩圏内）の鍼灸院。肩こり・腰痛・坐骨神経痛・緊張型頭痛など筋肉由来の痛みに、トリガーポイントへの鍼と、原因を見立てた全身への鍼を組み合わせて施術します。保険診療にも対応。',
    lead: '痛む場所の「しこり」に鍼をするだけで終わらせず、なぜそこが硬くなったのかまで見立てて施術します。',
    checks: ['慢性的な肩こり・首のこり', '腰痛・お尻から脚にかけての痛み', '頭が締めつけられるような頭痛', '五十肩・腕の痛みやしびれ', 'マッサージをしてもすぐ戻ってしまう'],
    sections: [
      ['トリガーポイントとは', `<p>トリガーポイントとは、筋肉の中にできる硬く過敏な部分のことです。押すと強く痛むだけでなく、離れた場所にまで痛みやしびれを感じさせる（関連痛）のが特徴です。トリガーポイント鍼治療は、このポイントに直接鍼を刺して、筋肉の緊張をゆるめる治療法です。</p>`],
      ['当院の考え方：トリガーポイントだけに頼らない', `<p>トリガーポイントへの鍼は、筋肉が原因の痛みに対して、当院でも用いる手段のひとつです。ただ、痛む場所や硬い場所だけに鍼をする方法では、そこが硬くなった原因（姿勢のくせ、別の部位の筋肉の緊張、神経の問題、自律神経の乱れなど）が残り、症状を繰り返すことがあります。</p>
<p>そこで当院では、問診と検査で原因を見立てたうえで、トリガーポイントへの施術と全身への施術を組み合わせています。仰向け・うつ伏せの両面から、40〜50分かけて施術します。</p>`],
      ['保険診療（療養費）の対象になる症状', `<p>神経痛・腰痛症・五十肩・頸腕症候群・頸椎捻挫後遺症・リウマチなどで、医師が鍼灸治療に同意した場合は保険診療の対象となります。同意書の取り方もご案内します。</p>`],
      ['料金', `<p>保険診療の場合は1術 1,760円／2術 1,930円（療養費の算定額）、自由診療の場合は鍼灸治療 4,000円です（いずれも別途初診料）。詳しくは<a href="/#price">料金案内</a>をご覧ください。</p>`],
    ],
  },
  {
    slug: 'datsu-trigger-point', short: '脱・トリガーポイント™とは',
    title: '脱・トリガーポイント™とは｜保険と自費を見極める鍼治療',
    ogTitle: '脱・トリガーポイント™とは｜痛みの闇から、光を考える。',
    h1: '脱・<wbr>トリガーポイント™<wbr>とは',
    catch: '痛みの闇から、光を考える。',
    desc: '脱・トリガーポイント™とは、ゆみメディカル鍼灸サロン（東京都府中市）が提唱する鍼治療のスタンスです。まず症状をうかがい、健康保険（療養費）か自費かを見極めて、お一人おひとりに合わせた鍼治療をご提案します。',
    lead: '脱・トリガーポイント™とは、ゆみメディカル鍼灸サロン（東京都府中市）が提唱する、鍼治療のスタンスです。「どこに打つか」より先に「どんな症状で、どの制度が使えそうか」から考えます。症状をうかがい、健康保険（療養費）の対象になりそうか、自費が合うかを見極めたうえで、お一人おひとりに合わせた鍼治療をご提案します。',
    about: { '@type': 'DefinedTerm', name: '脱・トリガーポイント', description: 'ゆみメディカル鍼灸サロンが提唱する、鍼治療のスタンス。症状をうかがい、健康保険（療養費）の対象になりそうか、自費が合うかを見極めたうえで、一人ひとりに合わせた鍼治療を提案する。' },
    noNote: true,
    checks: null,
    sections: [
      ['大切にしている4つのこと', `<dl class="point-list">
        <div><dt><span>技術の話より、</span>症状を聞くことから</dt><dd>いつから、どんなときにつらいのか。これまでの治療や服薬の状況もあわせてうかがいます。</dd></div>
        <div><dt><span>痛む点より、</span>からだ全体の見立てから</dt><dd>問診と検査で原因を見立て、仰向け・うつ伏せの両面から全身を診ていきます。</dd></div>
        <div><dt><span>自費のメニューより、</span>保険が使えるかの確認から</dt><dd>健康保険を使える可能性があれば、先にお伝えします。同意書の取り方もご案内します。</dd></div>
        <div><dt><span>通う回数より、</span>今、必要かどうかから</dt><dd>鍼灸の適応外と判断した場合は、無理に施術せず、医療機関の受診をおすすめします。</dd></div>
      </dl>`],
      ['保険か自費かを、どう見極めるか', `<dl class="point-list">
        <div><dt>保険診療（療養費）</dt><dd>神経痛、リウマチ、頸腕症候群、五十肩、腰痛症、頸椎捻挫後遺症など、慢性的な痛みがある場合です。医師の同意書が必要です。<br>1術 1,760円／2術 1,930円、初診料 2,300円</dd></div>
        <div><dt>自由診療（自費）</dt><dd>痛みやしびれをともなわない不調など、保険の対象にならない場合です。理由と費用を、施術の前にご説明します。<br>鍼灸治療 4,000円、初診料 3,000円</dd></div>
      </dl>
      <p class="note">※保険の支給の可否は、保険者（健康保険組合など）が決定します。同意書があっても対象とならない場合があります。<br>※保険診療の料金は療養費の算定額です。症状や頻度などにより追加料金をいただく場合があります。詳しくは<a href="/#price">料金案内</a>をご覧ください。<br>※同じ症状に対して、保険診療と自由診療を同日に併用することはできません。</p>`],
      ['ご相談から施術まで', `<ol class="insurance-steps">
        <li><span>1</span>お電話で、症状と保険診療のご希望をお聞かせください。</li>
        <li><span>2</span>保険の対象になりそうな場合は、同意書の用紙と依頼方法をご案内します。</li>
        <li><span>3</span>問診・検査のうえ、見立てと施術内容、費用をご説明します。</li>
        <li><span>4</span>施術を行います（約40〜50分）。</li>
      </ol>`],
      ['よくあるご質問', `<dl class="point-list">
        <div><dt>トリガーポイントへの鍼はしないのですか？</dt><dd>必要と判断した場合は行います。手法を否定するものではなく、それだけに頼らないという考え方です。詳しくは<a href="/shoujou/trigger-point.html">トリガーポイント鍼治療</a>のページをご覧ください。</dd></div>
        <div><dt>鍼治療に健康保険は使えますか？</dt><dd>神経痛や腰痛症などの慢性的な痛みで、医師の同意書がある場合に、療養費として対象になります。支給の可否は保険者が決定します。</dd></div>
        <div><dt>保険か自費か、自分ではわかりません。</dt><dd>わからないままで大丈夫です。お電話で症状をうかがい、どちらが合いそうかをご案内します。</dd></div>
      </dl>`],
    ],
  },
  {
    slug: 'who-tekiou', short: 'WHOが示す鍼灸の適応疾患',
    title: 'WHOが示す鍼灸の適応疾患｜国立・府中・国分寺の鍼灸院',
    h1: 'WHO（世界保健機関）が示す<br class="sp-only">鍼灸の適応疾患',
    desc: 'WHO（世界保健機関）が鍼灸の適応として示した疾患の一覧です。国立・府中・国分寺エリア（西国分寺駅徒歩圏内）のゆみメディカル鍼灸サロンでは、医療機関と連携しながら、これらの症状の施術のご相談を承っています。',
    lead: '鍼灸は、痛みだけでなく、自律神経・内科・婦人科など幅広い症状が対象になります。WHOが鍼灸の適応として示した疾患をご紹介します。',
    checks: null,
    who: [
      ['神経系疾患', '神経痛・神経麻痺・痙攣・脳卒中後遺症・自律神経失調症・頭痛・めまい・不眠・神経症'],
      ['運動器系疾患', '関節炎・リウマチ・頸肩腕症候群・頸椎捻挫後遺症・五十肩・腱鞘炎・腰痛・外傷の後遺症（骨折・打撲・むち打ち・捻挫）'],
      ['循環器系疾患', '心臓神経症・動脈硬化症・高血圧症・低血圧症・動悸・息切れ'],
      ['呼吸器系疾患', '気管支炎・喘息・風邪および予防'],
      ['消化器系疾患', '胃腸病（胃炎・消化不良・胃下垂・胃酸過多・下痢・便秘）・胆のう炎・肝機能障害・肝炎・胃十二指腸潰瘍・痔'],
      ['代謝・内分泌系疾患', 'バセドウ病・糖尿病・痛風・脚気・貧血'],
      ['生殖・泌尿器系疾患', '膀胱炎・尿道炎・性機能障害・尿閉・腎炎・前立腺肥大'],
      ['婦人科系疾患', '更年期障害・乳腺炎・白帯下・生理痛・月経不順・冷え性・血の道症・不妊'],
      ['耳鼻咽喉科系疾患', '中耳炎・耳鳴り・難聴・メニエール病・鼻出血・鼻炎・蓄膿症・咽喉頭炎・扁桃炎'],
      ['眼科系疾患', '眼精疲労・仮性近視・結膜炎・疲れ目・かすみ目・ものもらい'],
      ['小児科疾患', '小児神経症（夜泣き・かんむし・夜驚・消化不良・偏食・食欲不振・不眠）・小児喘息・アレルギー性湿疹・耳下腺炎・夜尿症・虚弱体質の改善'],
    ],
    sections: [
      ['「適応」の意味について', `<p>ここでいう「適応」とは、鍼灸の施術の対象になりうる、という意味です。すべての方に同じ効果があることを保証するものではなく、効果のあらわれ方には個人差があります。</p>
<p>病気の診断と治療は医師が行うものです。当院では、まだ医療機関を受診していない方には受診をおすすめし、通院中の方は主治医の治療と並行して施術を行います。急な強い痛み、発熱、意識の異常など、緊急性が疑われる症状がある場合は、すぐに医療機関を受診してください。</p>`],
      ['当院で特に多いご相談', `<p>当院では、上記の疾患のご相談をお受けしています。なかでも、次のようなご相談を多くいただいています。</p>`],
    ],
  },
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = (s) => s.replace(/<[^>]+>/g, '');
const KEY = ['jiritsu-shinkei', 'kounenki', 'utsu-panic', 'keisei-shinkei-kin', 'futei-shuso', 'trigger-point'];
const bySlug = Object.fromEntries(PAGES.map((p) => [p.slug, p]));

const symptomNav = (current) => `<ul class="page-links">
${PAGES.filter((p) => p.slug !== current).map((p) => `      <li><a href="/shoujou/${p.slug}.html">${p.short}</a></li>`).join('\n')}
    </ul>`;

const PHONE_ICON = '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>';
const PIN_ICON = '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>';

function page(p) {
  const url = `${SITE}/shoujou/${p.slug}.html`;
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        '@id': `${url}#page`,
        url, name: p.title, description: p.desc, inLanguage: 'ja',
        about: { '@type': 'MedicalCondition', name: p.short },
        provider: { '@id': `${SITE}/#clinic` },
        isPartOf: { '@type': 'WebSite', url: `${SITE}/`, name: NAME },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'トップ', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: p.short, item: url },
        ],
      },
    ],
  };
  if (p.slug === 'trigger-point') ld['@graph'][0].about = { '@type': 'MedicalTherapy', name: 'トリガーポイント鍼治療' };
  if (p.about) ld['@graph'][0].about = p.about;
  if (p.slug === 'who-tekiou') ld['@graph'][0].about = { '@type': 'MedicalTherapy', name: '鍼灸' };

  const checks = p.checks ? `
  <section class="section page-section">
    <div class="container narrow">
      <h2 class="page-h2">こんなお悩みはありませんか</h2>
      <ul class="worry-list worry-list--compact">
${p.checks.map((c) => `        <li>${c}</li>`).join('\n')}
      </ul>
    </div>
  </section>` : '';

  const who = p.who ? `
  <section class="section page-section">
    <div class="container narrow">
      <h2 class="page-h2">WHOが鍼灸の適応として示した疾患</h2>
      <dl class="who-list">
${p.who.map(([k, v]) => `        <div><dt>${k}</dt><dd>${v}</dd></div>`).join('\n')}
      </dl>
      <p class="note">※WHO（世界保健機関）が鍼灸療法の適応疾患として示したものとして、国内の鍼灸団体などで広く紹介されている一覧をもとに、病名を現在の表記に改めて掲載しています。</p>
    </div>
  </section>` : '';

  const secs = p.sections.map(([h, body], i) => `
  <section class="section page-section${i % 2 === 0 ? ' page-section--soft' : ''}">
    <div class="container narrow">
      <h2 class="page-h2">${h}</h2>
      ${body}${p.slug === 'who-tekiou' && h === '当院で特に多いご相談' ? `
      <ul class="page-links">
${KEY.map((s) => `        <li><a href="/shoujou/${s}.html">${bySlug[s].short}</a></li>`).join('\n')}
      </ul>` : ''}
    </div>
  </section>`).join('');

  return `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(p.title)}｜${NAME}</title>
  <meta name="description" content="${esc(p.desc)}">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="article">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${p.ogTitle ? esc(p.ogTitle) : `${esc(p.title)}｜${NAME}`}">
  <meta property="og:description" content="${esc(p.desc)}">
  <meta property="og:image" content="${SITE}/images/og-image.jpg">
  <meta property="og:site_name" content="${NAME}">
  <meta property="og:locale" content="ja_JP">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">
${JSON.stringify(ld, null, 2)}
  </script>
  <meta name="theme-color" content="#6c4a94">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&family=Noto+Serif+JP:wght@500;700&display=swap" rel="stylesheet">
  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" type="image/png" sizes="192x192" href="/images/icon-192.png">
  <link rel="apple-touch-icon" href="/images/apple-touch-icon.png">
  <link rel="stylesheet" href="/css/style.css">
  <script>document.documentElement.classList.add('js')</script>
</head>
<body class="subpage">

<!-- このページは scripts/build-pages.mjs から生成しています（直接編集してもOKですが、再生成すると上書きされます） -->
<header class="site-header" id="top">
  <div class="header-inner">
    <a href="/" class="logo" aria-label="${NAME} トップへ">
      <img class="logo-mark" src="/images/logo.png" alt="" width="44" height="44">
      <span class="logo-text">
        <span class="logo-sub">国立・府中・国分寺の鍼灸院</span>
        <span class="logo-main">${NAME}</span>
      </span>
    </a>
    <a href="tel:0423594551" class="header-tel">
      <span class="header-tel-label">ご予約・ご相談</span>
      <span class="header-tel-num">042-359-4551</span>
    </a>
    <button class="nav-toggle" aria-controls="global-nav" aria-expanded="false">
      <span class="nav-toggle-bar"></span>
      <span class="visually-hidden">メニューを開く</span>
    </button>
  </div>
  <nav class="global-nav" id="global-nav" aria-label="メインメニュー">
    <ul>
      <li><a href="/#reasons">当院の強み</a></li>
      <li><a href="/#symptoms">対応症状</a></li>
      <li><a href="/#flow">はじめての方へ</a></li>
      <li><a href="/#price">料金案内</a></li>
      <li><a href="/#director">院長挨拶</a></li>
      <li><a href="/#access">アクセス・診療時間</a></li>
    </ul>
    <a href="tel:0423594551" class="btn btn-primary nav-cta">電話で予約する　042-359-4551</a>
  </nav>
</header>

<main>
  <div class="page-hero">
    <div class="container narrow">
      <nav class="breadcrumb" aria-label="現在地"><ol><li><a href="/">トップ</a></li><li><a href="/#symptoms">対応症状</a></li><li aria-current="page">${p.short}</li></ol></nav>
      <p class="section-eyebrow">Acupuncture</p>
      <h1 class="page-title">${p.h1}</h1>${p.catch ? `
      <p class="page-catch">${p.catch}</p>` : ''}
      <p class="page-lead">${p.lead}</p>
      <p class="page-area">${PIN_ICON}<span>西国分寺駅より徒歩圏内／${AREA}</span></p>
    </div>
  </div>
${checks}${who}${secs}

  <section class="section page-section">
    <div class="container narrow">
      <h2 class="page-h2">ほかの症状・施術について</h2>
      ${symptomNav(p.slug)}${p.noNote ? '' : `
      <p class="note">効果のあらわれ方には個人差があります。「必ず治る」といったお約束はいたしません。お体の状態を正直にお伝えし、納得いただいたうえで施術を始めます。</p>`}
    </div>
  </section>

  <section class="cta" aria-labelledby="cta-title">
    <div class="container cta-inner">
      <h2 id="cta-title" class="cta-title">まずはお電話でご相談ください</h2>
      <p class="cta-text">${AREA}からも通院いただいています。<br class="pc-only">施術前のご質問だけでも構いません。</p>
      <a href="tel:0423594551" class="btn btn-white btn-lg">${PHONE_ICON}042-359-4551</a>
      <p class="cta-sub">完全予約制／施術中はお電話に出られないことがあります。時間をおいておかけ直しください。</p>
    </div>
  </section>
</main>

<footer class="site-footer">
  <div class="container footer-inner">
    <p class="footer-name"><img class="footer-logo" src="/images/logo.png" alt="" width="40" height="40">${NAME}</p>
    <p class="footer-address">東京都府中市武蔵台2-18-22-102　TEL 042-359-4551</p>
    <ul class="footer-nav">
      <li><a href="/">トップ</a></li>
${PAGES.map((x) => `      <li><a href="/shoujou/${x.slug}.html">${x.short}</a></li>`).join('\n')}
      <li><a href="/#access">アクセス</a></li>
    </ul>
    <p class="copyright"><small>&copy; <span id="year">2026</span> ${NAME}</small></p>
  </div>
</footer>

<div class="fixed-cta" aria-label="予約・お問い合わせ">
  <a href="tel:0423594551" class="fixed-cta-tel">${PHONE_ICON}<span><small>電話で予約・相談</small>042-359-4551</span></a>
  <a href="/#access" class="fixed-cta-sub">${PIN_ICON}<span>時間・地図</span></a>
</div>

<script src="/js/main.js" defer></script>
</body>
</html>
`;
}

await mkdir(join(ROOT, 'shoujou'), { recursive: true });
for (const p of PAGES) {
  await writeFile(join(ROOT, 'shoujou', `${p.slug}.html`), page(p));
  console.log('wrote', p.slug);
}
