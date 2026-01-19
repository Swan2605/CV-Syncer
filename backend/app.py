from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import tempfile
from extractor import extract_text, get_similarity
from prompt import generate_feedback

app = Flask(__name__)
CORS(app)

@app.route('/', methods=['GET'])
def home():
    return jsonify({'status': 'Resume vs JD Analyzer Backend Running'}), 200

@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({'status': 'ok'}), 200

@app.route('/api/analyze', methods=['POST'])
def analyze():
    try:
        print('📨 Received analyze request')
        print(f'Files in request: {list(request.files.keys())}')
        
        resume_file = request.files.get('resume')
        jd_file = request.files.get('jd')

        if not resume_file or not jd_file:
            print('❌ Missing files')
            return jsonify({'error': 'Missing resume or JD file'}), 400

        print(f'📄 Resume file: {resume_file.filename}')
        print(f'📄 JD file: {jd_file.filename}')

        resume_temp = tempfile.NamedTemporaryFile(delete=False, suffix=os.path.splitext(resume_file.filename)[1])
        jd_temp = tempfile.NamedTemporaryFile(delete=False, suffix=os.path.splitext(jd_file.filename)[1])

        resume_file.save(resume_temp.name)
        jd_file.save(jd_temp.name)
        
        # Close temp files so they can be read/deleted properly
        resume_temp.close()
        jd_temp.close()
        
        print(f'✅ Files saved to temp: {resume_temp.name}, {jd_temp.name}')

        resume_text = extract_text(resume_temp.name)
        jd_text = extract_text(jd_temp.name)

        print(f'📝 Resume text length: {len(resume_text)}')
        print(f'📝 JD text length: {len(jd_text)}')

        try:
            os.unlink(resume_temp.name)
            os.unlink(jd_temp.name)
        except Exception as del_err:
            print(f' Warning deleting temp files: {del_err}')

        if not resume_text or not jd_text:
            print('❌ Could not extract text')
            return jsonify({'error': 'Could not extract text from files'}), 400

        similarity_score = get_similarity(resume_text, jd_text) * 100
        feedback = generate_feedback(resume_text, jd_text)

        print(f' Similarity score: {similarity_score:.2f}%')

        return jsonify({
            'similarity_score': similarity_score,
            'feedback': feedback,
            'resume_text': resume_text,
            'jd_text': jd_text,
            'resume_length': len(resume_text),
            'jd_length': len(jd_text),
        }), 200

    except Exception as e:
        print(f'❌ ERROR: {str(e)}')
        import traceback
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    print('Starting Resume vs JD Analyzer Backend...')
    print('Backend running at http://localhost:5000')
    app.run(host='0.0.0.0', port=5000, debug=False)
