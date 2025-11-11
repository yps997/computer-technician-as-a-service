from typing import List, Optional, Dict
from datetime import datetime
from ..repositories.repair_order_repository import RepairOrderRepository
from ..repositories.customer_repository import CustomerRepository


class RepairOrderService:
    def __init__(self, repository: RepairOrderRepository, customer_repository: CustomerRepository):
        self.repository = repository
        self.customer_repository = customer_repository

    def create_order(self, order_data: dict) -> dict:
        """Create a new repair order"""
        # Validate customer exists
        customer = self.customer_repository.get_by_id(order_data.get('customer_id'))
        if not customer:
            raise ValueError("לקוח לא נמצא")

        # Create order
        order = self.repository.create(order_data)
        return order.to_dict()

    def get_order(self, order_id: int) -> Optional[dict]:
        """Get order by ID"""
        order = self.repository.get_by_id(order_id)
        return order.to_dict() if order else None

    def get_all_orders(self, skip: int = 0, limit: int = 100) -> List[dict]:
        """Get all orders"""
        orders = self.repository.get_all(skip, limit)
        return [order.to_dict() for order in orders]

    def get_customer_orders(self, customer_id: int) -> List[dict]:
        """Get all orders for a customer"""
        orders = self.repository.get_by_customer_id(customer_id)
        return [order.to_dict() for order in orders]

    def update_order(self, order_id: int, order_data: dict) -> Optional[dict]:
        """Update repair order"""
        order = self.repository.update(order_id, order_data)

        # If order status or payment changed, update customer status
        if order and 'payment_status' in order_data:
            if order_data['payment_status'] == 'שולם':
                self.customer_repository.update(
                    order.customer_id,
                    {'status': 'הסתיים'}
                )

        return order.to_dict() if order else None

    def delete_order(self, order_id: int) -> bool:
        """Delete order"""
        return self.repository.delete(order_id)

    def get_unpaid_orders(self) -> List[dict]:
        """Get all unpaid orders"""
        orders = self.repository.get_by_payment_status('לא שולם')
        return [order.to_dict() for order in orders]

    def get_daily_report(self, date: datetime = None) -> dict:
        """Get daily statistics report"""
        return self.repository.get_daily_stats(date)

    def get_recent_orders(self, limit: int = 10) -> List[dict]:
        """Get recent orders"""
        orders = self.repository.get_recent_orders(limit)
        return [order.to_dict() for order in orders]
