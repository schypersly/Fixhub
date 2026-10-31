const fs = require('fs');
const path = require('path');

const rootDir = __dirname;
const htmlFiles = [
    'index.html',
    'Main/index.html',
    'Main/tracking.html',
    'Main/teknisi/index.html',
    'Main/location.html',
    'Main/help.html',
    'Main/faq.html',
    'Main/diagnosa/pc.html',
    'Main/diagnosa/mouse.html',
    'Main/diagnosa/laptop.html',
    'Main/diagnosa/kamera.html',
    'Main/diagnosa/hp.html',
    'Main/diagnosa/hasil.html',
    'Main/checkout.html',
    'Main/chatbot-page.html',
    'Main/Blog/blog1.html',
    'Main/Blog/blog2.html',
    'Main/Blog/blog3.html',
    'Main/Blog/blog4.html',
    'Main/Blog/blog5.html',
    'Main/Blog/blog6.html',
    'Main/Blog/blog7.html',
    'Main/Blog/blog8.html',
    'Main/Blog/blog9.html',
    'Main/Blog/blog10.html',
    'Main/Blog/blog11.html',
    'Main/Blog/blog12.html',
];

htmlFiles.forEach(file => {
    const fullPath = path.join(rootDir, file);
    if (fs.existsSync(fullPath)) {
        let content = fs.readFileSync(fullPath, 'utf8');
        
        // Remove existing if any to avoid duplicates
        content = content.replace(/<link rel="stylesheet" href="[^"]*darkmode\.css">/g, '');
        content = content.replace(/<script src="[^"]*darkmode\.js"><\/script>/g, '');
        
        // Calculate relative path
        const relativeDepth = file.split('/').length - 1;
        const relativePrefix = relativeDepth === 0 ? '' : '../'.repeat(relativeDepth);
        
        const cssTag = `<link rel="stylesheet" href="${relativePrefix}darkmode.css">\n`;
        const jsTag = `<script src="${relativePrefix}darkmode.js"></script>\n`;
        
        // Insert right before </head>
        content = content.replace('</head>', `    ${cssTag}    ${jsTag}</head>`);
        
        fs.writeFileSync(fullPath, content);
        console.log('Updated ' + file);
    }
});
