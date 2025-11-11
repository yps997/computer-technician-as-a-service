# Contributing to Repair Shop Management System

תודה על התעניינותך בתרומה לפרויקט! 🎉

## איך לתרום?

### 1. Fork הפרויקט

לחץ על כפתור "Fork" בראש העמוד ב-GitHub.

### 2. Clone הפרויקט שלך

```bash
git clone https://github.com/YOUR_USERNAME/repair-shop-management.git
cd repair-shop-management
```

### 3. צור Branch חדש

```bash
git checkout -b feature/amazing-feature
```

שם ה-branch צריך לתאר את התכונה שאתה מוסיף:
- `feature/` - תכונה חדשה
- `fix/` - תיקון באג
- `docs/` - שיפור תיעוד
- `refactor/` - שיפור קוד

### 4. בצע שינויים

- כתוב קוד נקי וקריא
- עקוב אחר סגנון הקוד הקיים
- הוסף הערות למקומות מורכבים
- בדוק שהקוד עובד

### 5. Commit השינויים

```bash
git add .
git commit -m "Add: תיאור התכונה החדשה"
```

פורמט הודעות commit:
- `Add:` - הוספת תכונה חדשה
- `Fix:` - תיקון באג
- `Update:` - עדכון קוד קיים
- `Refactor:` - שיפור מבנה קוד
- `Docs:` - עדכון תיעוד

### 6. Push ל-GitHub

```bash
git push origin feature/amazing-feature
```

### 7. צור Pull Request

1. עבור לעמוד הפרויקט שלך ב-GitHub
2. לחץ על "New Pull Request"
3. בחר את ה-branch שלך
4. כתוב תיאור מפורט של השינויים
5. שלח את ה-PR

## קוד איכותי

### Python (Backend)

- עקוב אחר PEP 8
- השתמש ב-type hints
- כתוב docstrings לפונקציות
- הוסף error handling

```python
def create_customer(customer_data: dict) -> dict:
    """
    Create a new customer.

    Args:
        customer_data: Dictionary with customer information

    Returns:
        Created customer as dictionary

    Raises:
        ValueError: If required fields are missing
    """
    # Your code here
```

### TypeScript (Frontend)

- השתמש ב-TypeScript, לא JavaScript
- הגדר types לכל משתנה
- השתמש ב-functional components
- הוסף prop types

```typescript
interface CustomerProps {
  customer: Customer;
  onUpdate: (id: number) => void;
}

export default function CustomerCard({ customer, onUpdate }: CustomerProps) {
  // Your code here
}
```

### CSS/Tailwind

- השתמש ב-Tailwind classes
- שמור על consistency
- ודא responsive design

## בדיקות

לפני שליחת PR, ודא ש:

- ✅ הקוד עובד ללא שגיאות
- ✅ Backend עובד ללא crashes
- ✅ Frontend נטען כראוי
- ✅ כל התכונות הקיימות עובדות
- ✅ אין console errors

## תיעוד

אם הוספת תכונה חדשה:

- עדכן את README.md
- הוסף דוגמאות שימוש
- עדכן API documentation
- הוסף screenshots אם רלוונטי

## Code Review

ה-PR שלך יעבור code review. אנא:

- היה סבלני
- קבל משוב בחיוב
- עדכן את הקוד לפי הערות
- שמור על דיון מכבד

## רעיונות לתכונות

מחפש מה לפתח? הנה כמה רעיונות:

### Backend
- [ ] Email notifications
- [ ] SMS integration
- [ ] Advanced search filters
- [ ] Export to PDF/Excel
- [ ] Backup system
- [ ] API rate limiting
- [ ] Webhook support

### Frontend
- [ ] Dark mode
- [ ] Multi-language support
- [ ] Advanced charts
- [ ] Print receipts
- [ ] Mobile app (React Native)
- [ ] PWA support
- [ ] Real-time notifications

### Database
- [ ] Database migrations
- [ ] Seed data
- [ ] Performance optimization
- [ ] Full-text search

### DevOps
- [ ] CI/CD pipeline
- [ ] Automated tests
- [ ] Docker improvements
- [ ] Kubernetes deployment
- [ ] Monitoring & logging

## שאלות?

אם יש לך שאלות, פתח issue או שלח אימייל ל-support@repair-shop.com

תודה על התרומה! 🙏
