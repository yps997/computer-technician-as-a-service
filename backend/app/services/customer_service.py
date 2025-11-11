from typing import List, Optional, Dict
from ..repositories.customer_repository import CustomerRepository


class CustomerService:
    def __init__(self, repository: CustomerRepository):
        self.repository = repository

    def create_customer(self, customer_data: dict) -> dict:
        """Create a new customer with validation"""
        # Validate required fields
        required_fields = ['full_name', 'phone', 'device_type', 'problem_description']
        for field in required_fields:
            if field not in customer_data or not customer_data[field]:
                raise ValueError(f"שדה חובה חסר: {field}")

        # Create customer
        customer = self.repository.create(customer_data)
        return customer.to_dict()

    def get_customer(self, customer_id: int) -> Optional[dict]:
        """Get customer by ID"""
        customer = self.repository.get_by_id(customer_id)
        return customer.to_dict() if customer else None

    def get_all_customers(self, skip: int = 0, limit: int = 100) -> List[dict]:
        """Get all customers"""
        customers = self.repository.get_all(skip, limit)
        return [customer.to_dict() for customer in customers]

    def search_customers(self, query: str) -> List[dict]:
        """Search customers"""
        customers = self.repository.search(query)
        return [customer.to_dict() for customer in customers]

    def update_customer(self, customer_id: int, customer_data: dict) -> Optional[dict]:
        """Update customer"""
        customer = self.repository.update(customer_id, customer_data)
        return customer.to_dict() if customer else None

    def delete_customer(self, customer_id: int) -> bool:
        """Delete customer"""
        return self.repository.delete(customer_id)

    def track_by_phone(self, phone: str) -> Optional[dict]:
        """Track repair status by phone number"""
        customer = self.repository.get_by_phone(phone)
        return customer.to_dict() if customer else None

    def get_dashboard_stats(self) -> dict:
        """Get dashboard statistics"""
        status_counts = self.repository.count_by_status()
        return {
            'status_counts': status_counts,
            'total_customers': sum(status_counts.values())
        }
