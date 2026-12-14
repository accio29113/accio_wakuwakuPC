'use strict';

// 選んだ範囲の前後の空白（ダブルクリックで入りやすい）は ぶんには数えない
function trimSel(el){
  let s = el.selectionStart, e = el.selectionEnd;
  const v = el.value;
  while (s < e && /\s/.test(v[s])) s++;
  while (e > s && /\s/.test(v[e - 1])) e--;
  return [s, e];
}

const dragMarks = [
  ['★', 'ほし'], ['♥', 'ハート'], ['●', 'まる'],
  ['▲', 'さんかく'], ['◆', 'ひしがた']
];

function dragRound(){
  const mark = pick(dragMarks.filter(item => item !== run.last));
  run.last = mark;
  const targets = shuffle([mark, ...shuffle(dragMarks.filter(item => item !== mark)).slice(0, level + 1)]);
  showQuestion(mark[0] + ' ' + mark[1], 'の はこまで はこぼう！');
  $('playfield').innerHTML =
    '<div class="drag-board"><div class="drag-start"><div id="drag-card" aria-label="' + mark[1] +
    'の カード">' + ms(mark[0]) + '</div></div><div class="drop-boxes">' +
    targets.map(([icon, name]) => '<div class="drop-box" data-mark="' + name + '"><span aria-hidden="true">' +
      ms(icon) + '</span><small>' + name + '</small></div>').join('') + '</div></div>';
  const card = $('drag-card');
  let pointer = null;
  let startX, startY;

  function resetDrag(){
    pointer = null;
    card.style.transform = '';
    card.classList.remove('dragging');
  }

  card.onpointerdown = event => {
    if (!run || run.paused || run.locked || pointer !== null || event.button !== 0) return;
    event.preventDefault();
    pointer = event.pointerId;
    startX = event.clientX;
    startY = event.clientY;
    card.setPointerCapture(pointer);
    card.classList.add('dragging');
  };
  card.onpointermove = event => {
    if (event.pointerId !== pointer) return;
    card.style.transform = 'translate(' + (event.clientX - startX) + 'px,' + (event.clientY - startY) + 'px)';
  };
  card.onpointerup = event => {
    if (event.pointerId !== pointer) return;
    const box = document.elementsFromPoint(event.clientX, event.clientY)
      .map(element => element.closest('.drop-box'))
      .find(Boolean);
    resetDrag();
    if (!box && Math.hypot(event.clientX - startX, event.clientY - startY) < 6) return;
    if (box?.dataset.mark === mark[1]) {
      box.classList.add('matched');
      success(mark[1] + 'の はこに はこべたね！', box);
      card.style.visibility = 'hidden';
    } else {
      miss();
    }
  };
  card.onlostpointercapture = resetDrag;
}

const selectionWords = [
  ['ねこ', 'いぬ', 'そら', 'ほし', 'くも', 'はな'],
  ['えんぴつ', 'ひまわり', 'おにぎり', 'うさぎ', 'たんぽぽ', 'おんがく'],
  ['にじいろの とり', 'こうえんの すべりだい', 'おおきな きの した', 'あさの おさんぽ', 'つきと ほしの よる']
];

function selectionRound(){
  const copying = game === 5;
  const word = pick(selectionWords[level].filter(item => item !== run.last));
  run.last = word;
  const before = pick(['あめ　', 'ゆき　', 'うみ　']);
  const after = pick(['　もり', '　やま', '　みち']);
  const original = before + word + after;
  showQuestion('「' + word + '」', copying ? 'だけを えらんで コピーしよう！' : 'だけを えらんで Delete で けそう！');
  $('playfield').innerHTML =
    '<div class="editing-board"><ol class="editing-steps"><li>おだいの もじだけを ドラッグして えらぶ</li>' +
    (copying
      ? '<li><kbd>Ctrl</kbd> + <kbd>C</kbd>（Mac は <kbd>⌘</kbd> + <kbd>C</kbd>）で コピー</li><li>したの わくを クリックして <kbd>Ctrl</kbd> + <kbd>V</kbd>（Mac は <kbd>⌘</kbd> + <kbd>V</kbd>）</li>'
      : '<li><kbd>Delete</kbd> キーで けす（Mac は <kbd>delete</kbd>）</li>') +
    '</ol><label for="selection-source">ここから えらぼう</label>' +
    '<textarea id="selection-source" rows="2" spellcheck="false"' + (copying ? ' readonly' : '') + '></textarea>' +
    (copying ? '<label for="paste-target">ここに はりつけよう</label><textarea id="paste-target" rows="2" spellcheck="false"></textarea>' : '') + '</div>';

  const source = $('selection-source');
  source.value = original;
  // Match the exact span, even when several characters have the same appearance.
  const correctSpan = () => {
    const [s, e] = trimSel(source);
    return s === before.length && e === before.length + word.length;
  };
  const active = () => run && !run.locked && !run.paused;

  if (!copying) {
    source.addEventListener('keydown', event => {
      if (!active()) return;
      if (event.isComposing || event.keyCode === 229 || event.key === 'Process') {
        $('feedback').innerHTML = '「<ruby>半角英数<rt>はんかくえいすう</rt></ruby>」に かえてから、キーを おしてね。';
        return;
      }
      const mac = /Mac|iPhone|iPad/.test(navigator.platform);
      if (event.key === 'Backspace' && !mac) {
        event.preventDefault();
        $('feedback').textContent = 'この もんだいは Delete キーで けそう。';
        return;
      }
      if (event.key !== 'Delete' && !(event.key === 'Backspace' && mac)) return;
      event.preventDefault();
      if (!correctSpan()) return miss();
      source.setRangeText('', before.length, before.length + word.length, 'start');
      source.readOnly = true;
      success('えらんだ もじだけを けせたね！', source);
    });
    source.addEventListener('beforeinput', event => event.preventDefault());
    source.addEventListener('input', () => {
      if (active()) source.value = original;
    });
    return;
  }

  const target = $('paste-target');
  let copied = false;
  source.addEventListener('copy', event => {
    if (!active()) return;
    copied = correctSpan();
    if (!copied) {
      event.preventDefault();
      miss();
      return;
    }
    showQuestion('「' + word + '」', 'を したの わくに はりつけよう！');
    $('feedback').textContent = 'コピーできたね！';
  });
  target.addEventListener('paste', event => {
    event.preventDefault();
    if (!active()) return;
    if (!copied || (event.clipboardData?.getData('text/plain') || '').trim() !== word) return miss();
    target.value = word;
    target.readOnly = true;
    success('コピーした もじを はりつけられたね！', target);
  });
  target.addEventListener('beforeinput', event => event.preventDefault());
  target.addEventListener('input', () => {
    if (active()) target.value = '';
  });
}
