import type { RenderEditorOptions } from '../app/render-editor-options';

export const pluginDemoConfig: Omit<RenderEditorOptions, 'element'> &
  Required<Pick<RenderEditorOptions, 'plugins'>> = {
  title: 'my editor',
  width: '100%',
  height: '800px',
  plugins: [
    'citation',
    'besluit',
    'besluit-topic',
    'lpdc',
    // 'article-structure',
    'variable',
    'table-of-contents',
    'roadsign-regulation',
    'formatting-toggle',
    'template-comments',
    'confidentiality',
    'html-edit',
    'html-preview',
    'location',
    'locked-placeholder',
    'ar-design',
  ],
  options: {
    docContent: 'table_of_contents? block+',
    citation: {
      type: 'ranges',
      activeInRanges: (state) => [[0, state.doc.content.size]],
    },
    besluitTopic: {
      endpoint: 'https://data.vlaanderen.be/sparql',
      widgetLocation: 'sidebar',
    },
    lpdc: {
      endpoint:
        'https://embeddable.dev.gelinkt-notuleren.lblod.info/lpdc-service/doc/instantie',
    },
    besluit: {
      fullLengthArticles: false,
      onlyArticleSpecialName: true,
    },
    location: {
      locationTypes: ['address', 'place'],
      openModalOnInsert: false,
    },
    arDesign: {
      proxyUrl: 'http://localhost:8435/query-json/ar-designs',
      proxyHeader: '[{"name":"org-write","variables":["974816591f269bb7d74aa1720922651529f3d3b2a787f5c60b73e5a0384950a4"]}]',
      mowUrl: 'https://dev.roadsigns.lblod.info/sparql'
    },
    variable: {
      insert: {
        enable: true
      }
    }
  },
};
