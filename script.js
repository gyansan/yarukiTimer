let elapsedTime = 0;
let timerId = null;
const timefield = document.getElementById("time");

//時間経過の処理

function elapse(){
  elapsedTime += 1;
  timefield.textContent = formatTime(elapsedTime);
  if (elapsedTime % 300 === 0) {
    showMotivation();
  }
}

//スタートボタンの処理
document.getElementById("start").addEventListener("click", function(){
  if (timerId === null){
    timerId = setInterval(elapse, 1000);
  }
});

//ストップボタンの処理
document.getElementById("stop").addEventListener("click", function(){
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
});

//リセットボタンの処理
document.getElementById("reset").addEventListener("click", function(){
  elapsedTime = 0;
  timefield.textContent = formatTime(elapsedTime);
});


//時間形式関数
function formatTime(seconds) {
  const hrs = String(Math.floor(seconds / 3600)).padStart(2, '0');
  const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');
  return `${hrs}:${mins}:${secs}`;
}


const messageField = document.getElementById("message");

messageField.textContent = "今日も頑張ろう！";

// メッセージ集（カテゴリごとに分ける）
const messages = {
  short: [
    "いいペースだね！",
    "どんどんいこう！",
    "その調子！",
    "1分1秒が未来を変える。",
    "継続は力なり。",
    "今の自分に負けないことが一番大事。",
    "失敗してもいい、やめなければ進んでる！",
    "まずは1歩、それが全ての始まり。",
    "集中できてるだけで、すごいこと。",
    "時間を大事にしてる君は、もうかっこいい。",
    "5分続けられたら、もう勝ってる。"
  ],
  middle: [
    "結構頑張ってるね！",
    "集中続いててすごい！",
    "もうひと踏ん張り！",
    "努力は裏切らない。裏切るのは大抵自分。",
    "少しずつが、いちばん強い。",
    "壁を越えた先にしか景色は変わらない。",
    "進んでいる限り、あなたは止まっていない。",
    "やめない人が一番強い。",
    "“今”の積み重ねが未来になる。",
    "誰かと比べず、昨日の自分と勝負しよう。",
    "30分もやってるあなた、もう立派。"
  ],
  long: [
    "1時間超え、お見事！",
    "集中力、爆発してるね！",
    "まさにゾーンに入ってる！",
    "継続は才能を超える。",
    "やり切った時間は裏切らない。",
    "今日の努力が、明日の自信になる。",
    "もう限界？じゃあそこからもう1歩。",
    "続けた人だけが見える景色がある。",
    "気がついたら1時間、すごすぎる。",
    "この1時間、ちゃんと君の財産になってるよ。",
    "“できる人”じゃなく“やる人”が成長する。"
  ]
};


// 励ましメッセージ表示関数
function showMotivation() {
  let category = "short";
  if (elapsedTime >= 3600) {
    category = "long";
  } else if (elapsedTime >= 1800) {
    category = "middle";
  }

  const msgArray = messages[category];
  const randomIndex = Math.floor(Math.random() * msgArray.length);
  messageField.textContent = msgArray[randomIndex];
}
