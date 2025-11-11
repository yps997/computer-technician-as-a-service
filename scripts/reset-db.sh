#!/bin/bash

# Reset database script
# Usage: ./scripts/reset-db.sh

set -e

echo "⚠️  This will delete all data in the database!"
read -p "Are you sure? (yes/no): " -r
echo

if [[ ! $REPLY =~ ^[Yy]es$ ]]; then
    echo "Cancelled."
    exit 1
fi

echo "🗑️  Resetting database..."

cd backend
source venv/bin/activate

python << EOF
from app import create_app
from app.database import Base, engine

app = create_app()
with app.app_context():
    print("Dropping all tables...")
    Base.metadata.drop_all(engine)
    print("Creating all tables...")
    Base.metadata.create_all(engine)
    print("✅ Database reset complete!")
EOF

cd ..

echo ""
echo "Database has been reset successfully!"
echo "Default admin user:"
echo "Username: admin"
echo "Password: admin123"
