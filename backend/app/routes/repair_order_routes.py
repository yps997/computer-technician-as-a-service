from flask import Blueprint, request, jsonify
from datetime import datetime
from ..database import SessionLocal
from ..repositories.repair_order_repository import RepairOrderRepository
from ..repositories.customer_repository import CustomerRepository
from ..services.repair_order_service import RepairOrderService

repair_order_bp = Blueprint('repair_orders', __name__)


@repair_order_bp.route('/', methods=['POST'])
def create_order():
    """Create a new repair order"""
    try:
        data = request.get_json()
        db = SessionLocal()

        try:
            order_repo = RepairOrderRepository(db)
            customer_repo = CustomerRepository(db)
            service = RepairOrderService(order_repo, customer_repo)
            order = service.create_order(data)
            return jsonify({
                'success': True,
                'data': order,
                'message': 'הזמנה נוצרה בהצלחה'
            }), 201
        finally:
            db.close()

    except ValueError as e:
        return jsonify({'success': False, 'error': str(e)}), 400
    except Exception as e:
        return jsonify({'success': False, 'error': 'שגיאה ביצירת הזמנה'}), 500


@repair_order_bp.route('/', methods=['GET'])
def get_all_orders():
    """Get all repair orders"""
    try:
        skip = request.args.get('skip', 0, type=int)
        limit = request.args.get('limit', 100, type=int)

        db = SessionLocal()
        try:
            order_repo = RepairOrderRepository(db)
            customer_repo = CustomerRepository(db)
            service = RepairOrderService(order_repo, customer_repo)
            orders = service.get_all_orders(skip, limit)
            return jsonify({'success': True, 'data': orders}), 200
        finally:
            db.close()

    except Exception as e:
        return jsonify({'success': False, 'error': 'שגיאה בקבלת הנתונים'}), 500


@repair_order_bp.route('/<int:order_id>', methods=['GET'])
def get_order(order_id):
    """Get repair order by ID"""
    try:
        db = SessionLocal()
        try:
            order_repo = RepairOrderRepository(db)
            customer_repo = CustomerRepository(db)
            service = RepairOrderService(order_repo, customer_repo)
            order = service.get_order(order_id)

            if not order:
                return jsonify({'success': False, 'error': 'הזמנה לא נמצאה'}), 404

            return jsonify({'success': True, 'data': order}), 200
        finally:
            db.close()

    except Exception as e:
        return jsonify({'success': False, 'error': 'שגיאה בקבלת הנתונים'}), 500


@repair_order_bp.route('/<int:order_id>', methods=['PUT'])
def update_order(order_id):
    """Update repair order"""
    try:
        data = request.get_json()
        db = SessionLocal()

        try:
            order_repo = RepairOrderRepository(db)
            customer_repo = CustomerRepository(db)
            service = RepairOrderService(order_repo, customer_repo)
            order = service.update_order(order_id, data)

            if not order:
                return jsonify({'success': False, 'error': 'הזמנה לא נמצאה'}), 404

            return jsonify({
                'success': True,
                'data': order,
                'message': 'הזמנה עודכנה בהצלחה'
            }), 200
        finally:
            db.close()

    except Exception as e:
        return jsonify({'success': False, 'error': 'שגיאה בעדכון הזמנה'}), 500


@repair_order_bp.route('/<int:order_id>', methods=['DELETE'])
def delete_order(order_id):
    """Delete repair order"""
    try:
        db = SessionLocal()
        try:
            order_repo = RepairOrderRepository(db)
            customer_repo = CustomerRepository(db)
            service = RepairOrderService(order_repo, customer_repo)
            success = service.delete_order(order_id)

            if not success:
                return jsonify({'success': False, 'error': 'הזמנה לא נמצאה'}), 404

            return jsonify({
                'success': True,
                'message': 'הזמנה נמחקה בהצלחה'
            }), 200
        finally:
            db.close()

    except Exception as e:
        return jsonify({'success': False, 'error': 'שגיאה במחיקת הזמנה'}), 500


@repair_order_bp.route('/customer/<int:customer_id>', methods=['GET'])
def get_customer_orders(customer_id):
    """Get all orders for a specific customer"""
    try:
        db = SessionLocal()
        try:
            order_repo = RepairOrderRepository(db)
            customer_repo = CustomerRepository(db)
            service = RepairOrderService(order_repo, customer_repo)
            orders = service.get_customer_orders(customer_id)
            return jsonify({'success': True, 'data': orders}), 200
        finally:
            db.close()

    except Exception as e:
        return jsonify({'success': False, 'error': 'שגיאה בקבלת הנתונים'}), 500


@repair_order_bp.route('/unpaid', methods=['GET'])
def get_unpaid_orders():
    """Get all unpaid orders"""
    try:
        db = SessionLocal()
        try:
            order_repo = RepairOrderRepository(db)
            customer_repo = CustomerRepository(db)
            service = RepairOrderService(order_repo, customer_repo)
            orders = service.get_unpaid_orders()
            return jsonify({'success': True, 'data': orders}), 200
        finally:
            db.close()

    except Exception as e:
        return jsonify({'success': False, 'error': 'שגיאה בקבלת הנתונים'}), 500


@repair_order_bp.route('/recent', methods=['GET'])
def get_recent_orders():
    """Get recent orders"""
    try:
        limit = request.args.get('limit', 10, type=int)
        db = SessionLocal()
        try:
            order_repo = RepairOrderRepository(db)
            customer_repo = CustomerRepository(db)
            service = RepairOrderService(order_repo, customer_repo)
            orders = service.get_recent_orders(limit)
            return jsonify({'success': True, 'data': orders}), 200
        finally:
            db.close()

    except Exception as e:
        return jsonify({'success': False, 'error': 'שגיאה בקבלת הנתונים'}), 500


@repair_order_bp.route('/daily-report', methods=['GET'])
def get_daily_report():
    """Get daily statistics report"""
    try:
        date_str = request.args.get('date')
        date = datetime.fromisoformat(date_str) if date_str else None

        db = SessionLocal()
        try:
            order_repo = RepairOrderRepository(db)
            customer_repo = CustomerRepository(db)
            service = RepairOrderService(order_repo, customer_repo)
            report = service.get_daily_report(date)
            return jsonify({'success': True, 'data': report}), 200
        finally:
            db.close()

    except Exception as e:
        return jsonify({'success': False, 'error': 'שגיאה בקבלת דוח'}), 500
