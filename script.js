// 1. ボタン要素取得
const themeBtn = document.getElementById('theme-switch');
const themeIcon = document.getElementById('theme-icon');

themeBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');

    if (currentTheme === 'dark') {
        document.documentElement.removeAttribute('data-theme');
        themeIcon.src = 'img/swicth-dark.svg';
        themeIcon.alt = 'ダークモードへ切り替え';
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeIcon.src = 'img/swicth-light.svg';
        themeIcon.alt = 'ライトモードへ切り替え';
    }
});

function calculate() {
    const memos = document.getElementsByClassName("memo");
    const prices = document.getElementsByClassName("price");
    const capas = document.getElementsByClassName("capacity");
    const resultText = document.getElementById("result-text");
    const resultDetail = document.getElementById("result-detail")
    const nagging = document.getElementById('nagging');

    let allFilled = true;
    for (let i = 0; i < prices.length; i++) {
        const pStr = prices[i].value;
        const cStr = capas[i].value;
        const pValue = Number(pStr);
        const cValue = Number(cStr);

        if (pStr === "" || cStr === "") {
            allFilled = false;
        }/* 価格と内容量が入力されるまで計算しないやつ */
    }

    const upperLimit = document.querySelectorAll('input[type="number"]');
    upperLimit.forEach(input => {
        input.addEventListener('change', () => {
            const value = Number(input.value);
            const max = Number(input.max);
            if (input.max !== "" && value > max) {
                input.value = max;

                if (input.classList.contains('price')) {
                    // 値段の入力欄（class="price"）がやらかした時
                    resultText.innerText = "値段の上限は 10000 までなんです。すんません。";
                    resultDetail.innerText = "";
                    nagging.innerText = "(1万円以上の買い物するのに、「お手頃価格ぅ♪」なんて言うとる場合か)";
                } else if (input.classList.contains('capacity')) {
                    // 内容量の入力欄（class="capacity"）がやらかした時
                    resultText.innerText = "内容量の上限は 10000 までなんです。すんません。";
                    resultDetail.innerText = "";
                    nagging.innerText = "(10kgそこらの品物を？一般家庭用に？)";
                }
            }
        });
    });
    
    if (!allFilled) {
        resultText.innerText = "( 入力待ち... )";
        resultText.style.color = "var(--text)";
        nagging.innerText = "";
        return;
    }

    const memo1 = memos[0].value || "お品物１";
    const p1 = parseFloat(prices[0].value);
    const c1 = parseFloat(capas[0].value);
    const unit1 = (parseFloat(prices[0].value) * 1.1) / parseFloat(capas[0].value);

    const memo2 = memos[1].value || "お品物２";
    const p2 = parseFloat(prices[1].value);
    const c2 = parseFloat(capas[1].value);
    const unit2 = (parseFloat(prices[1].value) * 1.1) / parseFloat(capas[1].value);

    const unit1_100 = (unit1 * 100).toFixed(1);
    const unit2_100 = (unit2 * 100).toFixed(1);

    let message = "";
    resultText.style.color = "var(--text)";
    const compith = '<span style="color: var(--h3); font-size: 20px; font-weight: bold;">';
    const spanEnd = '</span>';

    const detail = `${memo1}: 100(g/ml)あたり　 ${unit1_100}円<br>${memo2}: 100(g/ml)あたり　 ${unit2_100}円`;

    if (unit1 < unit2) {
        message = `${compith}${memo1}${spanEnd}の方がお得です！`;
        resultDetail.innerHTML = detail;
        nagging.innerText = "";

    } else if (unit2 < unit1) {
        message = `${compith}${memo2}${spanEnd}の方がお得です！`;
        resultDetail.innerHTML = detail;
        nagging.innerText = "";

    } else {
        message = "どっちも同じなんで、好きな方買うてええですわ";
        resultDetail.innerHTML = detail;
        nagging.innerText = "";
    }
    resultText.innerHTML = message;
}

const resetBotton = document.querySelectorAll('.reset');
resetBotton.forEach(button => {
    button.addEventListener('click', function () {
        const index = this.getAttribute('data-index');

        document.getElementsByClassName("memo")[index].value = "";
        document.getElementsByClassName("price")[index].value = "";
        document.getElementsByClassName("capacity")[index].value = "";

        calculate();//更新

        document.getElementsByClassName("memo")[index].focus();
    });
});

const allResetButton = document.querySelectorAll('.all-reset');
allResetButton.forEach(button => {
    button.addEventListener('click', function () {
        const inputs = document.querySelectorAll('.memo, .price, .capacity');
        inputs.forEach(input => {
            input.value = "";
        });
        calculate();

        const firstInput = document.querySelector('.memo');
        if (firstInput) firstInput.focus();

        document.getElementById('nagging').innerText = "";
    });
});


// B. すべての入力項目に「入力されたら計算関数を呼ぶ」という設定をする
const allInputs = document.querySelectorAll('.memo, .price, .capacity');
allInputs.forEach(input => {
    input.addEventListener('input', calculate);
});

talk = [
    "はぁ。夏がくる",
    "ふわとろのオムレツを作る方法を教えまっせ。たまごの中にマヨネーズいれるんです。そうしたら、油とお酢のおかげでタンパク質が結合しにくくなって、ふわとろになるんです。試してみてや！",
    "割り箸とかの鋭利なもんを捨てる時は、半分に折ってトイレットペーパーの芯とかに入れてから両端をガムテープで塞ぐと、ゴミ収集の人がケガするのを防ぐことが出来まっせ。相手を思いやってこそ人間でしょ？",
    "ユーザーはんは、猫ちゃん好きでっか？いくらにゃんこが可愛いからって猫吸いしすぎると、アレルギー発症してまうかもしれんけ、ほどほどになぁ......ぁ...ぁあっくしょ縺↑励ゅ¿縺薙ォ〒具繧！！！",
    "ホットケーキ焼くときって、卵と牛乳入れますよね？その二つ、市販のアイスで補えまっせ。溶かしたアイスを粉にバーいれてまぜまぜしたら、後は焼くだけ！さらに、マグカップに入れてレンチンすれば、カップケーキが作れまっせ！アイスの味によってはチョコ味とか抹茶味とか作れますな！"
];
const randomIndex = Math.floor(Math.random() * talk.length);
const selectedMessage = talk[randomIndex];

// 3. 画面に表示する
const goroTalkElement = document.querySelector('.goro-talk');
goroTalkElement.innerText = selectedMessage;