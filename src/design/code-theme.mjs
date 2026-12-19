// Code highlighting theme for Shiki, built from the HoldOut palette (DESIGN.md, "Code blocks").
// Lilac keywords, aqua strings, periwinkle functions, amber numbers, muted comments.
export const holdoutCodeTheme = {
  name: 'holdout',
  type: 'dark',
  colors: { 'editor.background': '#0B111E', 'editor.foreground': '#C9D2DE' },
  tokenColors: [
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#6B7891', fontStyle: 'italic' } },
    { scope: ['keyword', 'storage', 'storage.type', 'keyword.control', 'keyword.operator.logical', 'keyword.operator.word'], settings: { foreground: '#C9B8FF' } },
    { scope: ['string', 'string.quoted', 'punctuation.definition.string'], settings: { foreground: '#3DE6C8' } },
    { scope: ['entity.name.function', 'support.function', 'meta.function-call', 'entity.name.method'], settings: { foreground: '#8FB8FF' } },
    { scope: ['constant.numeric', 'constant.language', 'constant.other', 'support.constant'], settings: { foreground: '#FFC983' } },
    { scope: ['entity.name.type', 'entity.name.class', 'support.type', 'support.class'], settings: { foreground: '#9FE8FF' } },
    { scope: ['variable.parameter', 'meta.parameters'], settings: { foreground: '#EDF2F8' } },
    { scope: ['entity.name.tag', 'meta.tag'], settings: { foreground: '#C9B8FF' } },
    { scope: ['entity.other.attribute-name', 'support.type.property-name', 'meta.object-literal.key'], settings: { foreground: '#A8C7FF' } },
    { scope: ['keyword.operator', 'punctuation'], settings: { foreground: '#A7B3C6' } },
  ],
};
