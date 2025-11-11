from flask import Blueprint
from .customer_routes import customer_bp
from .repair_order_routes import repair_order_bp
from .admin_routes import admin_bp

__all__ = ['customer_bp', 'repair_order_bp', 'admin_bp']


def register_blueprints(app):
    """Register all blueprints with the app"""
    app.register_blueprint(customer_bp, url_prefix='/api/customers')
    app.register_blueprint(repair_order_bp, url_prefix='/api/orders')
    app.register_blueprint(admin_bp, url_prefix='/api/admin')
