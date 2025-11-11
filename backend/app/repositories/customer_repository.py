from sqlalchemy.orm import Session
from typing import List, Optional
from ..models.customer import Customer


class CustomerRepository:
    def __init__(self, db: Session):
        self.db = db

    def create(self, customer_data: dict) -> Customer:
        """Create a new customer"""
        customer = Customer(**customer_data)
        self.db.add(customer)
        self.db.commit()
        self.db.refresh(customer)
        return customer

    def get_by_id(self, customer_id: int) -> Optional[Customer]:
        """Get customer by ID"""
        return self.db.query(Customer).filter(Customer.id == customer_id).first()

    def get_by_phone(self, phone: str) -> Optional[Customer]:
        """Get customer by phone number"""
        return self.db.query(Customer).filter(Customer.phone == phone).first()

    def get_all(self, skip: int = 0, limit: int = 100) -> List[Customer]:
        """Get all customers with pagination"""
        return self.db.query(Customer).offset(skip).limit(limit).all()

    def search(self, query: str) -> List[Customer]:
        """Search customers by name, phone, or order ID"""
        search_pattern = f"%{query}%"
        return self.db.query(Customer).filter(
            (Customer.full_name.ilike(search_pattern)) |
            (Customer.phone.ilike(search_pattern)) |
            (Customer.email.ilike(search_pattern))
        ).all()

    def update(self, customer_id: int, customer_data: dict) -> Optional[Customer]:
        """Update customer"""
        customer = self.get_by_id(customer_id)
        if customer:
            for key, value in customer_data.items():
                setattr(customer, key, value)
            self.db.commit()
            self.db.refresh(customer)
        return customer

    def delete(self, customer_id: int) -> bool:
        """Delete customer"""
        customer = self.get_by_id(customer_id)
        if customer:
            self.db.delete(customer)
            self.db.commit()
            return True
        return False

    def get_by_status(self, status: str) -> List[Customer]:
        """Get customers by status"""
        return self.db.query(Customer).filter(Customer.status == status).all()

    def count_by_status(self) -> dict:
        """Count customers by status"""
        from sqlalchemy import func
        results = self.db.query(
            Customer.status,
            func.count(Customer.id).label('count')
        ).group_by(Customer.status).all()

        return {status: count for status, count in results}
