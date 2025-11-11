from typing import List, Optional
from ..repositories.admin_repository import AdminRepository
import jwt
from datetime import datetime, timedelta
import os


class AdminService:
    def __init__(self, repository: AdminRepository):
        self.repository = repository
        self.secret_key = os.getenv('JWT_SECRET_KEY', 'your-secret-key-change-in-production')

    def create_admin(self, admin_data: dict) -> dict:
        """Create a new admin"""
        # Check if username already exists
        existing = self.repository.get_by_username(admin_data['username'])
        if existing:
            raise ValueError("שם משתמש כבר קיים")

        admin = self.repository.create(admin_data)
        return admin.to_dict()

    def get_admin(self, admin_id: int) -> Optional[dict]:
        """Get admin by ID"""
        admin = self.repository.get_by_id(admin_id)
        return admin.to_dict() if admin else None

    def get_all_admins(self) -> List[dict]:
        """Get all admins"""
        admins = self.repository.get_all()
        return [admin.to_dict() for admin in admins]

    def update_admin(self, admin_id: int, admin_data: dict) -> Optional[dict]:
        """Update admin"""
        admin = self.repository.update(admin_id, admin_data)
        return admin.to_dict() if admin else None

    def delete_admin(self, admin_id: int) -> bool:
        """Delete admin"""
        return self.repository.delete(admin_id)

    def login(self, username: str, password: str) -> Optional[dict]:
        """Authenticate admin and return token"""
        admin = self.repository.authenticate(username, password)
        if not admin:
            return None

        # Generate JWT token
        token = self.generate_token(admin.id, admin.role)

        return {
            'admin': admin.to_dict(),
            'token': token
        }

    def generate_token(self, admin_id: int, role: str) -> str:
        """Generate JWT token"""
        payload = {
            'admin_id': admin_id,
            'role': role,
            'exp': datetime.utcnow() + timedelta(days=1)
        }
        return jwt.encode(payload, self.secret_key, algorithm='HS256')

    def verify_token(self, token: str) -> Optional[dict]:
        """Verify JWT token"""
        try:
            payload = jwt.decode(token, self.secret_key, algorithms=['HS256'])
            return payload
        except jwt.ExpiredSignatureError:
            return None
        except jwt.InvalidTokenError:
            return None
