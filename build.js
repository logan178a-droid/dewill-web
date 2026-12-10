// Builds the website: wraps each file in pages/ with the shared header and footer, and writes it to the top folder.
// Run: node build.js   (then commit and push; GitHub Pages publishes the top folder)
const fs = require('fs');
const path = require('path');

const PAGES = [
  { file: 'index.html', nav: 'Home', title: 'DeWill' },
  { file: 'privacy.html', nav: 'Privacy', title: 'Privacy policy' },
  { file: 'terms.html', nav: 'Terms', title: 'Terms of use' },
  { file: 'community-rules.html', nav: 'Community rules', title: 'Community rules' },
  { file: 'child-safety.html', nav: 'Child safety', title: 'Child safety standards' },
  { file: 'delete-account.html', nav: 'Delete account', title: 'Delete your account' },
];

const nav = (current) =>
  PAGES.map((p) => `<a href="${p.file}"${p.file === current ? ' aria-current="page"' : ''}>${p.nav}</a>`).join('\n      ');

for (const p of PAGES) {
  const body = fs.readFileSync(path.join(__dirname, 'pages', p.file), 'utf8').trim();
  const title = p.file === 'index.html' ? 'DeWill: Discipline over desire' : `${p.title} · DeWill`;
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="DeWill: a calm, science-based app to build discipline and handle urges. For adults 18 and over.">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <a class="brand" href="index.html">DeWill</a><span class="tag">Discipline over desire</span>
    <nav>
      ${nav(p.file)}
    </nav>
  </header>
  <main>
${body}
  </main>
  <footer>
    DeWill · Made in India · Support: <a href="mailto:dewill.support@gmail.com">dewill.support@gmail.com</a> · Safety and grievances: <a href="mailto:dewill.safety@gmail.com">dewill.safety@gmail.com</a>
  </footer>
</body>
</html>
`;
  fs.writeFileSync(path.join(__dirname, p.file), html);
  console.log('wrote', p.file);
}
