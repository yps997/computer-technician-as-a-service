# 🔧 מערכת ניהול מעבדת תיקונים

מערכת ניהול מלאה למעבדת תיקוני טלפונים ומחשבים, כוללת צד לקוח וצד מנהל.

## 📋 תוכן עניינים

- [תכונות](#תכונות)
- [טכנולוגיות](#טכנולוגיות)
- [דרישות מקדימות](#דרישות-מקדימות)
- [התקנה](#התקנה)
- [הרצה](#הרצה)
- [מבנה הפרויקט](#מבנה-הפרויקט)
- [API Documentation](#api-documentation)
- [פתרון בעיות](#פתרון-בעיות)

## ✨ תכונות

### צד לקוח
- ✅ פתיחת בקשת תיקון חדשה
- ✅ מעקב אחר סטטוס תיקון לפי מספר טלפון
- ✅ צפייה בהיסטוריית תיקונים
- ✅ ממשק נוח וריספונסיבי לנייד

### צד מנהל
- ✅ לוח בקרה עם סטטיסטיקות מלאות
- ✅ ניהול לקוחות והזמנות תיקון
- ✅ עדכון סטטוסים ומחירים
- ✅ דוחות יומיים והכנסות
- ✅ מערכת הרשאות (מנהל/טכנאי)
- ✅ חיפוש וסינון מתקדם

## 🛠 טכנולוגיות

### Backend
- **Flask** - Python web framework
- **SQLAlchemy** - ORM
- **PostgreSQL** - Database (Neon compatible)
- **JWT** - Authentication
- **Flask-CORS** - CORS support

### Frontend
- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **React Hot Toast** - Notifications

## 📦 דרישות מקדימות

- Python 3.8+
- Node.js 18+
- PostgreSQL (או חשבון Neon)
- npm או yarn

## 🚀 התקנה

### 1. Clone הפרויקט

```bash
git clone <repository-url>
cd computer-technician-as-a-service
```

### 2. הגדרת Backend

```bash
cd backend

# יצירת virtual environment
python -m venv venv

# הפעלת virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# התקנת dependencies
pip install -r requirements.txt

# העתקת קובץ הגדרות
cp .env.example .env

# ערוך את .env עם הפרטים שלך
```

### 3. הגדרת Database

#### אופציה א': שימוש ב-Neon (מומלץ)

1. צור חשבון ב-[Neon](https://neon.tech)
2. צור database חדש
3. העתק את ה-connection string
4. עדכן את `DATABASE_URL` בקובץ `.env`:

```env
DATABASE_URL=postgresql://username:password@ep-xxx.region.aws.neon.tech/repair_shop?sslmode=require
```

#### אופציה ב': PostgreSQL מקומי

```bash
# התחברות ל-PostgreSQL
psql -U postgres

# יצירת database
CREATE DATABASE repair_shop;

# הרצת הסכמה
\i database/init.sql
```

### 4. אתחול Database

```bash
# מתוך תיקיית backend
python -c "from app import create_app; app = create_app(); app.app_context().push(); from app.database import init_db; init_db()"
```

### 5. הגדרת Frontend

```bash
cd ../frontend

# התקנת dependencies
npm install

# העתקת קובץ הגדרות
cp .env.local.example .env.local

# ערוך את .env.local
```

עדכן את `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## ▶️ הרצה

### Development Mode

#### Backend (Terminal 1)

```bash
cd backend
source venv/bin/activate  # או venv\Scripts\activate בWindows
python run.py
```

Backend ירוץ על: `http://localhost:5000`

#### Frontend (Terminal 2)

```bash
cd frontend
npm run dev
```

Frontend ירוץ על: `http://localhost:3000`

### Production Mode

#### Backend

```bash
cd backend
gunicorn -w 4 -b 0.0.0.0:5000 "app:create_app()"
```

#### Frontend

```bash
cd frontend
npm run build
npm start
```

## 📁 מבנה הפרויקט

```
computer-technician-as-a-service/
├── backend/
│   ├── app/
│   │   ├── __init__.py          # Flask app initialization
│   │   ├── database.py          # Database configuration
│   │   ├── models/              # SQLAlchemy models
│   │   │   ├── customer.py
│   │   │   ├── repair_order.py
│   │   │   └── admin.py
│   │   ├── repositories/        # Data access layer
│   │   │   ├── customer_repository.py
│   │   │   ├── repair_order_repository.py
│   │   │   └── admin_repository.py
│   │   ├── services/            # Business logic
│   │   │   ├── customer_service.py
│   │   │   ├── repair_order_service.py
│   │   │   └── admin_service.py
│   │   └── routes/              # API endpoints
│   │       ├── customer_routes.py
│   │       ├── repair_order_routes.py
│   │       └── admin_routes.py
│   ├── config.py                # Configuration
│   ├── run.py                   # Entry point
│   └── requirements.txt         # Python dependencies
├── frontend/
│   ├── app/                     # Next.js App Router
│   │   ├── page.tsx             # Home page
│   │   ├── layout.tsx           # Root layout
│   │   ├── new-repair/          # New repair form
│   │   ├── track/               # Track repair status
│   │   └── admin/               # Admin panel
│   │       ├── login/
│   │       ├── dashboard/
│   │       ├── customers/
│   │       ├── orders/
│   │       └── reports/
│   ├── components/              # React components
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── AdminLayout.tsx
│   ├── lib/                     # Utilities
│   │   ├── api.ts               # API client
│   │   └── auth.ts              # Authentication helpers
│   └── package.json
├── database/
│   └── init.sql                 # Database schema
└── README.md
```

## 📡 API Documentation

### Customer Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/customers/` | יצירת לקוח חדש |
| GET | `/api/customers/` | קבלת כל הלקוחות |
| GET | `/api/customers/{id}` | קבלת לקוח לפי ID |
| PUT | `/api/customers/{id}` | עדכון לקוח |
| DELETE | `/api/customers/{id}` | מחיקת לקוח |
| GET | `/api/customers/search?q={query}` | חיפוש לקוחות |
| POST | `/api/customers/track` | מעקב לפי טלפון |
| GET | `/api/customers/stats` | סטטיסטיקות |

### Repair Order Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/orders/` | יצירת הזמנה חדשה |
| GET | `/api/orders/` | קבלת כל ההזמנות |
| GET | `/api/orders/{id}` | קבלת הזמנה לפי ID |
| PUT | `/api/orders/{id}` | עדכון הזמנה |
| DELETE | `/api/orders/{id}` | מחיקת הזמנה |
| GET | `/api/orders/customer/{id}` | הזמנות של לקוח |
| GET | `/api/orders/unpaid` | הזמנות שלא שולמו |
| GET | `/api/orders/recent?limit={n}` | הזמנות אחרונות |
| GET | `/api/orders/daily-report?date={date}` | דוח יומי |

### Admin Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/admin/login` | התחברות |
| POST | `/api/admin/register` | הרשמת מנהל (דורש הרשאה) |
| GET | `/api/admin/` | קבלת כל המנהלים |
| GET | `/api/admin/{id}` | קבלת מנהל לפי ID |
| PUT | `/api/admin/{id}` | עדכון מנהל |
| DELETE | `/api/admin/{id}` | מחיקת מנהל |
| GET | `/api/admin/verify` | אימות token |

### Example Requests

#### יצירת לקוח חדש

```bash
curl -X POST http://localhost:5000/api/customers/ \
  -H "Content-Type: application/json" \
  -d '{
    "full_name": "ישראל ישראלי",
    "phone": "050-1234567",
    "email": "israel@example.com",
    "device_type": "טלפון",
    "model": "iPhone 13",
    "problem_description": "מסך שבור"
  }'
```

#### התחברות מנהל

```bash
curl -X POST http://localhost:5000/api/admin/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "admin123"
  }'
```

## 🔐 משתמש ברירת מחדל

המערכת מגיעה עם משתמש מנהל ברירת מחדל:

- **Username:** `admin`
- **Password:** `admin123`
- **Role:** `manager`

**חשוב:** שנה את הסיסמה מיד בסביבת ייצור!

## 🐛 פתרון בעיות

### Backend לא עולה

1. בדוק שה-virtual environment מופעל
2. ודא ש-PostgreSQL רץ
3. בדוק את ה-DATABASE_URL בקובץ `.env`
4. הרץ: `pip install -r requirements.txt` שוב

### Frontend לא עולה

1. בדוק שה-Backend רץ
2. ודא ש-`NEXT_PUBLIC_API_URL` נכון ב-`.env.local`
3. הרץ: `npm install` שוב
4. נקה cache: `rm -rf .next && npm run dev`

### שגיאות CORS

ודא ש-Frontend ו-Backend רצים על הפורטים הנכונים ושקובץ ה-`.env` מוגדר כראוי.

### בעיות Database

```bash
# אתחול מחדש של ה-database
cd backend
python -c "from app.database import Base, engine; Base.metadata.drop_all(engine); Base.metadata.create_all(engine)"
```

## 📝 הערות נוספות

### סביבת ייצור (Production)

1. שנה את כל ה-SECRET_KEY ב-`.env`
2. כבה DEBUG mode: `DEBUG=False`
3. הגדר CORS origins נכונים
4. השתמש ב-HTTPS
5. הגדר database backups
6. הוסף rate limiting
7. הוסף logging מתאים

### אבטחה

- הסיסמאות מוצפנות עם bcrypt
- JWT tokens עם תפוגה של 24 שעות
- CORS מוגדר כראוי
- Input validation על כל הנתונים

### ביצועים

- Database indexes על שדות מרכזיים
- Connection pooling ב-SQLAlchemy
- Pagination על כל ה-queries
- Optimized queries עם relationships

## 🤝 תרומה

נשמח לקבל תרומות! אנא:

1. Fork הפרויקט
2. צור branch חדש (`git checkout -b feature/amazing-feature`)
3. Commit השינויים (`git commit -m 'Add amazing feature'`)
4. Push ל-branch (`git push origin feature/amazing-feature`)
5. פתח Pull Request

## 📄 רישיון

MIT License - ראה קובץ LICENSE לפרטים נוספים.

## 📞 יצירת קשר

לשאלות ותמיכה: support@repair-shop.com

---

**בהצלחה! 🚀**
