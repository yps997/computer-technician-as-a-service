from flask import Blueprint, request, jsonify
from ..database import SessionLocal
from ..repositories.customer_repository import CustomerRepository
from ..services.customer_service import CustomerService

customer_bp = Blueprint('customers', __name__)


@customer_bp.route('/', methods=['POST'])
def create_customer():
    """Create a new customer/repair request"""
    try:
        data = request.get_json()
        db = SessionLocal()

        try:
            repo = CustomerRepository(db)
            service = CustomerService(repo)
            customer = service.create_customer(data)
            return jsonify({
                'success': True,
                'data': customer,
                'message': 'הבקשה נוצרה בהצלחה'
            }), 201
        finally:
            db.close()

    except ValueError as e:
        return jsonify({'success': False, 'error': str(e)}), 400
    except Exception as e:
        return jsonify({'success': False, 'error': 'שגיאה ביצירת הבקשה'}), 500


@customer_bp.route('/', methods=['GET'])
def get_all_customers():
    """Get all customers"""
    try:
        skip = request.args.get('skip', 0, type=int)
        limit = request.args.get('limit', 100, type=int)

        db = SessionLocal()
        try:
            repo = CustomerRepository(db)
            service = CustomerService(repo)
            customers = service.get_all_customers(skip, limit)
            return jsonify({'success': True, 'data': customers}), 200
        finally:
            db.close()

    except Exception as e:
        return jsonify({'success': False, 'error': 'שגיאה בקבלת הנתונים'}), 500


@customer_bp.route('/<int:customer_id>', methods=['GET'])
def get_customer(customer_id):
    """Get customer by ID"""
    try:
        db = SessionLocal()
        try:
            repo = CustomerRepository(db)
            service = CustomerService(repo)
            customer = service.get_customer(customer_id)

            if not customer:
                return jsonify({'success': False, 'error': 'לקוח לא נמצא'}), 404

            return jsonify({'success': True, 'data': customer}), 200
        finally:
            db.close()

    except Exception as e:
        return jsonify({'success': False, 'error': 'שגיאה בקבלת הנתונים'}), 500


@customer_bp.route('/<int:customer_id>', methods=['PUT'])
def update_customer(customer_id):
    """Update customer"""
    try:
        data = request.get_json()
        db = SessionLocal()

        try:
            repo = CustomerRepository(db)
            service = CustomerService(repo)
            customer = service.update_customer(customer_id, data)

            if not customer:
                return jsonify({'success': False, 'error': 'לקוח לא נמצא'}), 404

            return jsonify({
                'success': True,
                'data': customer,
                'message': 'הנתונים עודכנו בהצלחה'
            }), 200
        finally:
            db.close()

    except Exception as e:
        return jsonify({'success': False, 'error': 'שגיאה בעדכון הנתונים'}), 500


@customer_bp.route('/<int:customer_id>', methods=['DELETE'])
def delete_customer(customer_id):
    """Delete customer"""
    try:
        db = SessionLocal()
        try:
            repo = CustomerRepository(db)
            service = CustomerService(repo)
            success = service.delete_customer(customer_id)

            if not success:
                return jsonify({'success': False, 'error': 'לקוח לא נמצא'}), 404

            return jsonify({
                'success': True,
                'message': 'הלקוח נמחק בהצלחה'
            }), 200
        finally:
            db.close()

    except Exception as e:
        return jsonify({'success': False, 'error': 'שגיאה במחיקת הלקוח'}), 500


@customer_bp.route('/search', methods=['GET'])
def search_customers():
    """Search customers"""
    try:
        query = request.args.get('q', '')
        if not query:
            return jsonify({'success': False, 'error': 'נדרש פרמטר חיפוש'}), 400

        db = SessionLocal()
        try:
            repo = CustomerRepository(db)
            service = CustomerService(repo)
            customers = service.search_customers(query)
            return jsonify({'success': True, 'data': customers}), 200
        finally:
            db.close()

    except Exception as e:
        return jsonify({'success': False, 'error': 'שגיאה בחיפוש'}), 500


@customer_bp.route('/track', methods=['POST'])
def track_by_phone():
    """Track repair status by phone number"""
    try:
        data = request.get_json()
        phone = data.get('phone')

        if not phone:
            return jsonify({'success': False, 'error': 'נדרש מספר טלפון'}), 400

        db = SessionLocal()
        try:
            repo = CustomerRepository(db)
            service = CustomerService(repo)
            customer = service.track_by_phone(phone)

            if not customer:
                return jsonify({'success': False, 'error': 'לא נמצאה הזמנה'}), 404

            return jsonify({'success': True, 'data': customer}), 200
        finally:
            db.close()

    except Exception as e:
        return jsonify({'success': False, 'error': 'שגיאה בחיפוש'}), 500


@customer_bp.route('/stats', methods=['GET'])
def get_stats():
    """Get dashboard statistics"""
    try:
        db = SessionLocal()
        try:
            repo = CustomerRepository(db)
            service = CustomerService(repo)
            stats = service.get_dashboard_stats()
            return jsonify({'success': True, 'data': stats}), 200
        finally:
            db.close()

    except Exception as e:
        return jsonify({'success': False, 'error': 'שגיאה בקבלת נתונים'}), 500
