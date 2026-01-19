from sentence_transformers import SentenceTransformer, util

# ✅ Load SBERT model
model = SentenceTransformer('all-MiniLM-L6-v2')

# ✅ Function to generate similarity feedback
def generate_feedback(resume: str, job_description: str) -> str:
    """
    Evaluates how well a resume matches a job description using Hugging Face's SBERT.

    Args:
        resume (str): The resume text.
        job_description (str): The job description text.

    Returns:
        str: Feedback with a similarity score and reasoning.
    """
    # Encode both texts
    embeddings = model.encode([resume, job_description], convert_to_tensor=True)

    # Compute cosine similarity
    score = util.pytorch_cos_sim(embeddings[0], embeddings[1]).item()
    score_percentage = round(score * 100, 2)

    # Simple reasoning logic
    reasoning = ""
    if score_percentage > 70:
        reasoning = "Excellent match. The resume closely aligns with the job description."
    elif score_percentage > 50:
        reasoning = "Good match. The resume contains many relevant points."
    elif score_percentage > 30:
        reasoning = "Moderate match. Some important points are missing."
    else:
        reasoning = "Low match. The resume does not align well with the job description."

    return f"Similarity Score: {score_percentage}/100\nReasoning: {reasoning}"
