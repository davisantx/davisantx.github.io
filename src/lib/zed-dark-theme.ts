import type { AstroUserConfig } from 'astro';

type ShikiTheme = NonNullable<NonNullable<AstroUserConfig['markdown']>['shikiConfig']>['theme'];

/**
 * Tema Shiki minimalista inspirado no Zed One Dark, harmonizado com `--bg-elevated`.
 */
export const zedDarkTheme = {
  name: 'zed-dark-minimal',
  type: 'dark',
  colors: {
    'editor.background': '#171a20',
    'editor.foreground': '#dce1ea',
  },
  tokenColors: [
    {
      scope: ['comment', 'punctuation.definition.comment'],
      settings: {
        foreground: '#636b78',
        fontStyle: 'italic',
      },
    },
    {
      scope: [
        'keyword',
        'keyword.control',
        'storage.type',
        'storage.modifier',
        'keyword.operator.new',
        'keyword.operator.expression',
      ],
      settings: {
        foreground: '#b49be8',
      },
    },
    {
      scope: [
        'entity.name.function',
        'support.function',
        'meta.function-call entity.name.function',
        'variable.function',
      ],
      settings: {
        foreground: '#74ade8',
      },
    },
    {
      scope: ['string', 'string.quoted', 'punctuation.definition.string'],
      settings: {
        foreground: '#98c379',
      },
    },
    {
      scope: [
        'constant.numeric',
        'constant.language',
        'constant.character',
        'constant.other',
        'variable.other.constant',
      ],
      settings: {
        foreground: '#d19a66',
      },
    },
    {
      scope: [
        'entity.name.type',
        'entity.name.class',
        'support.type',
        'support.class',
        'entity.other.inherited-class',
      ],
      settings: {
        foreground: '#dec184',
      },
    },
    {
      scope: [
        'entity.name.tag',
        'support.type.property-name.json',
        'meta.object-literal.key',
        'variable.other.property',
      ],
      settings: {
        foreground: '#d07277',
      },
    },
    {
      scope: ['entity.other.attribute-name'],
      settings: {
        foreground: '#d19a66',
      },
    },
    {
      scope: ['keyword.operator', 'punctuation'],
      settings: {
        foreground: '#8b93a3',
      },
    },
    {
      scope: ['variable', 'variable.parameter', 'variable.other'],
      settings: {
        foreground: '#d6dae2',
      },
    },
    {
      scope: ['markup.heading', 'entity.name.section'],
      settings: {
        foreground: '#eef1f6',
        fontStyle: 'bold',
      },
    },
    {
      scope: ['markup.inline.raw', 'markup.fenced_code'],
      settings: {
        foreground: '#98c379',
      },
    },
    {
      scope: ['markup.italic'],
      settings: {
        fontStyle: 'italic',
      },
    },
    {
      scope: ['markup.bold'],
      settings: {
        fontStyle: 'bold',
      },
    },
  ],
} satisfies ShikiTheme;
