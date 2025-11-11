export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">מעבדת תיקונים</h3>
            <p className="text-gray-300">
              מערכת ניהול מתקדמת למעבדת תיקוני טלפונים ומחשבים
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">קישורים מהירים</h3>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-gray-300 hover:text-white transition-colors">
                  דף הבית
                </a>
              </li>
              <li>
                <a href="/track" className="text-gray-300 hover:text-white transition-colors">
                  מעקב תיקון
                </a>
              </li>
              <li>
                <a href="/admin/login" className="text-gray-300 hover:text-white transition-colors">
                  כניסת מנהלים
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">יצירת קשר</h3>
            <ul className="space-y-2 text-gray-300">
              <li>טלפון: 03-1234567</li>
              <li>אימייל: info@repair-shop.com</li>
              <li>כתובת: רחוב דוגמה 123, תל אביב</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 מעבדת תיקונים. כל הזכויות שמורות.</p>
        </div>
      </div>
    </footer>
  );
}
