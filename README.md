# 🇯🇵 JishoUz: Yapon Tili Intellektual Platformasi

**JishoUz** — bu O'zbekistonlik yapon tili o'rganuvchilari uchun maxsus yaratilgan, **Jisho.org** kabi keng qamrovli lug'at va tahlil tizimidir.

## 🎯 Loyihaning Viziyasi
Bizning maqsadimiz — yapon tilini o'rganuvchi hamyurtlarimiz uchun **o'zbek tilidagi eng mukammal raqamli vositani** yaratish. Bu shunchaki imtihon (JLPT) uchun vosita emas, balki yapon tili olamiga kirish eshigidir.

## 🌟 Imkoniyatlar

### 1. 🔍 Keng Qamrovli Tahlil
- Har qanday yaponcha matnni kiriting va bir zumda tahlil qiling.
- **Barcha darajalar (N5-N1)** uchun so'z va grammatikani aniqlash (hozirda N2 ma'lumotlar bazasi bilan, tez orada kengaytiriladi).
- So'zlarning o'zbekcha ma'nolari va kontekstual tushuntirishlari.

## 🌟 Asosiy Imkoniyatlar

### 1. 🧠 Aqlli Matn Tahlili (AI & NLP)
- **MeCab/Fugashi** orqali yaponcha matnni tokenizatsiya qilish.
- Matn ichidan **JLPT N2 so'zlarini** saralab olish.
- **N2 Grammatika** patternlarini aniqlash va tushuntirish.

### 2. 🎨 Premium Dizayn
- **Glassmorphism UI**: Zamonaviy, shishasimon va ko'zga yoqimli dizayn.
- **Dark/Light Mode**: "Midnight Sakura" (Tun) va "Clean Zen" (Kun) mavzulari.
- **Interaktiv Natijalar**: So'zlar ustida Furigana (o'qilishi) va ma'nosi.

### 3. 📚 O'rganish Vositalari
- **Flashcard Export**: Topilgan so'zlarni **Anki**, **CSV** yoki **JSON** formatida yuklab olish.
- **PDF Hisobot**: Tahlil natijalarini to'liq PDF hujjat sifatida saqlash.
- **Audio Talaffuz (TTS)**: Matnni tabiiy yapon tilida o'qib berish.

## 🛠 Texnologiyalar
Loyiha quyidagi texnologiyalar asosida qurilgan:
- **Python**: Asosiy dasturlash tili.
- **Streamlit**: Web interfeys (Frontend).
- **Fugashi/Unidic**: Yapon tili morfologik tahlili.
- **Pandas**: Ma'lumotlar bazasi bilan ishlash.

## 🚀 O'rnatish va Ishga Tushirish

Loyihani o'z kompyuteringizda ishga tushirish uchun quyidagi qadamlarni bajaring:

**1. Kutubxonalarni o'rnatish:**
```bash
pip install -r requirements.txt
```

**2. Dasturni ishga tushirish:**
```bash
streamlit run app.py
```

Dastur ishga tushgach, brauzerda `http://localhost:8501` manzilida ochiladi.

## 📂 Fayl Tuzilishi
- `app.py`: Asosiy dastur kodi.
- `n2_vocab.csv`: N2 so'zlar bazasi.
- `n2_grammar.csv`: N2 grammatika qoidalari.
- `tests/`: Dasturni tekshirish uchun testlar.

---
*Loyiha muallifi: Soyilov Farhod*
