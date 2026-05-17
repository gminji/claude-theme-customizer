// Lightweight i18n for the static site. No build step, no deps.
// English values for token labels/descriptions live in tokens.js and are
// used as a fallback when a key is missing here.

const STORAGE_KEY = 'ctc-lang';
const DEFAULT_LANG = 'en';
const SUPPORTED = ['en', 'ko', 'ja'];

const translations = {
  en: {
    'meta.title': 'Claude Code Theme Customizer',
    'meta.description': 'Compose a Claude Code custom theme and download it as a JSON file.',
    'lang.label': 'Language',
    'lang.en': 'EN',
    'lang.ko': 'KO',
    'lang.ja': 'JA',

    'header.title': 'Claude Code Theme Customizer',
    'header.subtitle': 'Pick colors, choose a base, name your theme, and download a <code>~/.claude/themes/&lt;slug&gt;.json</code> file.',

    'form.themeName': 'Theme name',
    'form.themeNamePlaceholder': 'my-theme',
    'form.base': 'Base',
    'form.base.dark': 'dark',
    'form.base.light': 'light',
    'form.colorTokensAria': 'Color tokens',

    'token.placeholder': '#rrggbb / rgb() / ansi:red / ansi256(213)',
    'token.reset': 'Reset',

    'preview.heading': 'Preview',
    'preview.aria': 'Theme JSON preview',

    'action.download': 'Download {filename}',
    'action.copy': 'Copy JSON',
    'action.resetAll': 'Reset all',

    'hint.body': 'Save the downloaded file in <code>~/.claude/themes/</code>, then run <code>/theme</code> in Claude Code and pick it from the list. Requires Claude Code v2.1.118 or later.',

    'toast.saved': 'Saved {filename}',
    'toast.copied': 'Copied JSON to clipboard',
    'toast.copyFailed': 'Copy failed — select the JSON manually',
  },

  ko: {
    'meta.title': 'Claude Code 테마 커스터마이저',
    'meta.description': 'Claude Code 커스텀 테마를 구성하고 JSON 파일로 다운로드합니다.',
    'lang.label': '언어',
    'lang.en': 'EN',
    'lang.ko': 'KO',
    'lang.ja': 'JA',

    'header.title': 'Claude Code 테마 커스터마이저',
    'header.subtitle': '색을 고르고, 베이스를 선택하고, 테마 이름을 정한 뒤 <code>~/.claude/themes/&lt;slug&gt;.json</code> 파일을 다운로드하세요.',

    'form.themeName': '테마 이름',
    'form.themeNamePlaceholder': 'my-theme',
    'form.base': '베이스',
    'form.base.dark': '다크',
    'form.base.light': '라이트',
    'form.colorTokensAria': '색상 토큰',

    'token.placeholder': '#rrggbb / rgb() / ansi:red / ansi256(213)',
    'token.reset': '초기화',

    'preview.heading': '미리보기',
    'preview.aria': '테마 JSON 미리보기',

    'action.download': '{filename} 다운로드',
    'action.copy': 'JSON 복사',
    'action.resetAll': '모두 초기화',

    'hint.body': '다운로드한 파일을 <code>~/.claude/themes/</code> 에 저장한 다음, Claude Code에서 <code>/theme</code> 를 실행하고 목록에서 선택하세요. Claude Code v2.1.118 이상에서 동작합니다.',

    'toast.saved': '{filename} 저장됨',
    'toast.copied': 'JSON을 클립보드에 복사했습니다',
    'toast.copyFailed': '복사 실패 — JSON을 직접 선택하세요',

    // Group labels
    'group.text-accent': '텍스트 & 강조',
    'group.status': '상태',
    'group.input': '입력 & 모드',
    'group.diff': 'Diff',
    'group.fullscreen': '전체화면 배경',
    'group.usage': '사용량 미터 & 라벨',
    'group.shimmer': 'Shimmer 쌍',
    'group.subagent': '서브에이전트 색상',
    'group.rainbow': '레인보우 (ultrathink / ultraplan)',

    // Token descriptions
    'token.claude.desc': '주요 브랜드 강조색 (스피너, 어시스턴트 라벨).',
    'token.text.desc': '기본 전경 텍스트.',
    'token.inverseText.desc': '컬러 배경 위의 텍스트 (상태 배지).',
    'token.inactive.desc': '보조 텍스트 (힌트, 타임스탬프, 비활성 항목).',
    'token.subtle.desc': '흐릿한 테두리와 강조도가 낮은 텍스트.',
    'token.suggestion.desc': '자동완성과 피커 선택 하이라이트.',
    'token.permission.desc': '다이얼로그 테두리 (권한 프롬프트, 피커).',
    'token.remember.desc': '메모리와 CLAUDE.md 인디케이터.',

    'token.success.desc': '성공 메시지와 통과한 체크.',
    'token.error.desc': '에러 메시지와 실패.',
    'token.warning.desc': '경고, 주의 메시지, 자동 모드 테두리.',
    'token.merged.desc': '머지된 PR 상태.',

    'token.promptBorder.desc': '기본 권한 모드의 입력창 테두리.',
    'token.planMode.desc': '플랜 모드 강조색과 테두리.',
    'token.autoAccept.desc': '편집 자동 수락 모드 강조색과 테두리.',
    'token.bashBorder.desc': '! 셸 명령 입력 시 입력창 테두리.',
    'token.ide.desc': 'IDE 연결 인디케이터.',
    'token.fastMode.desc': '패스트 모드 인디케이터.',

    'token.diffAdded.desc': '추가된 라인의 배경.',
    'token.diffRemoved.desc': '제거된 라인의 배경.',
    'token.diffAddedDimmed.desc': '추가된 라인 주변의 변경되지 않은 컨텍스트 배경.',
    'token.diffRemovedDimmed.desc': '제거된 라인 주변의 변경되지 않은 컨텍스트 배경.',
    'token.diffAddedWord.desc': '추가된 라인 내 단어 단위 하이라이트.',
    'token.diffRemovedWord.desc': '제거된 라인 내 단어 단위 하이라이트.',

    'token.userMessageBackground.desc': '트랜스크립트에서 내 메시지 뒤 배경.',
    'token.userMessageBackgroundHover.desc': '호버되거나 펼쳐진 메시지 뒤 배경.',
    'token.messageActionsBackground.desc': '액션 바가 열린 선택된 메시지 뒤 배경.',
    'token.bashMessageBackgroundColor.desc': '트랜스크립트의 ! 셸 명령 항목 뒤 배경.',
    'token.memoryBackgroundColor.desc': '트랜스크립트의 # 메모리 항목 뒤 배경.',
    'token.selectionBg.desc': '마우스로 선택한 텍스트의 배경.',

    'token.rate_limit_fill.desc': '사용량 미터의 채워진 부분.',
    'token.rate_limit_empty.desc': '사용량 미터의 비어 있는 부분.',
    'token.briefLabelYou.desc': '내 메시지의 "You" 라벨 색상.',
    'token.briefLabelClaude.desc': '어시스턴트 메시지의 "Claude" 라벨 색상.',

    'token.claudeShimmer.desc': '`claude` 와 짝을 이루는 애니메이션 밝은 색상.',
    'token.warningShimmer.desc': '`warning` 과 짝을 이루는 애니메이션 밝은 색상.',
    'token.permissionShimmer.desc': '`permission` 과 짝을 이루는 애니메이션 밝은 색상.',
    'token.promptBorderShimmer.desc': '`promptBorder` 와 짝을 이루는 애니메이션 밝은 색상.',
    'token.inactiveShimmer.desc': '`inactive` 와 짝을 이루는 애니메이션 밝은 색상.',
    'token.fastModeShimmer.desc': '`fastMode` 와 짝을 이루는 애니메이션 밝은 색상.',

    'token.red_FOR_SUBAGENTS_ONLY.desc': '서브에이전트 색상: 빨강.',
    'token.blue_FOR_SUBAGENTS_ONLY.desc': '서브에이전트 색상: 파랑.',
    'token.green_FOR_SUBAGENTS_ONLY.desc': '서브에이전트 색상: 초록.',
    'token.yellow_FOR_SUBAGENTS_ONLY.desc': '서브에이전트 색상: 노랑.',
    'token.purple_FOR_SUBAGENTS_ONLY.desc': '서브에이전트 색상: 보라.',
    'token.orange_FOR_SUBAGENTS_ONLY.desc': '서브에이전트 색상: 주황.',
    'token.pink_FOR_SUBAGENTS_ONLY.desc': '서브에이전트 색상: 분홍.',
    'token.cyan_FOR_SUBAGENTS_ONLY.desc': '서브에이전트 색상: 청록.',

    'token.rainbow_red.desc': '레인보우 그라데이션: 빨강.',
    'token.rainbow_orange.desc': '레인보우 그라데이션: 주황.',
    'token.rainbow_yellow.desc': '레인보우 그라데이션: 노랑.',
    'token.rainbow_green.desc': '레인보우 그라데이션: 초록.',
    'token.rainbow_blue.desc': '레인보우 그라데이션: 파랑.',
    'token.rainbow_indigo.desc': '레인보우 그라데이션: 인디고.',
    'token.rainbow_violet.desc': '레인보우 그라데이션: 보라.',
    'token.rainbow_red_shimmer.desc': '레인보우 시머: 빨강.',
    'token.rainbow_orange_shimmer.desc': '레인보우 시머: 주황.',
    'token.rainbow_yellow_shimmer.desc': '레인보우 시머: 노랑.',
    'token.rainbow_green_shimmer.desc': '레인보우 시머: 초록.',
    'token.rainbow_blue_shimmer.desc': '레인보우 시머: 파랑.',
    'token.rainbow_indigo_shimmer.desc': '레인보우 시머: 인디고.',
    'token.rainbow_violet_shimmer.desc': '레인보우 시머: 보라.',
  },

  ja: {
    'meta.title': 'Claude Code テーマカスタマイザー',
    'meta.description': 'Claude Code のカスタムテーマを作成し、JSON ファイルとしてダウンロードします。',
    'lang.label': '言語',
    'lang.en': 'EN',
    'lang.ko': 'KO',
    'lang.ja': 'JA',

    'header.title': 'Claude Code テーマカスタマイザー',
    'header.subtitle': '色を選び、ベースを選択し、テーマに名前を付けて <code>~/.claude/themes/&lt;slug&gt;.json</code> ファイルをダウンロードします。',

    'form.themeName': 'テーマ名',
    'form.themeNamePlaceholder': 'my-theme',
    'form.base': 'ベース',
    'form.base.dark': 'ダーク',
    'form.base.light': 'ライト',
    'form.colorTokensAria': 'カラートークン',

    'token.placeholder': '#rrggbb / rgb() / ansi:red / ansi256(213)',
    'token.reset': 'リセット',

    'preview.heading': 'プレビュー',
    'preview.aria': 'テーマ JSON プレビュー',

    'action.download': '{filename} をダウンロード',
    'action.copy': 'JSON をコピー',
    'action.resetAll': 'すべてリセット',

    'hint.body': 'ダウンロードしたファイルを <code>~/.claude/themes/</code> に保存し、Claude Code で <code>/theme</code> を実行してリストから選択してください。Claude Code v2.1.118 以降が必要です。',

    'toast.saved': '{filename} を保存しました',
    'toast.copied': 'JSON をクリップボードにコピーしました',
    'toast.copyFailed': 'コピーに失敗しました — JSON を手動で選択してください',

    // Group labels
    'group.text-accent': 'テキストとアクセント',
    'group.status': 'ステータス',
    'group.input': '入力とモード',
    'group.diff': 'Diff',
    'group.fullscreen': 'フルスクリーン背景',
    'group.usage': '使用量メーターとラベル',
    'group.shimmer': 'シマーペア',
    'group.subagent': 'サブエージェントカラー',
    'group.rainbow': 'レインボー (ultrathink / ultraplan)',

    // Token descriptions
    'token.claude.desc': 'プライマリブランドアクセント (スピナー、アシスタントラベル)。',
    'token.text.desc': 'デフォルトの前景テキスト。',
    'token.inverseText.desc': '色付き背景上に描画されるテキスト (ステータスバッジ)。',
    'token.inactive.desc': 'セカンダリテキスト (ヒント、タイムスタンプ、無効項目)。',
    'token.subtle.desc': '薄いボーダーと弱調のテキスト。',
    'token.suggestion.desc': 'オートコンプリートとピッカー選択のハイライト。',
    'token.permission.desc': 'ダイアログのボーダー (権限プロンプト、ピッカー)。',
    'token.remember.desc': 'メモリと CLAUDE.md のインジケーター。',

    'token.success.desc': '成功メッセージとパスしたチェック。',
    'token.error.desc': 'エラーメッセージと失敗。',
    'token.warning.desc': '警告、注意メッセージ、自動モードのボーダー。',
    'token.merged.desc': 'マージ済み PR のステータス。',

    'token.promptBorder.desc': 'デフォルト権限モードでの入力ボックスのボーダー。',
    'token.planMode.desc': 'プランモードのアクセントとボーダー。',
    'token.autoAccept.desc': '編集自動承認モードのアクセントとボーダー。',
    'token.bashBorder.desc': '! シェルコマンド入力時の入力ボックスのボーダー。',
    'token.ide.desc': 'IDE 接続インジケーター。',
    'token.fastMode.desc': 'ファストモードインジケーター。',

    'token.diffAdded.desc': '追加行の背景。',
    'token.diffRemoved.desc': '削除行の背景。',
    'token.diffAddedDimmed.desc': '追加行近くの未変更コンテキストの背景。',
    'token.diffRemovedDimmed.desc': '削除行近くの未変更コンテキストの背景。',
    'token.diffAddedWord.desc': '追加行内の単語レベルハイライト。',
    'token.diffRemovedWord.desc': '削除行内の単語レベルハイライト。',

    'token.userMessageBackground.desc': 'トランスクリプト内のユーザーメッセージ背景。',
    'token.userMessageBackgroundHover.desc': 'ホバーまたは展開中のメッセージ背景。',
    'token.messageActionsBackground.desc': 'アクションバーが開いているときの選択メッセージ背景。',
    'token.bashMessageBackgroundColor.desc': 'トランスクリプト内の ! シェルコマンド項目の背景。',
    'token.memoryBackgroundColor.desc': 'トランスクリプト内の # メモリ項目の背景。',
    'token.selectionBg.desc': 'マウスで選択したテキストの背景。',

    'token.rate_limit_fill.desc': '使用量メーターの埋まった部分。',
    'token.rate_limit_empty.desc': '使用量メーターの空いている部分。',
    'token.briefLabelYou.desc': 'ユーザーメッセージの「You」ラベルの色。',
    'token.briefLabelClaude.desc': 'アシスタントメッセージの「Claude」ラベルの色。',

    'token.claudeShimmer.desc': '`claude` とペアになるアニメーション明色。',
    'token.warningShimmer.desc': '`warning` とペアになるアニメーション明色。',
    'token.permissionShimmer.desc': '`permission` とペアになるアニメーション明色。',
    'token.promptBorderShimmer.desc': '`promptBorder` とペアになるアニメーション明色。',
    'token.inactiveShimmer.desc': '`inactive` とペアになるアニメーション明色。',
    'token.fastModeShimmer.desc': '`fastMode` とペアになるアニメーション明色。',

    'token.red_FOR_SUBAGENTS_ONLY.desc': 'サブエージェントカラー: 赤。',
    'token.blue_FOR_SUBAGENTS_ONLY.desc': 'サブエージェントカラー: 青。',
    'token.green_FOR_SUBAGENTS_ONLY.desc': 'サブエージェントカラー: 緑。',
    'token.yellow_FOR_SUBAGENTS_ONLY.desc': 'サブエージェントカラー: 黄。',
    'token.purple_FOR_SUBAGENTS_ONLY.desc': 'サブエージェントカラー: 紫。',
    'token.orange_FOR_SUBAGENTS_ONLY.desc': 'サブエージェントカラー: オレンジ。',
    'token.pink_FOR_SUBAGENTS_ONLY.desc': 'サブエージェントカラー: ピンク。',
    'token.cyan_FOR_SUBAGENTS_ONLY.desc': 'サブエージェントカラー: シアン。',

    'token.rainbow_red.desc': 'レインボーグラデーション: 赤。',
    'token.rainbow_orange.desc': 'レインボーグラデーション: オレンジ。',
    'token.rainbow_yellow.desc': 'レインボーグラデーション: 黄。',
    'token.rainbow_green.desc': 'レインボーグラデーション: 緑。',
    'token.rainbow_blue.desc': 'レインボーグラデーション: 青。',
    'token.rainbow_indigo.desc': 'レインボーグラデーション: 藍。',
    'token.rainbow_violet.desc': 'レインボーグラデーション: 紫。',
    'token.rainbow_red_shimmer.desc': 'レインボーシマー: 赤。',
    'token.rainbow_orange_shimmer.desc': 'レインボーシマー: オレンジ。',
    'token.rainbow_yellow_shimmer.desc': 'レインボーシマー: 黄。',
    'token.rainbow_green_shimmer.desc': 'レインボーシマー: 緑。',
    'token.rainbow_blue_shimmer.desc': 'レインボーシマー: 青。',
    'token.rainbow_indigo_shimmer.desc': 'レインボーシマー: 藍。',
    'token.rainbow_violet_shimmer.desc': 'レインボーシマー: 紫。',
  },
};

let currentLang = DEFAULT_LANG;

export function getLang() { return currentLang; }

// t(key, params?, fallback?) — returns translation, or fallback, or key.
export function t(key, params, fallback) {
  const dict = translations[currentLang] || translations[DEFAULT_LANG];
  let str = dict[key];
  if (str == null) str = translations[DEFAULT_LANG][key];
  if (str == null) {
    if (fallback !== undefined) return fallback;
    return key;
  }
  if (params) {
    str = str.replace(/\{(\w+)\}/g, (_, k) => (params[k] != null ? String(params[k]) : ''));
  }
  return str;
}

export function formatTokensCount(count) {
  if (currentLang === 'ko') return `토큰 ${count}개`;
  if (currentLang === 'ja') return `トークン ${count} 個`;
  return count === 1 ? '1 token' : `${count} tokens`;
}

export function formatOverridesCount(count) {
  if (currentLang === 'ko') return `오버라이드 ${count}개`;
  if (currentLang === 'ja') return `${count} 件のオーバーライド`;
  return count === 1 ? '1 override' : `${count} overrides`;
}

export function formatInvalidCount(count) {
  if (currentLang === 'ko') return `잘못된 값 ${count}개`;
  if (currentLang === 'ja') return `${count} 件無効`;
  return `${count} invalid`;
}

function detectLang() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && SUPPORTED.includes(stored)) return stored;
  } catch {}
  const nav = (navigator.language || '').toLowerCase();
  if (nav.startsWith('ko')) return 'ko';
  if (nav.startsWith('ja')) return 'ja';
  return DEFAULT_LANG;
}

export function setLanguage(lang) {
  if (!SUPPORTED.includes(lang)) lang = DEFAULT_LANG;
  currentLang = lang;
  try { localStorage.setItem(STORAGE_KEY, lang); } catch {}
  document.documentElement.lang = lang;
  applyStaticTranslations();
  updateLangButtons();
  window.dispatchEvent(new CustomEvent('i18n:change', { detail: { lang } }));
}

function applyStaticTranslations() {
  document.title = t('meta.title');
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', t('meta.description'));

  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    el.innerHTML = t(el.dataset.i18nHtml);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    el.setAttribute('aria-label', t(el.dataset.i18nAria));
  });
}

function updateLangButtons() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    const active = btn.dataset.lang === currentLang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
}

export function initI18n() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });
  setLanguage(detectLang());
}
