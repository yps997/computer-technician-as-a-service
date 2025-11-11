#!/usr/bin/env python3
"""
Repair Shop Management System - Backend Server
Entry point for running the Flask application
"""

import os
from app import create_app

# Create the Flask application
app = create_app()

if __name__ == '__main__':
    # Get configuration from environment
    host = os.getenv('FLASK_HOST', '0.0.0.0')
    port = int(os.getenv('FLASK_PORT', '5000'))
    debug = os.getenv('DEBUG', 'False').lower() == 'true'

    print(f"""
    ═══════════════════════════════════════════════════════════
    🔧 מערכת ניהול מעבדת תיקונים
    ═══════════════════════════════════════════════════════════

    Server running on: http://{host}:{port}
    Debug mode: {debug}

    API Endpoints:
    - Customers:      http://{host}:{port}/api/customers
    - Repair Orders:  http://{host}:{port}/api/orders
    - Admin:          http://{host}:{port}/api/admin

    Health Check:     http://{host}:{port}/health
    ═══════════════════════════════════════════════════════════
    """)

    # Run the application
    app.run(host=host, port=port, debug=debug)
