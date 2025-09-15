
// 動画切り替え
function changeVideo(videoID) {
  const player = document.getElementById('movie-player');
  player.src = `https://www.youtube.com/embed/${videoID}`;
}

// 選択中のボタン色変更
function selectButton(button) {
  const buttons = document.querySelectorAll('.video-buttons button');
  buttons.forEach(btn => btn.classList.remove('active'));
  button.classList.add('active');
}

// ページ読み込み時に1番目のボタンを選択状態にする
window.addEventListener('DOMContentLoaded', () => {
  const firstButton = document.querySelector('.video-buttons button');
  if (firstButton) {
    firstButton.classList.add('active');
  }
});

// キャストモーダル
const characters = {
  "actor1": {
    name: "ジェイク・サリー",
    characterImg: "images/1.jpg",
    desc: "前作では人間とナヴィのDNAをかけ合わせた肉体“アバター”に意識を移し、パンドラの星を調査するミッションを受ける。やがて、神秘的な世界に魅了され、ナヴィたちと共に人類の侵略に立ち向かうことで、パンドラの一員となった。本作では、妻のネイティリとの間に家族が増え、子供たちと共に暮らしている。",
    actor: "サム・ワーシントン",
    actorImg: "images/1a.jpg",
    comment: "『アバター』はただの映画ではなく、家族の物語です。ジェイクとして、父親として、愛する者を守るために戦う姿を描きました。13年ぶりの続編で、さらに深い絆と感情が描かれています。観客の皆さんにもその思いが伝わることを願っています。",
    profile: "1976年8月2日生まれ<br>主な映像出演作品<br>「ターミネーター４」（2009）<br>「アバター」（2009）<br>「ギャング・オブ・アメリカ」（2021）"
  },
    "actor2": {
    name: "ネイティリ",
    characterImg: "images/2.jpg",
    desc: "パンドラの原住民であるナヴィのオマティカヤ族の女性。獰猛な動物に襲われたジェイクを救ったことで出会う。人類を侵略者として敵視しており、当初はジェイクにも冷たい態度をとっていたが、やがて心の距離を縮めていき、恋に落ちる。本作ではジェイクと夫婦になり、子どもをもうけている。",
    actor: "ゾーイ・サルダナ",
    actorImg: "images/2a.jpg",
    comment: "今回の作品では、水中での演技と呼吸テクニックに挑戦しました。最初は怖かったものの、慣れてくるにつれて“想像を超える楽しさ”を感じるようになりました。また、パンデミック後の今だからこそ、スタッフやキャストが注いだ愛情や技術の結晶を映画館で体感してほしいです。",
    profile: "1978年6月19日生まれ<br>主な映像出演作品<br>「アバター」（2009）<br>「ガーディアンズ・オブ・ギャラクシー」（2014～）"
  },
    "actor3": {
    name: "ネテヤム",
    characterImg: "images/3.jpg",
    desc: "ジェイク一家の長男。弟たちを守るため、そして一族の次期リーダーとなるために成長していく。",
    actor: "ジェイミー・フラタース",
    actorImg: "images/3a.jpg",
    comment: "16歳のときに役をオーディションでつかみ、撮影前は車のディーラーで働いていました。撮影中に突然“アバターの世界へ飛び込んだ”と実感した瞬間があり、信じられないほどの幸運と成長を感じています。",
    profile: "2000年7月7日生まれ<br>主な映像出演作品<br>「スヘルデの戦い」（2020）"
  },
    "actor4": {
    name: "ロアク",
    characterImg: "images/4.jpg",
    desc: "ジェイク一家の次男。未知なる海の生物と積極的にコミュニケーションをとる様子が描かれている一方で、「よそ者なんか眼中にない」と他の部族と対立するなど問題児な一面も。",
    actor: "ブリテン・ダルトン",
    actorImg: "images/4a.jpg",
    comment: "デビュー作から何年も経って、まさか『アバター』で重要な役を務めることになるとは思ってもみませんでした。撮影を通してロアクとして成長し、パンドラの海の世界に触れるたび心が揺さぶられました。",
    profile: "2001年12月12日生まれ<br>主な映像出演作品<br>「レディ・プレイヤー1」（2018）"
  },
    "actor5": {
    name: "キリ",
    characterImg: "images/5.jpg",
    desc: "ジェイク一家の養子で、物語の鍵を握る少女。<br>グレース博士のアバターから生まれた少女で自然との強い結びつきを持ち、エイワと共に生きることを重んじる。",
    actor: "シガーニー・ウィーヴァー",
    actorImg: "images/5a.jpg",
    comment: "14歳の少女を“演じる”のではなく、“なり切る”という挑戦でした。実際に高校に足を運んで、生徒たちの声の質や歩き方、感情の揺らぎを観察したんです。キリは自然の中でこそリラックスできる、スピリチュアルな存在。そうした内面の葛藤を自分の身体で再現する作業は、本当に刺激的でした。",
    profile: "1949年10月8日生まれ<br>主な映像出演作品<br>「エイリアン」シリーズ（1979～）<br>「ゴースト・バスターズ」（1984）<br>「アバター」（2009）"
  },
    "actor6": {
    name: "トゥク",
    characterImg: "images/6.jpg",
    desc: "ジェイク一家の末っ子。好奇心旺盛な8歳。",
    actor: "トリニティ・ブリス",
    actorImg: "images/6a.jpg",
    comment: "オーディションの通知をもらったのは7歳のとき。<br>スタジオには早く着いてしまったほどワクワクしていました。ジェームズ・キャメロン監督と出会ったときも信じられない気持ちでした。トゥクは小さくても勇気あふれるキャラクター。彼女を演じられたことが本当に幸運で、今でも夢の続きを見ているようです。",
    profile: "2009年5月11日生まれ<br>主な映像出演作品<br>「アバター：ウェイ・オブ・ウォーター」（2022）"
  },
    "actor7": {
    name: "スパイダー",
    characterImg: "images/7.jpg",
    desc: "地球人の子ども。幼かったためパンドラに取り残され、ジェイク家の養子となった。<br>キリからは、特別な愛情を抱かれている。",
    actor: "ジャック・チャンピオン",
    actorImg: "images/7a.jpg",
    comment: "撮影初日、“スパイダー”としてナヴィたちに動きを教えるシーンで、まるで演劇のような一体感を感じました。自分もキャラクターも成長しながら作り上げた4年以上の旅ですが、完成作を観たときの感動は言葉になりませんでした。",
    profile: "2004年11月16日生まれ<br>主な映像出演作品<br>「スクリーム6」（2023）"
  },
    "actor8": {
    name: "トノワリ",
    characterImg: "images/8.jpg",
    desc: "海の部族・メトカイナ族のリーダー。<br>森を追われたジェイク一家に救いの手を差し伸べる。",
    actor: "クリフ・カーティス",
    actorImg: "images/8a.jpg",
    comment: "この物語には“クレイジーなほどのマジックがあった”と感じました。撮影現場では、ただの映画を超える“まさに“スピリチュアルな体験”として、海の深淵と部族の絆を演じられたことに心から感謝しています",
    profile: "1968年7月27日生まれ<br>主な映像出演作品<br>「ダイ・ハード4.0」（2007）<br>「MEG ザ・モンスター」（2018）<br>「ワイルド・スピード　スーパーコンボ」（2019）"
  },
    "actor9": {
    name: "ロナル",
    characterImg: "images/9.jpg",
    desc: "トノワリの妻で、共に一族を守る。<br>強い意志と優しさを持ち、部族の未来を見据えて行動する。",
    actor: "ケイト・ウィンスレット",
    actorImg: "images/9a.jpg",
    comment: "ジェームズ・キャメロン監督が描く“自由潜水する妊婦”という役柄、ロナル。最初にヴィジュアルを見たときは、『こんなに自由で女性らしいの？』と驚きました。潜水は1ヶ月の撮影で7分15秒を息止めするという新記録にも挑戦。精神と身体の限界を超えた体験が、私にとっても映画にとっても真の冒険でした。",
    profile: "1975年10月5日生まれ<br>主な映像出演作品<br>「タイタニック」（1997）<br>「アイリス」（2001）<br>「愛を読むひと」（2008）"
  },
    "actor10": {
    name: "ツィレヤ",
    characterImg: "images/10.jpg",
    desc: "トノワリ一家の長女。ロアクとの部族の垣根を超えた恋の行方にも注目。",
    actor: "ベイリー・バス",
    actorImg: "images/10a.jpg",
    comment: "撮影を通じて、水中での演技への恐怖が消え、自信へと変わっていきました。スタントに挑戦したことでスキューバやフリーダイビングの資格も得られたほどです。この作品に関われたこと、その世界観を皆さんと分かち合えることが嬉しいです。",
    profile: "2003年6月18日生まれ<br>主な映像出演作品<br>「アバター：ウェイ・オブ・ウォーター」（2022）"
  },
    "actor11": {
    name: "クオリッチ",
    characterImg: "images/11.jpg",
    desc: "元海兵隊の大佐。前作では人間を率いてパンドラを襲撃するも、ジェイクらとの死闘の末、絶命した。本作では、DNAの持ち主である人間の記憶が組み込まれたアバターとして復活を遂げる。",
    actor: "スティーヴン・ラング",
    actorImg: "images/11a.jpg",
    comment: "クオリッチが復活し、この物語に不可欠な存在となったと知ったとき、心底嬉しかった。彼は脇役ではなく、“アバター”にとって切り離せない闇の象徴。パフォーマンスキャプチャによって、技術と演技の両面で表現の深みが広がり、自分自身もさらなる今が問われました。",
    profile: "1952年7月11日生まれ<br>主な映像出演作品<br>「アバター」（2009）<br>「ドント・ブリーズ」（2016）"
  },
  // ここに11人分追加
};

const modal = document.getElementById("actorModal");
const closeBtn = document.querySelector(".close");

// キャラクタークリック時
document.querySelectorAll(".character").forEach(char => {
  char.addEventListener("click", () => {
    const targetId = char.getAttribute("data-actor");
    const data = characters[targetId];
    if (closeBtn) {
      closeBtn.addEventListener("click", closeModal);
}

    if (data) {
      document.getElementById("modal-character-img").src = data.characterImg;
      document.getElementById("modal-character-name").textContent = data.name;
      document.getElementById("modal-character-desc").innerHTML = data.desc;
      document.getElementById("modal-actor-name").textContent = data.actor;
      document.getElementById("modal-actor-img").src = data.actorImg;
      document.getElementById("modal-actor-comment").innerHTML = data.comment;
      document.getElementById("modal-actor-profile").innerHTML = data.profile;

      // 表示
      modal.classList.add("show");
      modal.classList.remove("hide-animation"); // 念のため
    }
  });
});

// 閉じる処理
function closeModal() {
  // まず拡大縮小アニメーションをオフ
  modal.classList.add("hide-animation");
  modal.classList.remove("show");

  // CSSのフェードアウトが終わったら hide-animation を解除
  modal.addEventListener("transitionend", function handler(e) {
    if (e.propertyName === "opacity") {
      modal.classList.remove("hide-animation");
      modal.removeEventListener("transitionend", handler);
    }
  });
}


window.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});



// staffpage背景
const breakpoints = [
  { start: 0, end: 1403, image: "../images/wp3.jpg", fixed: true },
  { start: 2150, end: Infinity, image: "../images/wp1.jpg", fixed: true },
];

// 背景更新関数
function updateBackground(scrollY) {
  for (const bp of breakpoints) {
    if (scrollY >= bp.start && scrollY <= bp.end) {
      document.body.style.setProperty("--bg-image", `url(${bp.image})`);
      document.body.style.setProperty("--bg-attachment", bp.fixed ? "fixed" : "scroll");
      break;
    }
  }
}

// 初期表示
window.addEventListener("DOMContentLoaded", () => {
  updateBackground(window.scrollY);
});

// スクロール時も更新
window.addEventListener("scroll", () => {
  updateBackground(window.scrollY);
});