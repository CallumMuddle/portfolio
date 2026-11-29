// Amber syntax-highlighting theme for code blocks in project pages (used by Shiki).
// Every colour keeps at least 4.5:1 contrast on the code background.
export const amberCodeTheme = {
  name: 'amber-terminal',
  type: 'dark' as const,
  colors: {
    'editor.background': '#0B0905',
    'editor.foreground': '#FFD9A0',
  },
  tokenColors: [
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#A88050', fontStyle: 'italic' } },
    { scope: ['keyword', 'storage', 'storage.type', 'storage.modifier', 'keyword.control', 'keyword.operator.new'], settings: { foreground: '#FFB347' } },
    { scope: ['string', 'string.quoted', 'string.template', 'punctuation.definition.string'], settings: { foreground: '#FFE6BF' } },
    { scope: ['constant.numeric', 'constant.language', 'constant.character', 'constant.other'], settings: { foreground: '#FF9F4D' } },
    { scope: ['entity.name.function', 'support.function', 'meta.function-call entity.name.function'], settings: { foreground: '#FFD080' } },
    { scope: ['entity.name.type', 'entity.name.class', 'support.type', 'support.class', 'entity.other.inherited-class'], settings: { foreground: '#F5C778' } },
    { scope: ['variable', 'variable.other', 'meta.definition.variable'], settings: { foreground: '#FFD9A0' } },
    { scope: ['variable.parameter'], settings: { foreground: '#F2BE7A', fontStyle: 'italic' } },
    { scope: ['punctuation', 'meta.brace', 'keyword.operator'], settings: { foreground: '#C99B60' } },
    { scope: ['entity.name.tag'], settings: { foreground: '#FFB347' } },
    { scope: ['entity.other.attribute-name'], settings: { foreground: '#FFD080' } },
    { scope: ['markup.heading', 'markup.bold'], settings: { foreground: '#FFD080', fontStyle: 'bold' } },
    { scope: ['markup.italic'], settings: { fontStyle: 'italic' } },
    { scope: ['invalid'], settings: { foreground: '#FF7A59' } },
  ],
};
