from flask import Flask
from flask_cors import CORS
from .database import init_db
from .routes import register_blueprints


def create_app():
    """Create and configure the Flask application"""
    app = Flask(__name__)

    # Load configuration
    app.config.from_object('config.Config')

    # Enable CORS
    CORS(app, resources={
        r"/api/*": {
            "origins": "*",
            "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
            "allow_headers": ["Content-Type", "Authorization"]
        }
    })

    # Initialize database
    with app.app_context():
        init_db()

    # Register blueprints
    register_blueprints(app)

    # Health check endpoint
    @app.route('/health')
    def health_check():
        return {'status': 'healthy', 'message': 'Repair Shop API is running'}, 200

    # Root endpoint
    @app.route('/')
    def index():
        return {
            'message': 'ברוך הבא למערכת ניהול מעבדת תיקונים',
            'version': '1.0.0',
            'endpoints': {
                'customers': '/api/customers',
                'orders': '/api/orders',
                'admin': '/api/admin'
            }
        }, 200

    return app
