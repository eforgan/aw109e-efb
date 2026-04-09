const fs = require('fs');
const pdf = require('pdf-parse');

const pdfPath = 'C:\\Users\\k_for\\OneDrive\\Desktop\\Proyecto AI\\AW109E_EFB\\AW109E Power Flight Manual\\AW109E RFM PARTE 1 SECCION 3 PROCEDIMIENTOS DE EMERGENCIA.pdf';
const outputPath = 'C:\\Users\\k_for\\.gemini\\antigravity\\brain\\de0e50c7-e70a-47ed-82a4-5c6e35856585\\scratch\\qrh_raw_text.txt';

let dataBuffer = fs.readFileSync(pdfPath);

pdf(dataBuffer, { max: 15 }).then(function(data) {
    // data.text contiene el texto extraído
    fs.mkdirSync('C:\\Users\\k_for\\.gemini\\antigravity\\brain\\de0e50c7-e70a-47ed-82a4-5c6e35856585\\scratch', { recursive: true });
    fs.writeFileSync(outputPath, data.text);
    console.log(`Texto extraído a: ${outputPath}`);
    console.log(`Páginas: ${data.numpages}`);
}).catch(err => {
    console.error("Error leyendo PDF:", err);
});
