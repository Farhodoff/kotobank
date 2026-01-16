# JishoUz Platform - Kelajakdagi Rivojlanish Rejasi (Proposals)

Ushbu hujjat **JishoUz** platformasini "Antigravity" standartlari asosida yanada rivojlantirish uchun taklif va tavsiyalarni o'z ichiga oladi.

## 1. Texnik Arxitektura (Technical Architecture)

### 🔹 Ma'lumotlar Bazasi (Database)
Hozirgi CSV tizimidan haqiqiy ma'lumotlar bazasiga o'tish zarur.
*   **Taklif**: **PostgreSQL** (Supabase orqali) yoki **SQLite** (lokal).
*   **Sabab**: Foydalanuvchi progressini (Flashcard history, XP, Level) saqlab qolish uchun.
*   **Jadval strukturasi**:
    *   `users`: ID, name, email, avatar, streak.
    *   `progress`: user_id, vocab_id, status (learning, mastered).

### 🔹 User Authentication (Auth)
*   **Taklif**: **Clerk** yoki **NextAuth.js** integratsiyasi.
*   **Foydasi**: Har bir foydalanuvchi o'zining shaxsiy lug'ati va statistikasiga ega bo'ladi.

## 2. Foydalanuvchi Tajribasi (UX & Features)

### 🔹 "Spaced Repetition System" (SRS)
Anki kabi aqlli takrorlash tizimini joriy qilish.
*   Flashcardlar shunchaki random emas, balki foydalanuvchi xato qilgan so'zlarni tez-tez ko'rsatadigan algoritm asosida chiqishi kerak.
*   **Algoritm**: SuperMemo 2 (SM-2) algoritmini backendda (Python) yoki frontendda implementatsiya qilish.

### 🔹 "Contextual Immersion" (Matn Tahlili)
Hozirgi tahlil faqat so'zlarni ajratadi. Uni yanada aqlli qilish mumkin:
*   **AI Integration**: OpenAI (GPT-4o-mini) API ni ulash orqali butun gapning ma'nosini va nuanslarini tushuntirib berish.
*   **Auto-Example**: So'z ustiga bosganda, aynan shu so'z qatnashgan haqiqiy yangiliklar yoki anime dialoglaridan misollar keltirish.

### 🔹 Gamification 2.0
*   **Leagues (Ligalar)**: Haftalik eng ko'p o'qigan foydalanuvchilar reytingi.
*   **Badges (Nishonlar)**: "Early Bird" (Ertalab o'qigan), "Weekend Warrior" (Dam olish kuni o'qigan) kabi nishonlar.

## 3. UI va Dizayn (Design Polish)

### 🔹 Mobile-First Moslashuv
Hozirgi Glassmorphism desktopda ajoyib, lekin mobilda og'irlik qilishi mumkin.
*   **Bottom Navigation**: Mobilda pastki menyu (Tab Bar) qulayroq.
*   **Touch Gestures**: Flashcardlarni surish (swipe) uchun `react-use-gesture` librarysini qo'shish (Hozirgi tugmalar o'rniga).

### 🔹 Dark/Light Themes
Hozir faqat Dark mode mukammal ishlangan.
*   **Light Mode**: "Zen Garden" uslubida, oq va och yashil ranglar bilan yengil mavzu yaratish.

## 4. Performance (Tezlik)

### 🔹 Edge Caching
*   `GET /vocab` va `GET /grammar` so'rovlarini Redis yoki Next.js Cache yordamida tezlashtirish.

---
*Ushbu takliflar loyihaning MVP (Minimum Viable Product) bosqichidan to'liq huquqli SaaS mahsulotiga aylanishiga yordam beradi.*
