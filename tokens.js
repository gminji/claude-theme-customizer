// Source of truth for color tokens, grouped by purpose.

export const BASE_OPTIONS = [
  { value: 'dark',  label: 'dark' },
  { value: 'light', label: 'light' },
];

export const COLOR_GROUPS = [
  {
    id: 'text-accent',
    label: 'Text & Accent',
    open: true,
    tokens: [
      { name: 'claude',      desc: 'Primary brand accent (spinner, assistant label).' },
      { name: 'text',        desc: 'Default foreground text.' },
      { name: 'inverseText', desc: 'Text drawn on a colored background (status badges).' },
      { name: 'inactive',    desc: 'Secondary text (hints, timestamps, disabled items).' },
      { name: 'subtle',      desc: 'Faint borders and de-emphasized text.' },
      { name: 'suggestion',  desc: 'Autocomplete and picker selection highlight.' },
      { name: 'permission',  desc: 'Dialog borders (permission prompts, pickers).' },
      { name: 'remember',    desc: 'Memory and CLAUDE.md indicators.' },
    ],
  },
  {
    id: 'status',
    label: 'Status',
    open: true,
    tokens: [
      { name: 'success', desc: 'Success messages and passing checks.' },
      { name: 'error',   desc: 'Error messages and failures.' },
      { name: 'warning', desc: 'Warnings, caution messages, auto mode border.' },
      { name: 'merged',  desc: 'Merged pull request status.' },
    ],
  },
  {
    id: 'input',
    label: 'Input & Mode',
    open: true,
    tokens: [
      { name: 'promptBorder', desc: 'Input box border in the default permission mode.' },
      { name: 'planMode',     desc: 'Plan mode accent and border.' },
      { name: 'autoAccept',   desc: 'Accept-edits mode accent and border.' },
      { name: 'bashBorder',   desc: 'Input box border when entering a ! shell command.' },
      { name: 'ide',          desc: 'IDE connection indicator.' },
      { name: 'fastMode',     desc: 'Fast mode indicator.' },
    ],
  },
  {
    id: 'diff',
    label: 'Diff',
    open: true,
    tokens: [
      { name: 'diffAdded',         desc: 'Background of added lines.' },
      { name: 'diffRemoved',       desc: 'Background of removed lines.' },
      { name: 'diffAddedDimmed',   desc: 'Background of unchanged context near added lines.' },
      { name: 'diffRemovedDimmed', desc: 'Background of unchanged context near removed lines.' },
      { name: 'diffAddedWord',     desc: 'Word-level highlight within an added line.' },
      { name: 'diffRemovedWord',   desc: 'Word-level highlight within a removed line.' },
    ],
  },
  {
    id: 'fullscreen',
    label: 'Fullscreen Backgrounds',
    open: false,
    tokens: [
      { name: 'userMessageBackground',      desc: 'Background behind your messages in the transcript.' },
      { name: 'userMessageBackgroundHover', desc: 'Background behind a message while hovered or expanded.' },
      { name: 'messageActionsBackground',   desc: 'Background behind the selected message when the action bar is open.' },
      { name: 'bashMessageBackgroundColor', desc: 'Background behind ! shell command entries in the transcript.' },
      { name: 'memoryBackgroundColor',      desc: 'Background behind # memory entries in the transcript.' },
      { name: 'selectionBg',                desc: 'Background of text selected with the mouse.' },
    ],
  },
  {
    id: 'usage',
    label: 'Usage Meter & Labels',
    open: false,
    tokens: [
      { name: 'rate_limit_fill',  desc: 'Filled portion of the usage meter.' },
      { name: 'rate_limit_empty', desc: 'Unfilled portion of the usage meter.' },
      { name: 'briefLabelYou',    desc: 'Color of the "You" label on your messages.' },
      { name: 'briefLabelClaude', desc: 'Color of the "Claude" label on assistant messages.' },
    ],
  },
  {
    id: 'shimmer',
    label: 'Shimmer Pairs',
    open: false,
    tokens: [
      { name: 'claudeShimmer',       desc: 'Animated lighter color paired with `claude`.' },
      { name: 'warningShimmer',      desc: 'Animated lighter color paired with `warning`.' },
      { name: 'permissionShimmer',   desc: 'Animated lighter color paired with `permission`.' },
      { name: 'promptBorderShimmer', desc: 'Animated lighter color paired with `promptBorder`.' },
      { name: 'inactiveShimmer',     desc: 'Animated lighter color paired with `inactive`.' },
      { name: 'fastModeShimmer',     desc: 'Animated lighter color paired with `fastMode`.' },
    ],
  },
  {
    id: 'subagent',
    label: 'Subagent Colors',
    open: false,
    tokens: [
      { name: 'red_FOR_SUBAGENTS_ONLY',    desc: 'Subagent color: red.' },
      { name: 'blue_FOR_SUBAGENTS_ONLY',   desc: 'Subagent color: blue.' },
      { name: 'green_FOR_SUBAGENTS_ONLY',  desc: 'Subagent color: green.' },
      { name: 'yellow_FOR_SUBAGENTS_ONLY', desc: 'Subagent color: yellow.' },
      { name: 'purple_FOR_SUBAGENTS_ONLY', desc: 'Subagent color: purple.' },
      { name: 'orange_FOR_SUBAGENTS_ONLY', desc: 'Subagent color: orange.' },
      { name: 'pink_FOR_SUBAGENTS_ONLY',   desc: 'Subagent color: pink.' },
      { name: 'cyan_FOR_SUBAGENTS_ONLY',   desc: 'Subagent color: cyan.' },
    ],
  },
  {
    id: 'rainbow',
    label: 'Rainbow (ultrathink / ultraplan)',
    open: false,
    tokens: [
      { name: 'rainbow_red',            desc: 'Rainbow gradient: red.' },
      { name: 'rainbow_orange',         desc: 'Rainbow gradient: orange.' },
      { name: 'rainbow_yellow',         desc: 'Rainbow gradient: yellow.' },
      { name: 'rainbow_green',          desc: 'Rainbow gradient: green.' },
      { name: 'rainbow_blue',           desc: 'Rainbow gradient: blue.' },
      { name: 'rainbow_indigo',         desc: 'Rainbow gradient: indigo.' },
      { name: 'rainbow_violet',         desc: 'Rainbow gradient: violet.' },
      { name: 'rainbow_red_shimmer',    desc: 'Rainbow shimmer: red.' },
      { name: 'rainbow_orange_shimmer', desc: 'Rainbow shimmer: orange.' },
      { name: 'rainbow_yellow_shimmer', desc: 'Rainbow shimmer: yellow.' },
      { name: 'rainbow_green_shimmer',  desc: 'Rainbow shimmer: green.' },
      { name: 'rainbow_blue_shimmer',   desc: 'Rainbow shimmer: blue.' },
      { name: 'rainbow_indigo_shimmer', desc: 'Rainbow shimmer: indigo.' },
      { name: 'rainbow_violet_shimmer', desc: 'Rainbow shimmer: violet.' },
    ],
  },
];

export const ANSI_NAMES = new Set([
  'black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white',
  'blackBright', 'redBright', 'greenBright', 'yellowBright',
  'blueBright', 'magentaBright', 'cyanBright', 'whiteBright',
]);
