from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from fugashi import Tagger
import pandas as pd
import os
from typing import List, Optional

app = FastAPI()

# Allow CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Tagger
tagger = Tagger()

# Data Loading (reusing logic from app.py)
VOCAB_FILE = 'n2_vocab.csv'
GRAMMAR_FILE = 'n2_grammar.csv'

vocab_db = {}
grammar_db = pd.DataFrame()

def load_data():
    global vocab_db, grammar_db
    if os.path.exists(VOCAB_FILE):
        df_v = pd.read_csv(VOCAB_FILE, on_bad_lines='skip').fillna("")
        vocab_db = df_v.set_index('kanji').T.to_dict()
    
    if os.path.exists(GRAMMAR_FILE):
        df_g = pd.read_csv(GRAMMAR_FILE, on_bad_lines='skip').fillna("")
        grammar_db = df_g

load_data()

# Data Models
class AnalysisRequest(BaseModel):
    text: str

class TokenResult(BaseModel):
    surface: str
    kana: Optional[str] = None
    reading: Optional[str] = None
    meaning: Optional[str] = None
    is_vocab: bool = False

class GrammarResult(BaseModel):
    grammar: str
    meaning: str
    example: Optional[str] = None

class AnalysisResponse(BaseModel):
    tokens: List[TokenResult]
    vocab: List[TokenResult]
    grammar: List[GrammarResult]
    stats: dict

@app.get("/")
def read_root():
    return {"status": "ok", "message": "JishouZ API is running"}

@app.post("/analyze", response_model=AnalysisResponse)
def analyze_text(request: AnalysisRequest):
    text = request.text
    if not text:
        raise HTTPException(status_code=400, detail="Text is empty")

    tokens_result = []
    detected_vocab = []
    found_grammar = []

    # 1. Grammar Analysis
    if not grammar_db.empty:
        for _, row in grammar_db.iterrows():
            if str(row['grammar']) in text:
                found_grammar.append({
                    "grammar": row['grammar'],
                    "meaning": row['meaning'],
                    "example": row.get('example', "")
                })

    # 2. Tokenization & Vocab Matching
    try:
        parsed_tokens = tagger(text)
        for word in parsed_tokens:
            surface = word.surface
            if not surface.strip():
                continue
            
            kana = word.feature.kana if word.feature.kana else ""
            
            token_data = {
                "surface": surface,
                "kana": kana,
                "is_vocab": False,
                "reading": "",
                "meaning": ""
            }

            if surface in vocab_db:
                token_data["is_vocab"] = True
                token_data["reading"] = vocab_db[surface].get("reading", "")
                token_data["meaning"] = vocab_db[surface].get("meaning", "")
                
                # Avoid duplicates in detected list
                if not any(d['surface'] == surface for d in detected_vocab):
                    detected_vocab.append(token_data)
            
            tokens_result.append(token_data)

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

    # 3. Statistics
    total_tokens = len(tokens_result)
    n2_tokens = len(detected_vocab)
    coverage = (n2_tokens / total_tokens * 100) if total_tokens > 0 else 0

    return {
        "tokens": tokens_result,
        "vocab": detected_vocab,
        "grammar": found_grammar,
        "stats": {
            "total_tokens": total_tokens,
            "n2_count": n2_tokens,
            "coverage": round(coverage, 1)
        }
    }

@app.get("/grammar")
def get_grammar(limit: int = 50, offset: int = 0):
    if grammar_db.empty:
        return []
    
    # Convert DataFrame to list of dicts
    records = grammar_db.iloc[offset:offset+limit].to_dict(orient='records')
    # Replace NaN with empty string just in case
    for r in records:
        for k, v in r.items():
            if pd.isna(v):
                r[k] = ""
    return records

@app.get("/vocab")
def get_vocab(limit: int = 50, offset: int = 0):
    # vocab_db is a dict {kanji: {reading: ..., meaning: ...}}
    # Convert to list for pagination
    all_vocab = []
    for kanji, data in vocab_db.items():
        all_vocab.append({
            "kanji": kanji,
            "reading": data.get("reading", ""),
            "meaning": data.get("meaning", "")
        })
    
    return all_vocab[offset:offset+limit]
