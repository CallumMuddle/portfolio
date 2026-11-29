// Syntax-highlighting theme for code blocks on project pages (used by Shiki).
// The colours are CSS variables (--code-… in src/styles/theme.css), so code
// follows the visitor's chosen display colour. Every colour keeps at least
// 4.5:1 contrast on the code background.
export const amberCodeTheme = {
  name: 'terminal-phosphor',
  type: 'dark' as const,
  colors: {
    'editor.background': 'var(--code-bg)',
    'editor.foreground': 'var(--code-fg)',
  },
  tokenColors: [
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: 'var(--code-comment)', fontStyle: 'italic' } },
    { scope: ['keyword', 'storage', 'storage.type', 'storage.modifier', 'keyword.control', 'keyword.operator.new'], settings: { foreground: 'var(--code-keyword)' } },
    { scope: ['string', 'string.quoted', 'string.template', 'punctuation.definition.string'], settings: { foreground: 'var(--code-string)' } },
    { scope: ['constant.numeric', 'constant.language', 'constant.character', 'constant.other'], settings: { foreground: 'var(--code-number)' } },
    { scope: ['entity.name.function', 'support.function', 'meta.function-call entity.name.function'], settings: { foreground: 'var(--code-function)' } },
    { scope: ['entity.name.type', 'entity.name.class', 'support.type', 'support.class', 'entity.other.inherited-class'], settings: { foreground: 'var(--code-type)' } },
    { scope: ['variable', 'variable.other', 'meta.definition.variable'], settings: { foreground: 'var(--code-fg)' } },
    { scope: ['variable.parameter'], settings: { foreground: 'var(--code-fg)', fontStyle: 'italic' } },
    { scope: ['punctuation', 'meta.brace', 'keyword.operator'], settings: { foreground: 'var(--code-punctuation)' } },
    { scope: ['entity.name.tag'], settings: { foreground: 'var(--code-keyword)' } },
    { scope: ['entity.other.attribute-name'], settings: { foreground: 'var(--code-function)' } },
    { scope: ['markup.heading', 'markup.bold'], settings: { foreground: 'var(--code-function)', fontStyle: 'bold' } },
    { scope: ['markup.italic'], settings: { fontStyle: 'italic' } },
    { scope: ['invalid'], settings: { foreground: 'var(--code-invalid)' } },
  ],
};
