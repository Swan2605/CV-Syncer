import os
import fitz  # PyMuPDF
from docx import Document
from sentence_transformers import SentenceTransformer, util

# --- SBERT Similarity Setup ---
model = SentenceTransformer('all-MiniLM-L6-v2')

def get_similarity(resume_text, jd_text):
    # Logging for debug
    print(f"✅ Resume Length: {len(resume_text)}, JD Length: {len(jd_text)}")
    
    if not resume_text.strip() or not jd_text.strip():
        print("❌ One or both input texts are empty!")
        return 0.0  # Safe fallback

    embeddings = model.encode([resume_text, jd_text], convert_to_tensor=True)
    similarity = util.pytorch_cos_sim(embeddings[0], embeddings[1])
    return similarity.item()

# --- PDF Extraction ---
def extract_text_from_pdf(pdf_path):
    text = ""
    try:
        doc = fitz.open(pdf_path)
        for page in doc:
            text += page.get_text()
        if not text.strip():
            print(f"⚠️ Warning: No extractable text found in PDF: {pdf_path}")
    except Exception as e:
        print(f"❌ Error reading PDF: {e}")
    return text

# --- DOCX Extraction ---
def extract_text_from_docx(docx_path):
    try:
        doc = Document(docx_path)
        text = "\n".join([para.text for para in doc.paragraphs])
        if not text.strip():
            print(f"⚠️ Warning: DOCX file is empty or unreadable: {docx_path}")
        return text
    except Exception as e:
        print(f"❌ Error reading DOCX: {e}")
        return ""

# --- Auto-detect file type and extract text ---
def extract_text(file_path):
    ext = os.path.splitext(file_path)[1].lower()
    if ext == ".pdf":
        return extract_text_from_pdf(file_path)
    elif ext == ".docx":
        return extract_text_from_docx(file_path)
    else:
        print(f"❌ Unsupported file type: {ext}")
        return ""

# Optional: For debugging standalone usage
# if __name__ == "__main__":
#     resume_path = r"C:\Users\Suhani Jaiswal\Downloads\May_'25.pdf"
#     jd_path = r"C:\Users\Suhani Jaiswal\Downloads\Haptiq- internship hiring process 2025.pdf"
#     resume_text = extract_text(resume_path)
#     jd_text = extract_text(jd_path)
#     print(f"Similarity Score: {get_similarity(resume_text, jd_text):.4f}")
#     feedback = generate_feedback(resume_text, jd_text)
#     print("\nGPT Feedback:\n", feedback)
