const puppeteer = require('puppeteer');

const generateNotePDF = async (title, content) => {
  const browser = await puppeteer.launch({ headless: "new" });
  const page = await browser.newPage();

  const html = `
    <html>
      <head>
        <style>
          body {
            font-family: 'Arial';
            padding: 30px;
            line-height: 1.6;
            background-color: #fff;
          }
          h1 {
            color: #1a73e8;
            text-align: center;
            border-bottom: 1px solid #ddd;
            padding-bottom: 10px;
          }
          .section {
            margin-top: 20px;
          }
        </style>
      </head>
      <body>
        <h1>${title}</h1>
        <div class="section">${content.replace(/\n/g, '<br>')}</div>
      </body>
    </html>
  `;

  await page.setContent(html, { waitUntil: 'load' });

  const pdfBuffer = await page.pdf({
    format: 'A4',
    printBackground: true,
    margin: {
      top: '20px',
      bottom: '20px',
      left: '20px',
      right: '20px'
    }
  });

  await browser.close();
  return pdfBuffer;
};

module.exports = { generateNotePDF };
