from datetime import datetime
from sqlalchemy import Column, Integer, String, Text, Numeric, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from ..database import Base


class RepairOrder(Base):
    __tablename__ = 'repair_orders'

    id = Column(Integer, primary_key=True)
    customer_id = Column(Integer, ForeignKey('customers.id'), nullable=False)
    technician_name = Column(String(50))
    parts_used = Column(Text)
    work_description = Column(Text)
    final_price = Column(Numeric(10, 2))
    payment_status = Column(String(30), default='לא שולם')  # שולם / לא שולם
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationship
    customer = relationship('Customer', back_populates='repair_orders')

    def to_dict(self):
        return {
            'id': self.id,
            'customer_id': self.customer_id,
            'technician_name': self.technician_name,
            'parts_used': self.parts_used,
            'work_description': self.work_description,
            'final_price': float(self.final_price) if self.final_price else None,
            'payment_status': self.payment_status,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None,
            'customer': self.customer.to_dict() if self.customer else None
        }
