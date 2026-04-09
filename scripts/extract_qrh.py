import fitz  # PyMuPDF
import sys
import os

pdf_path = r"C:\Users\k_for\OneDrive\Desktop\Proyecto AI\AW109E_EFB\AW109E Power Flight Manual\AW109E RFM PARTE 1 SECCION 3 PROCEDIMIENTOS DE EMERGENCIA.pdf"
output_path = r"C:\Users\k_for\.gemini\antigravity\brain\de0e50c7-e70a-47ed-82a4-5c6e35856585\scratch\qrh_raw_text.txt"

# Asegurar que el directorio scratch existe
os.makedirs(os.path.dirname(output_path), exist_ok=True)

try:
    doc = fitz.open(pdf_path)
    
    with open(output_path, "w", encoding="utf-8") as f:
        # Extraer texto de las primeras 15 páginas para investigar estructura
        end_page = min(15, len(doc))
        for page_num in range(end_page):
            page = doc[page_num]
            text = page.get_text("text")
            f.write(f"--- PAGE {page_num + 1} ---\n")
            f.write(text)
            f.write("\n\n")
            
    print(f"Extracción exitosa. Texto guardado en {output_path}")
    print(f"Total de páginas en el documento: {len(doc)}")
except Exception as e:
    print(f"Error al leer PDF: {e}")
