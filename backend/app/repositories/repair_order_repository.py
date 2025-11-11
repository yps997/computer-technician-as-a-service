from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import datetime, timedelta
from ..models.repair_order import RepairOrder


class RepairOrderRepository:
    def __init__(self, db: Session):
        self.db = db

    def create(self, order_data: dict) -> RepairOrder:
        """Create a new repair order"""
        order = RepairOrder(**order_data)
        self.db.add(order)
        self.db.commit()
        self.db.refresh(order)
        return order

    def get_by_id(self, order_id: int) -> Optional[RepairOrder]:
        """Get repair order by ID"""
        return self.db.query(RepairOrder).filter(RepairOrder.id == order_id).first()

    def get_all(self, skip: int = 0, limit: int = 100) -> List[RepairOrder]:
        """Get all repair orders with pagination"""
        return self.db.query(RepairOrder).offset(skip).limit(limit).all()

    def get_by_customer_id(self, customer_id: int) -> List[RepairOrder]:
        """Get all repair orders for a customer"""
        return self.db.query(RepairOrder).filter(
            RepairOrder.customer_id == customer_id
        ).all()

    def update(self, order_id: int, order_data: dict) -> Optional[RepairOrder]:
        """Update repair order"""
        order = self.get_by_id(order_id)
        if order:
            for key, value in order_data.items():
                setattr(order, key, value)
            order.updated_at = datetime.utcnow()
            self.db.commit()
            self.db.refresh(order)
        return order

    def delete(self, order_id: int) -> bool:
        """Delete repair order"""
        order = self.get_by_id(order_id)
        if order:
            self.db.delete(order)
            self.db.commit()
            return True
        return False

    def get_by_payment_status(self, status: str) -> List[RepairOrder]:
        """Get orders by payment status"""
        return self.db.query(RepairOrder).filter(
            RepairOrder.payment_status == status
        ).all()

    def get_daily_stats(self, date: datetime = None) -> dict:
        """Get daily statistics"""
        from sqlalchemy import func

        if date is None:
            date = datetime.utcnow()

        start_of_day = date.replace(hour=0, minute=0, second=0, microsecond=0)
        end_of_day = start_of_day + timedelta(days=1)

        orders = self.db.query(RepairOrder).filter(
            RepairOrder.created_at >= start_of_day,
            RepairOrder.created_at < end_of_day
        ).all()

        total_orders = len(orders)
        paid_orders = [o for o in orders if o.payment_status == 'שולם']
        total_income = sum(float(o.final_price) for o in paid_orders if o.final_price)

        return {
            'total_orders': total_orders,
            'paid_orders': len(paid_orders),
            'total_income': total_income,
            'date': date.date().isoformat()
        }

    def get_recent_orders(self, limit: int = 10) -> List[RepairOrder]:
        """Get most recent repair orders"""
        return self.db.query(RepairOrder).order_by(
            RepairOrder.created_at.desc()
        ).limit(limit).all()
