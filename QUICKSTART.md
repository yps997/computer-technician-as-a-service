# 🚀 התקנה מהירה (Quickstart)

מדריך מהיר להפעלת המערכת ב-5 דקות!

## 📋 דרישות

- Python 3.8+
- Node.js 18+
- PostgreSQL (או חשבון Neon חינמי)

## ⚡ שלבים

### 1. Clone הפרויקט

```bash
git clone <repository-url>
cd computer-technician-as-a-service
```

### 2. Backend Setup (3 דקות)

```bash
cd backend

# יצירת virtual environment
python -m venv venv

# הפעלה (Windows)
venv\Scripts\activate
# או Mac/Linux
source venv/bin/activate

# התקנת dependencies
pip install -r requirements.txt

# הגדרות
cp .env.example .env
```

**ערוך את `backend/.env`:**
- אם יש לך Neon account, שנה את `DATABASE_URL`
- אחרת השאר את ברירת המחדל (SQLite)

```bash
# הרצת השרת
python run.py
```

✅ Backend רץ על: http://localhost:5000

### 3. Frontend Setup (2 דקות)

**טרמינל חדש:**

```bash
cd frontend

# התקנת dependencies
npm install

# הגדרות
cp .env.local.example .env.local

# הרצת השרת
npm run dev
```

✅ Frontend רץ על: http://localhost:3000

## 🎉 זהו! המערכת רצה!

### גישה מהירה:

**צד לקוח:**
- דף הבית: http://localhost:3000
- פתיחת תיקון: http://localhost:3000/new-repair
- מעקב: http://localhost:3000/track

**צד מנהל:**
- התחברות: http://localhost:3000/admin/login
- Username: `admin`
- Password: `admin123`

## 📝 צעדים הבאים

1. פתח בקשת תיקון חדשה
2. התחבר כמנהל
3. עדכן את הסטטוס
4. בדוק דוחות

## 🔥 טיפים

### SQLite במקום PostgreSQL

אם אין לך PostgreSQL, המערכת תעבוד עם SQLite אוטומטית.
פשוט השאר את ה-`DATABASE_URL` הדיפולטיבי.

### Neon Database (חינמי)

1. הירשם ב-https://neon.tech
2. צור database
3. העתק connection string
4. עדכן ב-`backend/.env`:

```env
DATABASE_URL=postgresql://user:pass@host/dbname?sslmode=require
```

### איפוס Database

```bash
cd backend
python -c "from app.database import Base, engine; Base.metadata.drop_all(engine); Base.metadata.create_all(engine)"
```

## ❓ בעיות?

ראה [README.md](README.md) לפרטים מלאים ופתרון בעיות.
