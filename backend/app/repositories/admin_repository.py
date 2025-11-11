from sqlalchemy.orm import Session
from typing import List, Optional
from ..models.admin import Admin


class AdminRepository:
    def __init__(self, db: Session):
        self.db = db

    def create(self, admin_data: dict) -> Admin:
        """Create a new admin"""
        admin = Admin(
            username=admin_data['username'],
            role=admin_data.get('role', 'technician')
        )
        admin.set_password(admin_data['password'])
        self.db.add(admin)
        self.db.commit()
        self.db.refresh(admin)
        return admin

    def get_by_id(self, admin_id: int) -> Optional[Admin]:
        """Get admin by ID"""
        return self.db.query(Admin).filter(Admin.id == admin_id).first()

    def get_by_username(self, username: str) -> Optional[Admin]:
        """Get admin by username"""
        return self.db.query(Admin).filter(Admin.username == username).first()

    def get_all(self) -> List[Admin]:
        """Get all admins"""
        return self.db.query(Admin).all()

    def update(self, admin_id: int, admin_data: dict) -> Optional[Admin]:
        """Update admin"""
        admin = self.get_by_id(admin_id)
        if admin:
            if 'password' in admin_data:
                admin.set_password(admin_data.pop('password'))
            for key, value in admin_data.items():
                setattr(admin, key, value)
            self.db.commit()
            self.db.refresh(admin)
        return admin

    def delete(self, admin_id: int) -> bool:
        """Delete admin"""
        admin = self.get_by_id(admin_id)
        if admin:
            self.db.delete(admin)
            self.db.commit()
            return True
        return False

    def authenticate(self, username: str, password: str) -> Optional[Admin]:
        """Authenticate admin"""
        admin = self.get_by_username(username)
        if admin and admin.check_password(password):
            return admin
        return None
