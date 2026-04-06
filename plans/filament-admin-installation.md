# Filament Admin Panel Installation Plan

## Overview
Install Filament v3 admin panel at `/admin` route to manage Users, Products, Categories, Orders, Cart, Wallet, and Account settings for a digital topups system.

## System Architecture

```mermaid
erDiagram
    USERS ||--o{ ORDERS : places
    USERS ||--o{ CART : has
    USERS ||--|| WALLET : owns
    USERS ||--o{ WALLET_TRANSACTIONS : has
    CATEGORIES ||--o{ PRODUCTS : contains
    PRODUCTS ||--o{ CART_ITEMS : in
    PRODUCTS ||--o{ ORDER_ITEMS : ordered
    ORDERS ||--o{ ORDER_ITEMS : contains
    WALLET ||--o{ WALLET_TRANSACTIONS : has
```

## Database Schema

### 1. Users Table (Additions)
Add columns to existing users table:
- `is_admin` (boolean) - Admin access control
- `theme` (string) - User theme preference (light/dark)
- `language` (string) - User language preference
- `notification_preferences` (json) - Notification settings

### 2. Categories Table
```php
Schema::create('categories', function (Blueprint $table) {
    $table->id();
    $table->string('name');
    $table->string('slug')->unique();
    $table->text('description')->nullable();
    $table->boolean('active')->default(true);
    $table->timestamps();
});
```

### 3. Products Table
```php
Schema::create('products', function (Blueprint $table) {
    $table->id();
    $table->foreignId('category_id')->constrained()->onDelete('cascade');
    $table->string('name');
    $table->decimal('price', 10, 2);
    $table->text('description')->nullable();
    $table->string('image')->nullable();
    $table->integer('stock')->default(0);
    $table->boolean('active')->default(true);
    $table->timestamps();
});
```

### 4. Orders Table
```php
Schema::create('orders', function (Blueprint $table) {
    $table->id();
    $table->foreignId('user_id')->constrained()->onDelete('cascade');
    $table->enum('status', ['pending', 'processing', 'completed', 'cancelled', 'refunded'])->default('pending');
    $table->decimal('total', 10, 2);
    $table->timestamps();
});
```

### 5. Order Items (Pivot) Table
```php
Schema::create('order_items', function (Blueprint $table) {
    $table->id();
    $table->foreignId('order_id')->constrained()->onDelete('cascade');
    $table->foreignId('product_id')->constrained()->onDelete('cascade');
    $table->integer('quantity');
    $table->decimal('price', 10, 2); // Price at time of order
    $table->decimal('subtotal', 10, 2);
    $table->timestamps();
});
```

### 6. Cart Table
```php
Schema::create('cart', function (Blueprint $table) {
    $table->id();
    $table->foreignId('user_id')->constrained()->onDelete('cascade');
    $table->foreignId('product_id')->constrained()->onDelete('cascade');
    $table->integer('quantity')->default(1);
    $table->timestamps();
});
```

### 7. Wallet Table
```php
Schema::create('wallets', function (Blueprint $table) {
    $table->id();
    $table->foreignId('user_id')->constrained()->onDelete('cascade');
    $table->decimal('balance', 10, 2)->default(0);
    $table->timestamps();
});
```

### 8. Wallet Transactions Table
```php
Schema::create('wallet_transactions', function (Blueprint $table) {
    $table->id();
    $table->foreignId('wallet_id')->constrained()->onDelete('cascade');
    $table->enum('type', ['credit', 'debit']);
    $table->decimal('amount', 10, 2);
    $table->string('description')->nullable();
    $table->decimal('balance_after', 10, 2);
    $table->timestamps();
});
```

## Model Relationships

### User Model
```php
// Relationships
public function orders() { return $this->hasMany(Order::class); }
public function cart() { return $this->hasMany(Cart::class); }
public function wallet() { return $this->hasOne(Wallet::class); }
public function isAdmin() { return $this->is_admin === true; }
```

### Product Model
```php
// Relationships
public function category() { return $this->belongsTo(Category::class); }
public function cartItems() { return $this->hasMany(Cart::class); }
public function orderItems() { return $this->hasMany(OrderItem::class); }
```

### Category Model
```php
// Relationships
public function products() { return $this->hasMany(Product::class); }
```

### Order Model
```php
// Relationships
public function user() { return $this->belongsTo(User::class); }
public function items() { return $this->hasMany(OrderItem::class); }
```

### OrderItem Model
```php
// Relationships
public function order() { return $this->belongsTo(Order::class); }
public function product() { return $this->belongsTo(Product::class); }
```

### Cart Model
```php
// Relationships
public function user() { return $this->belongsTo(User::class); }
public function product() { return $this->belongsTo(Product::class); }
```

### Wallet Model
```php
// Relationships
public function user() { return $this->belongsTo(User::class); }
public function transactions() { return $this->hasMany(WalletTransaction::class); }
```

### WalletTransaction Model
```php
// Relationships
public function wallet() { return $this->belongsTo(Wallet::class); }
```

## Implementation Steps

### Phase 1: Database Setup
1. Create migration for adding admin/settings columns to users table
2. Create migration for categories table
3. Create migration for products table
4. Create migration for orders table
5. Create migration for order_items table
6. Create migration for cart table
7. Create migration for wallets table
8. Create migration for wallet_transactions table
9. Run all migrations

### Phase 2: Model Creation
1. Create Category model with relationships
2. Create Product model with relationships
3. Create Order model with relationships
4. Create OrderItem model with relationships
5. Create Cart model with relationships
6. Create Wallet model with relationships
7. Create WalletTransaction model with relationships
8. Update User model with new relationships and isAdmin() method

### Phase 3: Filament Installation
1. Install Filament v3 via Composer
2. Publish Filament configuration
3. Create AdminPanelProvider
4. Configure panel to use /admin route
5. Configure panel authentication (is_admin check)
6. Install Filament assets

### Phase 4: Filament Resources Creation
1. Create UserResource with:
   - List view (name, email, is_admin, theme, language, created_at)
   - Create/Edit form (all fields)
   - Filter by admin status
   - Actions: toggle admin status

2. Create CategoryResource with:
   - List view (name, slug, active, products_count)
   - Create/Edit form (name, slug, description, active)
   - Filter by active status
   - Actions: toggle active status

3. Create ProductResource with:
   - List view (name, category, price, stock, active)
   - Create/Edit form (name, category, price, description, image, stock, active)
   - Filter by category and active status
   - Actions: toggle active status

4. Create OrderResource with:
   - List view (id, user, status, total, created_at)
   - Create/Edit form (user, status, total)
   - Filter by status and user
   - Actions: change status, view items
   - Relation manager for order items

5. Create CartResource with:
   - List view (user, product, quantity, created_at)
   - Create/Edit form (user, product, quantity)
   - Filter by user
   - Actions: clear cart

6. Create WalletResource with:
   - List view (user, balance, created_at)
   - Create/Edit form (user, balance)
   - Filter by user
   - Relation manager for transactions

7. Create WalletTransactionResource with:
   - List view (wallet, type, amount, description, balance_after, created_at)
   - Create/Edit form (wallet, type, amount, description)
   - Filter by type and wallet

### Phase 5: Admin Panel Configuration
1. Configure AdminPanelProvider:
   - Set panel path to 'admin'
   - Set middleware to check is_admin
   - Configure theme (dark/light mode)
   - Configure branding (logo, colors)
   - Configure user menu

2. Create custom middleware for admin access:
   - Check if authenticated user has is_admin = true
   - Redirect non-admins to appropriate page

3. Configure Filament navigation:
   - Group related resources
   - Set custom icons for resources
   - Set resource labels

### Phase 6: Testing & Verification
1. Test admin panel access at /admin
2. Test admin authentication (only is_admin users can access)
3. Test CRUD operations for all resources
4. Test relationships and relation managers
5. Test filters and actions
6. Test image upload for products
7. Test order status changes
8. Test wallet transaction creation

## File Structure

```
app/
├── Models/
│   ├── User.php (updated)
│   ├── Category.php
│   ├── Product.php
│   ├── Order.php
│   ├── OrderItem.php
│   ├── Cart.php
│   ├── Wallet.php
│   └── WalletTransaction.php
├── Filament/
│   ├── Resources/
│   │   ├── UserResource.php
│   │   ├── CategoryResource.php
│   │   ├── ProductResource.php
│   │   ├── OrderResource.php
│   │   ├── CartResource.php
│   │   ├── WalletResource.php
│   │   └── WalletTransactionResource.php
│   └── AdminPanelProvider.php
└── Http/
    └── Middleware/
        └── IsAdmin.php

database/
└── migrations/
    ├── xxxx_xx_xx_add_admin_fields_to_users_table.php
    ├── xxxx_xx_xx_create_categories_table.php
    ├── xxxx_xx_xx_create_products_table.php
    ├── xxxx_xx_xx_create_orders_table.php
    ├── xxxx_xx_xx_create_order_items_table.php
    ├── xxxx_xx_xx_create_cart_table.php
    ├── xxxx_xx_xx_create_wallets_table.php
    └── xxxx_xx_xx_create_wallet_transactions_table.php
```

## Dependencies
- PHP ^8.1
- Laravel ^10.10
- Filament v3 (filament/filament)
- Database (MySQL/PostgreSQL/SQLite)

## Notes
- Use pnpm for any frontend package management (per project rules)
- All admin access restricted to users with is_admin = true
- Cart is persistent and kept indefinitely until cleared or order completed
- Order items store price at time of order to handle price changes
- Wallet transactions track balance_after for audit trail
- Products can be deactivated without deleting (soft delete via active flag)
- Categories can be deactivated without deleting (soft delete via active flag)
