from datetime import datetime
from sqlalchemy import Column, Integer, String, Text, Numeric, DateTime
from sqlalchemy.orm import relationship
from ..database import Base


class Customer(Base):
    __tablename__ = 'customers'

    id = Column(Integer, primary_key=True)
    full_name = Column(String(100), nullable=False)
    phone = Column(String(20), nullable=False)
    email = Column(String(100))
    device_type = Column(String(50), nullable=False)  # טלפון / מחשב
    model = Column(String(50))
    problem_description = Column(Text, nullable=False)
    status = Column(String(30), default='ממתין')  # ממתין, בטיפול, הסתיים, בוטל
    price_estimate = Column(Numeric(10, 2))
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationship
    repair_orders = relationship('RepairOrder', back_populates='customer', cascade='all, delete-orphan')

    def to_dict(self):
        return {
            'id': self.id,
            'full_name': self.full_name,
            'phone': self.phone,
            'email': self.email,
            'device_type': self.device_type,
            'model': self.model,
            'problem_description': self.problem_description,
            'status': self.status,
            'price_estimate': float(self.price_estimate) if self.price_estimate else None,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }
