from flask import Blueprint, request, jsonify
from functools import wraps
from ..database import SessionLocal
from ..repositories.admin_repository import AdminRepository
from ..services.admin_service import AdminService

admin_bp = Blueprint('admin', __name__)


def token_required(f):
    """Decorator to protect routes with JWT authentication"""
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get('Authorization')

        if not token:
            return jsonify({'success': False, 'error': 'חסר טוקן אימות'}), 401

        # Remove 'Bearer ' prefix if present
        if token.startswith('Bearer '):
            token = token[7:]

        db = SessionLocal()
        try:
            repo = AdminRepository(db)
            service = AdminService(repo)
            payload = service.verify_token(token)

            if not payload:
                return jsonify({'success': False, 'error': 'טוקן לא תקין'}), 401

            request.admin_id = payload['admin_id']
            request.admin_role = payload['role']
        finally:
            db.close()

        return f(*args, **kwargs)

    return decorated


@admin_bp.route('/login', methods=['POST'])
def login():
    """Admin login"""
    try:
        data = request.get_json()
        username = data.get('username')
        password = data.get('password')

        if not username or not password:
            return jsonify({'success': False, 'error': 'נדרש שם משתמש וסיסמה'}), 400

        db = SessionLocal()
        try:
            repo = AdminRepository(db)
            service = AdminService(repo)
            result = service.login(username, password)

            if not result:
                return jsonify({'success': False, 'error': 'שם משתמש או סיסמה שגויים'}), 401

            return jsonify({
                'success': True,
                'data': result,
                'message': 'התחברת בהצלחה'
            }), 200
        finally:
            db.close()

    except Exception as e:
        return jsonify({'success': False, 'error': 'שגיאה בהתחברות'}), 500


@admin_bp.route('/register', methods=['POST'])
@token_required
def register_admin():
    """Register a new admin (requires manager role)"""
    try:
        # Check if requester is a manager
        if request.admin_role != 'manager':
            return jsonify({'success': False, 'error': 'אין הרשאה'}), 403

        data = request.get_json()
        db = SessionLocal()

        try:
            repo = AdminRepository(db)
            service = AdminService(repo)
            admin = service.create_admin(data)
            return jsonify({
                'success': True,
                'data': admin,
                'message': 'מנהל נוצר בהצלחה'
            }), 201
        finally:
            db.close()

    except ValueError as e:
        return jsonify({'success': False, 'error': str(e)}), 400
    except Exception as e:
        return jsonify({'success': False, 'error': 'שגיאה ביצירת מנהל'}), 500


@admin_bp.route('/', methods=['GET'])
@token_required
def get_all_admins():
    """Get all admins (requires manager role)"""
    try:
        # Check if requester is a manager
        if request.admin_role != 'manager':
            return jsonify({'success': False, 'error': 'אין הרשאה'}), 403

        db = SessionLocal()
        try:
            repo = AdminRepository(db)
            service = AdminService(repo)
            admins = service.get_all_admins()
            return jsonify({'success': True, 'data': admins}), 200
        finally:
            db.close()

    except Exception as e:
        return jsonify({'success': False, 'error': 'שגיאה בקבלת נתונים'}), 500


@admin_bp.route('/<int:admin_id>', methods=['GET'])
@token_required
def get_admin(admin_id):
    """Get admin by ID"""
    try:
        # Allow users to get their own info, or managers to get any
        if request.admin_id != admin_id and request.admin_role != 'manager':
            return jsonify({'success': False, 'error': 'אין הרשאה'}), 403

        db = SessionLocal()
        try:
            repo = AdminRepository(db)
            service = AdminService(repo)
            admin = service.get_admin(admin_id)

            if not admin:
                return jsonify({'success': False, 'error': 'מנהל לא נמצא'}), 404

            return jsonify({'success': True, 'data': admin}), 200
        finally:
            db.close()

    except Exception as e:
        return jsonify({'success': False, 'error': 'שגיאה בקבלת נתונים'}), 500


@admin_bp.route('/<int:admin_id>', methods=['PUT'])
@token_required
def update_admin(admin_id):
    """Update admin"""
    try:
        # Allow users to update their own info, or managers to update any
        if request.admin_id != admin_id and request.admin_role != 'manager':
            return jsonify({'success': False, 'error': 'אין הרשאה'}), 403

        data = request.get_json()
        db = SessionLocal()

        try:
            repo = AdminRepository(db)
            service = AdminService(repo)
            admin = service.update_admin(admin_id, data)

            if not admin:
                return jsonify({'success': False, 'error': 'מנהל לא נמצא'}), 404

            return jsonify({
                'success': True,
                'data': admin,
                'message': 'נתונים עודכנו בהצלחה'
            }), 200
        finally:
            db.close()

    except Exception as e:
        return jsonify({'success': False, 'error': 'שגיאה בעדכון נתונים'}), 500


@admin_bp.route('/<int:admin_id>', methods=['DELETE'])
@token_required
def delete_admin(admin_id):
    """Delete admin (requires manager role)"""
    try:
        # Only managers can delete
        if request.admin_role != 'manager':
            return jsonify({'success': False, 'error': 'אין הרשאה'}), 403

        db = SessionLocal()
        try:
            repo = AdminRepository(db)
            service = AdminService(repo)
            success = service.delete_admin(admin_id)

            if not success:
                return jsonify({'success': False, 'error': 'מנהל לא נמצא'}), 404

            return jsonify({
                'success': True,
                'message': 'מנהל נמחק בהצלחה'
            }), 200
        finally:
            db.close()

    except Exception as e:
        return jsonify({'success': False, 'error': 'שגיאה במחיקת מנהל'}), 500


@admin_bp.route('/verify', methods=['GET'])
@token_required
def verify():
    """Verify token and get current admin info"""
    try:
        db = SessionLocal()
        try:
            repo = AdminRepository(db)
            service = AdminService(repo)
            admin = service.get_admin(request.admin_id)

            if not admin:
                return jsonify({'success': False, 'error': 'מנהל לא נמצא'}), 404

            return jsonify({'success': True, 'data': admin}), 200
        finally:
            db.close()

    except Exception as e:
        return jsonify({'success': False, 'error': 'שגיאה באימות'}), 500
