# Laravel + React TypeScript Project Setup

This README guides you through setting up and running the Laravel + React TypeScript application locally.

## Prerequisites

Ensure the following tools are installed on your system:
🔧 Tech Stack:

- PHP >= 8.2
- Laravel = 12
- Composer
- Node.js >= 24.x
- NPM >= 8.x
- MySQL (or any supported database)

## Installation & Setup

Follow the steps below to get started:

```bash
# Clone the repository
git clone https://github.com/shayanahmad1999/PoC-signature-canvas.git
cd PoC-signature-canvas

# Install PHP dependencies
composer install

# Initialize and install Node.js dependencies
npm install

# Build frontend assets
npm run build

# Copy and set up the environment configuration
cp .env.example .env

# Generate application key
php artisan key:generate

# Link the Storage
php artisan storage:link

# Update APP_URL in .env
APP_URL=http://127.0.0.1:8000

# Add database credentials in .env
DB_DATABASE=your_db_name
DB_USERNAME=your_db_user
DB_PASSWORD=your_db_password

# Run database migrations
php artisan migrate

# Run the development server again
php artisan serve
npm run dev

```

## 📷 App Preview

![Index Preview](public/README-Preview/preview-1.png)
![Create Preview](public/README-Preview/preview-2.png)
![Show Preview](public/README-Preview/preview-3.png)

> This image shows the signature canvas feature using Laravel + React TypeScript.
