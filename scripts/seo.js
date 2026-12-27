'use strict';

// テーマ（submodule）を編集せずにSEO周りを補う。
// - canonical: og:url から index.html を除いたURLを正規URLとして注入
// - 記事固有の og:image（thumbnailImage / coverImage / photos）がある場合は
//   twitter:image にも使い、カードを summary_large_image にする
hexo.extend.filter.register('after_render:html', function (html) {
  if (!html.includes('</head>')) return html;

  const ogUrl = html.match(/<meta property="og:url" content="([^"]+)"/);
  if (ogUrl && !html.includes('rel="canonical"')) {
    const canonical = ogUrl[1].replace(/index\.html$/, '');
    html = html.replace('</head>', '    <link rel="canonical" href="' + canonical + '">\n</head>');
  }

  const ogImages = [...html.matchAll(/<meta property="og:image" content="([^"]+)"/g)].map(m => m[1]);
  if (ogImages.length > 1 && !html.includes('name="twitter:image"')) {
    const image = ogImages[ogImages.length - 1];
    html = html.replace('<meta name="twitter:card" content="summary">',
      '<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:image" content="' + image + '">');
  }
  return html;
});
