import streamlit as st
from fugashi import Tagger
import pandas as pd
import os
from fpdf import FPDF
from gtts import gTTS
import base64
import io
import json
from datetime import datetime

# 1. Analizatorni xavfsiz yuklash
@st.cache_resource
def get_tagger():
    try:
        return Tagger()
    except Exception:
        return None

tagger = get_tagger()

# 2. Ma'lumotlarni yuklash va None qiymatlarni tozalash
@st.cache_data
def load_all_data():
    vocab_file = 'n2_vocab.csv'
    grammar_file = 'n2_grammar.csv'
    v_db, g_db = {}, pd.DataFrame(columns=['grammar', 'meaning', 'example'])
    
    if os.path.exists(vocab_file):
        df_v = pd.read_csv(vocab_file, on_bad_lines='skip').fillna("") # Bo'sh joylarni None emas, "" qiladi
        v_db = df_v.set_index('kanji').T.to_dict()
    if os.path.exists(grammar_file):
        df_g = pd.read_csv(grammar_file, on_bad_lines='skip').fillna("")
        g_db = df_g
    return v_db, g_db

vocab_db, grammar_db = load_all_data()

# 3. Dark Mode CSS
def apply_custom_css(theme='light'):
    if theme == 'dark':
        css = """
        <style>
        :root {
            --bg-primary: #1a1a2e;
            --bg-secondary: #16213e;
            --text-primary: #eee;
            --text-secondary: #aaa;
            --accent-color: #0f3460;
            --highlight-color: #e94560;
            --card-bg: #0f3460;
        }
        
        .stApp {
            background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
        }
        
        .main .block-container {
            background-color: rgba(15, 52, 96, 0.3);
            border-radius: 15px;
            padding: 2rem;
            backdrop-filter: blur(10px);
        }
        
        h1, h2, h3 {
            color: #e94560 !important;
            text-shadow: 0 0 10px rgba(233, 69, 96, 0.3);
        }
        
        .stTextArea textarea {
            background-color: #16213e !important;
            color: #eee !important;
            border: 2px solid #0f3460 !important;
            border-radius: 10px !important;
        }
        
        .stButton button {
            background: linear-gradient(135deg, #e94560 0%, #0f3460 100%) !important;
            color: white !important;
            border: none !important;
            border-radius: 8px !important;
            padding: 0.5rem 2rem !important;
            font-weight: bold !important;
            transition: all 0.3s ease !important;
        }
        
        .stButton button:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(233, 69, 96, 0.4) !important;
        }
        
        div[data-testid="stMetric"] {
            background-color: rgba(15, 52, 96, 0.5);
            padding: 1rem;
            border-radius: 10px;
            border: 1px solid #e94560;
        }
        </style>
        """
    else:  # light mode
        css = """
        <style>
        :root {
            --bg-primary: #f0f2f6;
            --bg-secondary: #ffffff;
            --text-primary: #262730;
            --accent-color: #4a90e2;
            --highlight-color: #ff6b6b;
        }
        
        .stApp {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        
        .main .block-container {
            background-color: rgba(255, 255, 255, 0.95);
            border-radius: 15px;
            padding: 2rem;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }
        
        h1, h2, h3 {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        
        .stTextArea textarea {
            border: 2px solid #667eea !important;
            border-radius: 10px !important;
            transition: all 0.3s ease !important;
        }
        
        .stTextArea textarea:focus {
            border-color: #764ba2 !important;
            box-shadow: 0 0 0 2px rgba(118, 75, 162, 0.2) !important;
        }
        
        .stButton button {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
            color: white !important;
            border: none !important;
            border-radius: 25px !important;
            padding: 0.5rem 2rem !important;
            font-weight: bold !important;
            transition: all 0.3s ease !important;
        }
        
        .stButton button:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4) !important;
        }
        
        div[data-testid="stMetric"] {
            background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
            padding: 1rem;
            border-radius: 10px;
            border: 2px solid #667eea;
        }
        </style>
        """
    st.markdown(css, unsafe_allow_html=True)

# 4. Flashcard funksiyalari
def generate_flashcards(detected_vocab):
    """Topilgan so'zlardan flashcard yaratish"""
    flashcards = []
    for vocab in detected_vocab:
        flashcard = {
            'front': vocab.get("So'z", ""),
            'back_reading': vocab.get("O'qilishi", ""),
            'back_meaning': vocab.get("Ma'nosi", ""),
            'timestamp': datetime.now().isoformat()
        }
        flashcards.append(flashcard)
    return flashcards

def export_flashcards_csv(flashcards):
    """Flashcardlarni CSV formatda export qilish"""
    df = pd.DataFrame(flashcards)
    return df.to_csv(index=False).encode('utf-8-sig')

def export_flashcards_json(flashcards):
    """Flashcardlarni JSON formatda export qilish"""
    return json.dumps(flashcards, ensure_ascii=False, indent=2).encode('utf-8')

def export_flashcards_anki(flashcards):
    """Flashcardlarni Anki formatda export qilish (tab-separated)"""
    lines = []
    for card in flashcards:
        # Format: Front\tBack (reading + meaning)
        front = card['front']
        back = f"{card['back_reading']} - {card['back_meaning']}"
        lines.append(f"{front}\t{back}")
    return "\n".join(lines).encode('utf-8')

# 5. Audio talaffuz funksiyasi
def play_audio(text):
    if text.strip():
        try:
            tts = gTTS(text=text, lang='ja')
            fp = io.BytesIO()
            tts.write_to_fp(fp)
            fp.seek(0)
            st.sidebar.audio(fp, format='audio/mp3')
        except Exception:
            st.sidebar.error("Ovoz tayyorlashda internet xatosi!")

# 4. PDF yaratish funksiyasi
def generate_pdf(user_input, detected_vocab, found_grammar, total_count, n2_count, n2_ratio):
    """
    Tahlil natijalarini PDF formatida yaratadi
    """
    try:
        pdf = FPDF()
        pdf.add_page()
        
        # Yaponcha shriftni qo'shish
        font_path = 'NotoSansJP-VariableFont_wght.ttf'
        if os.path.exists(font_path):
            pdf.add_font('NotoSansJP', '', font_path, uni=True)
            pdf.set_font('NotoSansJP', size=12)
        else:
            # Agar yaponcha shrift bo'lmasa, standart shriftdan foydalanish
            pdf.set_font('Arial', size=12)
        
        # Sarlavha
        pdf.set_font('Arial', 'B', 16)
        pdf.cell(0, 10, 'JLPT N2 Tahlil Natijalari', ln=True, align='C')
        pdf.ln(5)
        
        # Sana
        from datetime import datetime
        pdf.set_font('Arial', '', 10)
        pdf.cell(0, 10, f'Sana: {datetime.now().strftime("%Y-%m-%d %H:%M")}', ln=True)
        pdf.ln(5)
        
        # Statistika
        pdf.set_font('Arial', 'B', 14)
        pdf.cell(0, 10, 'Statistika:', ln=True)
        pdf.set_font('Arial', '', 12)
        pdf.cell(0, 8, f"Jami so'zlar: {total_count}", ln=True)
        pdf.cell(0, 8, f"N2 so'zlar: {n2_count}", ln=True)
        pdf.cell(0, 8, f"N2 qamrovi: {n2_ratio:.1f}%", ln=True)
        pdf.ln(5)
        
        # Asl matn
        pdf.set_font('Arial', 'B', 14)
        pdf.cell(0, 10, 'Tahlil qilingan matn:', ln=True)
        
        if os.path.exists(font_path):
            pdf.set_font('NotoSansJP', size=11)
        else:
            pdf.set_font('Arial', '', 11)
        
        # Matnni qatorlarga bo'lib chiqarish
        pdf.multi_cell(0, 8, user_input[:500])  # Birinchi 500 belgini ko'rsatish
        pdf.ln(5)
        
        # Topilgan so'zlar
        pdf.set_font('Arial', 'B', 14)
        pdf.cell(0, 10, f"Topilgan N2 So'zlar ({len(detected_vocab)}):", ln=True)
        pdf.set_font('Arial', '', 10)
        
        if detected_vocab:
            # Jadval sarlavhasi
            pdf.set_fill_color(200, 220, 255)
            pdf.cell(60, 8, "So'z", 1, 0, 'C', True)
            pdf.cell(60, 8, "O'qilishi", 1, 0, 'C', True)
            pdf.cell(70, 8, "Ma'nosi", 1, 1, 'C', True)
            
            # Jadval ma'lumotlari
            for vocab in detected_vocab[:20]:  # Birinchi 20 ta so'zni ko'rsatish
                # Yaponcha so'z uchun maxsus shrift
                if os.path.exists(font_path):
                    pdf.set_font('NotoSansJP', size=10)
                    pdf.cell(60, 8, vocab.get("So'z", ""), 1, 0, 'L')
                    pdf.cell(60, 8, vocab.get("O'qilishi", ""), 1, 0, 'L')
                else:
                    pdf.set_font('Arial', '', 10)
                    pdf.cell(60, 8, vocab.get("So'z", "")[:20], 1, 0, 'L')
                    pdf.cell(60, 8, vocab.get("O'qilishi", "")[:20], 1, 0, 'L')
                
                pdf.set_font('Arial', '', 10)
                meaning = vocab.get("Ma'nosi", "")[:30]
                pdf.cell(70, 8, meaning, 1, 1, 'L')
        else:
            pdf.cell(0, 8, "N2 so'zlar topilmadi", ln=True)
        
        pdf.ln(5)
        
        # Grammatika patternlari
        pdf.set_font('Arial', 'B', 14)
        pdf.cell(0, 10, f"Topilgan N2 Grammatika ({len(found_grammar)}):", ln=True)
        pdf.set_font('Arial', '', 10)
        
        if found_grammar:
            for i, g in enumerate(found_grammar[:10], 1):  # Birinchi 10 ta
                if os.path.exists(font_path):
                    pdf.set_font('NotoSansJP', size=10)
                    pdf.multi_cell(0, 8, f"{i}. {g.get('grammar', '')}")
                else:
                    pdf.set_font('Arial', '', 10)
                    pdf.multi_cell(0, 8, f"{i}. {g.get('grammar', '')[:50]}")
                
                pdf.set_font('Arial', '', 10)
                pdf.multi_cell(0, 8, f"   Ma'nosi: {g.get('meaning', '')}")
                pdf.ln(2)
        else:
            pdf.cell(0, 8, "Grammatika patternlari topilmadi", ln=True)
        
        # PDF ni bytes formatida qaytarish
        return bytes(pdf.output(dest='S'))
    
    except Exception as e:
        st.error(f"PDF yaratishda xatolik: {str(e)}")
        return None

# 6. Asosiy UI
st.set_page_config(page_title="N2 AI Super Analyzer", layout="wide", initial_sidebar_state="expanded")

# Theme initialization
if 'theme' not in st.session_state:
    st.session_state.theme = 'light'

# Apply CSS
apply_custom_css(st.session_state.theme)

st.title("🇯🇵 JLPT N2 Super Intellektual Tizimi")

user_input = st.text_area("Yaponcha matnni kiriting:", height=200)

if st.button("Tahlilni boshlash"):
    if user_input and tagger:
        # Tahlil jarayoni
        found_grammar = []
        if not grammar_db.empty:
            for _, row in grammar_db.iterrows():
                if str(row['grammar']) in user_input:
                    found_grammar.append(row)

        detected_vocab = []
        html_res = '<div style="line-height: 3.5; font-size: 1.5rem; background-color: #ffffff; padding: 25px; border-radius: 15px; border: 1px solid #e1e4e8;">'
        
        total_tokens = list(tagger(user_input))
        for word in total_tokens:
            surface = word.surface
            # Bo'sh joylar va yangi qatorlarni tashlab o'tamiz (None chiqishini oldini oladi)
            if not surface.strip():
                html_res += surface
                continue

            kana = word.feature.kana if word.feature.kana is not None else ""
            
            if surface in vocab_db:
                m = vocab_db[surface].get("meaning") or "Ma'no yo'q"
                r = vocab_db[surface].get("reading") or ""
                rt_tag = f'<rt style="font-size:0.6em; color:#e67e22;">{kana}</rt>' if kana else ""
                html_res += f'<ruby style="background-color:#fff3cd; border-bottom:3px solid #ffa500; padding:2px; border-radius:4px;" title="{m}">{surface}{rt_tag}</ruby> '
                
                if not any(d["So'z"] == surface for d in detected_vocab):
                    detected_vocab.append({"So'z": surface, "O'qilishi": r, "Ma'nosi": m})
            else:
                # Iyeroglif bo'lsa yashil, bo'lmasa oddiy matn
                if kana and any('\u4e00' <= c <= '\u9faf' for c in surface):
                    html_res += f'<ruby style="color:#2ecc71;">{surface}<rt style="font-size:0.6em; color:#95a5a6;">{kana}</rt></ruby> '
                else:
                    html_res += surface
        
        st.markdown(html_res + "</div>", unsafe_allow_html=True)

        # Statistika (Sidebar)
        st.sidebar.header("🎨 Tema")
        # Theme toggle
        col1, col2 = st.sidebar.columns(2)
        with col1:
            if st.button("☀️ Light", use_container_width=True):
                st.session_state.theme = 'light'
                st.rerun()
        with col2:
            if st.button("🌙 Dark", use_container_width=True):
                st.session_state.theme = 'dark'
                st.rerun()
        
        st.sidebar.markdown(f"**Joriy tema:** {'🌙 Dark Mode' if st.session_state.theme == 'dark' else '☀️ Light Mode'}")
        st.sidebar.divider()
        
        st.sidebar.header("📊 Matn Analitikasi")
        if st.sidebar.button("🔊 Ovozni tayyorlash"):
            play_audio(user_input)

        total_count = len(total_tokens)
        n2_count = len(detected_vocab)
        n2_ratio = (n2_count * 100 / total_count) if total_count > 0 else 0
        st.sidebar.metric("Jami so'zlar", total_count)
        st.sidebar.write(f"**N2 qamrovi:** {n2_ratio:.1f}%")
        st.sidebar.progress(min(n2_ratio / 20, 1.0))
        
        # PDF yuklab olish tugmasi
        st.sidebar.divider()
        st.sidebar.subheader("📥 Natijalarni Saqlash")
        
        pdf_bytes = generate_pdf(user_input, detected_vocab, found_grammar, 
                                 total_count, n2_count, n2_ratio)
        
        if pdf_bytes:
            from datetime import datetime
            filename = f"n2_tahlil_{datetime.now().strftime('%Y%m%d_%H%M%S')}.pdf"
            
            st.sidebar.download_button(
                label="📄 PDF yuklab olish",
                data=pdf_bytes,
                file_name=filename,
                mime="application/pdf",
                use_container_width=True
            )
        
        # Flashcard tizimi
        st.sidebar.divider()
        st.sidebar.subheader("📇 Flashcard Export")
        
        if detected_vocab:
            flashcards = generate_flashcards(detected_vocab)
            st.sidebar.write(f"**{len(flashcards)} ta flashcard tayyor**")
            
            # Export format tanlash
            export_format = st.sidebar.radio(
                "Format tanlang:",
                ["CSV", "JSON", "Anki (TXT)"]
            )
            
            # Export qilish
            if export_format == "CSV":
                csv_data = export_flashcards_csv(flashcards)
                st.sidebar.download_button(
                    label="📥 CSV yuklab olish",
                    data=csv_data,
                    file_name=f"n2_flashcards_{datetime.now().strftime('%Y%m%d_%H%M%S')}.csv",
                    mime="text/csv",
                    use_container_width=True
                )
            elif export_format == "JSON":
                json_data = export_flashcards_json(flashcards)
                st.sidebar.download_button(
                    label="📥 JSON yuklab olish",
                    data=json_data,
                    file_name=f"n2_flashcards_{datetime.now().strftime('%Y%m%d_%H%M%S')}.json",
                    mime="application/json",
                    use_container_width=True
                )
            else:  # Anki format
                anki_data = export_flashcards_anki(flashcards)
                st.sidebar.download_button(
                    label="📥 Anki TXT yuklab olish",
                    data=anki_data,
                    file_name=f"n2_flashcards_anki_{datetime.now().strftime('%Y%m%d_%H%M%S')}.txt",
                    mime="text/plain",
                    use_container_width=True
                )
            
            # Flashcard preview
            with st.sidebar.expander("👁️ Flashcard Preview"):
                if flashcards:
                    preview_card = flashcards[0]
                    st.markdown(f"**Front:** {preview_card['front']}")
                    st.markdown(f"**Back:** {preview_card['back_reading']}")
                    st.markdown(f"**Meaning:** {preview_card['back_meaning']}")
        else:
            st.sidebar.info("Flashcard yaratish uchun matnni tahlil qiling")

        # Natijalar jadvali
        st.divider()
        col1, col2 = st.columns(2)
        with col1:
            st.subheader("📚 Topilgan N2 So'zlar")
            if detected_vocab:
                st.table(pd.DataFrame(detected_vocab))
        with col2:
            st.subheader("📝 Topilgan N2 Grammatika")
            for g in found_grammar:
                st.success(f"**{g['grammar']}**: {g['meaning']}")
    else:
        st.warning("Matn kiriting!")