import{o as e}from"./rolldown-runtime-DUjHZjTj.js";import{i as t,l as n}from"./builtins-Pq0qyFaX.js";import{a as r,n as i,r as a,t as o}from"./browser-Bh-t0DBN.js";import{t as s}from"./jszip.min-hF1Zzq4g.js";import{a as c,n as l,o as u,s as d}from"./cover-BZLJMjR_.js";var f=e(s(),1),p=`application/epub+zip`;async function m({project:e,chapters:t},n,{lists:r,...i}){let a=new Map(n.map(e=>[e.chapterId,e.content])),o=d(t,e=>a.get(e),{ornament:`* * *`,lists:r}),s=await O({title:e.name,...i}),c={id:e.id,name:e.name,author:i.author.trim(),language:u(o.map(e=>e.html.replace(/<[^>]+>/g,` `)).join(` `)),chapters:o.map((e,t)=>({...e,file:`chapter-${t+1}.xhtml`})),hasPicture:s!==null},l=new f.default;l.file(`mimetype`,p,{compression:`STORE`});let m={"META-INF/container.xml":g,"book/package.opf":y(c),"book/nav.xhtml":x(c),"book/toc.ncx":S(c),"book/style.css":T,"book/title.xhtml":C(c),...Object.fromEntries(c.chapters.map(e=>[`book/${e.file}`,w(c,e)])),...s&&{"book/cover.jpg":s}};for(let[e,t]of Object.entries(m))l.file(e,t,{createFolders:!1});return l.generateAsync({type:`nodebuffer`,compression:`DEFLATE`,compressionOptions:{level:9},mimeType:p})}var h=`<?xml version="1.0" encoding="UTF-8"?>
`,g=`${h}<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="book/package.opf" media-type="application/oebps-package+xml"/></rootfiles></container>`,_=({number:e,title:t})=>e?`${e}: ${t}`:t,v=e=>/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(e)?`urn:uuid:${e}`:c(e);function y({id:e,name:t,author:n,language:r,chapters:i,hasPicture:a}){let o=i.map(({file:e},t)=>({id:`chapter-${t+1}`,file:e}));return`${h}<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="book-id" xml:lang="${r}">
<metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
<dc:identifier id="book-id">${v(e)}</dc:identifier>
<dc:title>${c(t)}</dc:title>
<dc:language>${r}</dc:language>
${n&&`<dc:creator id="author">${c(n)}</dc:creator>
<meta refines="#author" property="role" scheme="marc:relators">aut</meta>
`}<meta property="dcterms:modified">${new Date().toISOString().slice(0,19)}Z</meta>
<meta property="schema:accessMode">textual</meta>
<meta property="schema:accessibilityFeature">structuralNavigation</meta>
<meta property="schema:accessibilityHazard">none</meta>
${a?`<meta name="cover" content="cover"/>
`:``}</metadata>
<manifest>
<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>
<item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>
<item id="style" href="style.css" media-type="text/css"/>
${a?`<item id="cover" href="cover.jpg" media-type="image/jpeg" properties="cover-image"/>
`:``}<item id="title" href="title.xhtml" media-type="application/xhtml+xml"/>
${o.map(e=>`<item id="${e.id}" href="${e.file}" media-type="application/xhtml+xml"/>`).join(`
`)}
</manifest>
<spine toc="ncx">
<itemref idref="title"/>
${o.map(e=>`<itemref idref="${e.id}"/>`).join(`
`)}
</spine>
<guide>
<reference type="title-page" title="${c(t)}" href="title.xhtml"/>
${i[0]?`<reference type="text" title="${c(_(i[0]))}" href="${i[0].file}"/>
`:``}<reference type="toc" title="${c(t)}" href="nav.xhtml"/>
</guide>
</package>`}var b=({language:e},t,n)=>`${h}<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="${e}" xml:lang="${e}">
<head>
<meta charset="UTF-8"/>
<title>${c(t)}</title>
<link rel="stylesheet" type="text/css" href="style.css"/>
</head>
<body>
${n}
</body>
</html>`;function x(e){let{name:t,chapters:n}=e,r=(e,t,n=``)=>`<li><a${n&&` epub:type="${n}"`} href="${e}">${c(t)}</a></li>`,i=[...n.length?[]:[r(`title.xhtml`,t)],...n.map(e=>r(e.file,_(e)))],a=[r(`title.xhtml`,t,`titlepage`),...n.slice(0,1).map(e=>r(e.file,_(e),`bodymatter`))];return b(e,t,`<nav epub:type="toc" role="doc-toc" id="toc">
<h1>${c(t)}</h1>
<ol>
${i.join(`
`)}
</ol>
</nav>
<nav epub:type="landmarks" id="landmarks" hidden="hidden">
<ol>
${a.join(`
`)}
</ol>
</nav>`)}function S({id:e,name:t,chapters:n}){let r=[{file:`title.xhtml`,text:t},...n.map(e=>({file:e.file,text:_(e)}))];return`${h}<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1">
<head>
<meta name="dtb:uid" content="${v(e)}"/>
<meta name="dtb:depth" content="1"/>
<meta name="dtb:totalPageCount" content="0"/>
<meta name="dtb:maxPageNumber" content="0"/>
</head>
<docTitle><text>${c(t)}</text></docTitle>
<navMap>
${r.map(({file:e,text:t},n)=>`<navPoint id="point-${n+1}" playOrder="${n+1}"><navLabel><text>${c(t)}</text></navLabel><content src="${e}"/></navPoint>`).join(`
`)}
</navMap>
</ncx>`}var C=e=>b(e,e.name,`<section epub:type="titlepage" class="title-page">
<h1>${c(e.name)}</h1>${e.author&&`
<p>${c(e.author)}</p>`}
</section>`),w=(e,t)=>b(e,_(t),`<section epub:type="chapter" role="doc-chapter">
<header>${t.number&&`
<p class="number">${c(t.number)}</p>`}
<h1>${c(t.title)}</h1>
</header>
${t.html.replace(/(<\/(?:p|h2|h3|div|li|ul|ol|blockquote)>)(?=<)/g,`$1
`)}
</section>`),T=`h1, h2, h3 {
  font-weight: normal;
  line-height: 1.25;
  text-align: center;
  text-indent: 0;
  -webkit-hyphens: none;
  hyphens: none;
  page-break-after: avoid;
  break-after: avoid;
}
h1 {
  margin: 0 0 2em;
  font-size: 1.7em;
}
h2 {
  margin: 1.5em 0 1em;
  font-size: 1.2em;
}
h3 {
  margin: 1.5em 0 0.5em;
  font-size: 1em;
  font-style: italic;
}
header {
  margin-top: 4em;
}
.number {
  margin-bottom: 0.8em;
  font-size: 0.8em;
  letter-spacing: 0.15em;
  text-align: center;
  text-indent: 0;
  text-transform: uppercase;
}
p {
  margin: 0;
  text-indent: 1.4em;
  orphans: 2;
  widows: 2;
}
.flush, li p {
  text-indent: 0;
}
.gap {
  margin-top: 1em;
}
.center {
  text-align: center;
}
.right {
  text-align: right;
}
.break {
  margin: 1em 0;
  text-align: center;
  page-break-inside: avoid;
  break-inside: avoid;
}
blockquote {
  margin: 1em 1.4em;
}
ul, ol {
  margin: 1em 0;
  padding-left: 1.8em;
}
li ul, li ol {
  margin: 0;
}
.epigraph {
  margin: 0 10% 2em;
}
.cap {
  float: left;
  margin: 0 0.08em 0 0;
  font-size: 3.1em;
  line-height: 0.84;
}
.cap.alone {
  margin-right: 0.2em;
}
.before {
  font-size: 0.42em;
  vertical-align: 0.6em;
}
mark {
  background-color: #f6e6a8;
  color: #000000;
}
.title-page {
  margin-top: 25%;
  text-align: center;
}
.title-page h1 {
  margin-bottom: 1.5em;
  font-size: 2.4em;
}
.title-page p {
  text-indent: 0;
}
`,E=1600,D=2400;async function O(e){let{svg:t}=l(e);return await A(t).catch(()=>null)??j(t).catch(()=>null)}var k=e=>t(`@fontsource-variable/literata/files/literata-${e}-opsz-normal.woff2`);async function A(e){let t=[`latin-ext`,`latin`].map(e=>`@font-face{font-family:'Literata Book';font-weight:200 900;src:url(data:font/woff2;base64,${n(k(e)).toString(`base64`)})${e===`latin-ext`?`;unicode-range:U+100-2BA,U+1E00-1EFF`:``}}`),i=await r(`<style>${t.join(``)}</style>${e.replace(`<svg `,`<svg width="${E/2}" height="${D/2}" `)}`,E/2,D/2);return i&&M(i)}async function j(e){return o.has(`Literata Book`)||o.registerFromPath(k(`latin`),`Literata Book`),M(Buffer.from(e.replace(`<svg `,`<svg width="${E}" height="${D}" `)))}async function M(e){let t=i(E,D);return t.getContext(`2d`).drawImage(await a(e),0,0,E,D),t.encode(`jpeg`,90)}export{p as EPUB,m as toEpub};