-- Amazon-like E-Commerce Seed Data
-- Run: psql -U postgres -d ecommerce_db -f server/db/seed.sql

-- Insert Categories
INSERT INTO categories (name, slug, image_url) VALUES
('Electronics', 'electronics', 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400'),
('Books', 'books', 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400'),
('Clothing', 'clothing', 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400'),
('Home & Kitchen', 'home-kitchen', 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400'),
('Sports & Outdoors', 'sports-outdoors', 'https://images.unsplash.com/photo-1461896836934-bd45ba8fcf9b?w=400'),
('Toys & Games', 'toys-games', 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400');

-- Insert Products - Electronics
INSERT INTO products (name, description, price, image_url, category_id, stock, rating, review_count, featured) VALUES
('Wireless Noise-Cancelling Headphones', 'Premium over-ear headphones with active noise cancellation, 30-hour battery life, and crystal-clear audio. Features Bluetooth 5.2 and multipoint connection.', 249.99, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500', 1, 150, 4.7, 2847, TRUE),
('Ultra-Slim 4K Monitor 27"', 'Stunning 27-inch 4K UHD display with HDR10 support, USB-C connectivity, and 99% sRGB color accuracy. Perfect for creative professionals.', 449.99, 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500', 1, 75, 4.5, 1523, TRUE),
('Mechanical Gaming Keyboard', 'RGB backlit mechanical keyboard with Cherry MX switches, programmable macros, and aircraft-grade aluminum frame. N-key rollover.', 129.99, 'https://images.unsplash.com/photo-1541140532154-b024d1b23bcc?w=500', 1, 200, 4.6, 3201, FALSE),
('Portable Bluetooth Speaker', 'Waterproof portable speaker with 360° sound, 20-hour battery life, and deep bass. IP67 rated for outdoor adventures.', 79.99, 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500', 1, 300, 4.4, 5672, TRUE);

-- Insert Products - Books
INSERT INTO products (name, description, price, image_url, category_id, stock, rating, review_count, featured) VALUES
('The Art of Programming', 'A comprehensive guide to modern software development practices, design patterns, and clean code principles. Essential reading for developers.', 39.99, 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500', 2, 500, 4.8, 1876, TRUE),
('Mindful Leadership', 'Discover the intersection of mindfulness and effective leadership. Learn practical techniques to lead with clarity and compassion.', 24.99, 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500', 2, 350, 4.3, 892, FALSE),
('The Science of Everything', 'An illustrated journey through the most fascinating scientific discoveries, from quantum mechanics to the cosmos. For curious minds.', 34.99, 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500', 2, 280, 4.6, 2341, FALSE),
('Creative Writing Mastery', 'From blank page to bestseller — a step-by-step guide covering narrative structure, character development, and finding your unique voice.', 19.99, 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=500', 2, 420, 4.2, 673, FALSE);

-- Insert Products - Clothing
INSERT INTO products (name, description, price, image_url, category_id, stock, rating, review_count, featured) VALUES
('Premium Cotton T-Shirt', 'Ultra-soft 100% organic cotton t-shirt with a modern fit. Pre-shrunk, double-stitched hem, and available in 12 colors.', 29.99, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500', 3, 1000, 4.5, 4521, FALSE),
('Classic Denim Jacket', 'Timeless denim jacket crafted from premium selvedge denim. Features copper rivets, adjustable waist tabs, and a comfortable relaxed fit.', 89.99, 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500', 3, 180, 4.7, 1834, TRUE),
('Running Sneakers Pro', 'Lightweight running shoes with responsive foam cushioning, breathable knit upper, and carbon fiber plate for maximum energy return.', 159.99, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', 3, 250, 4.6, 3456, TRUE),
('Wool Blend Overcoat', 'Elegant wool blend overcoat with satin lining. Features notch lapels, two-button closure, and deep pockets. Dry clean only.', 199.99, 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500', 3, 90, 4.4, 567, FALSE);

-- Insert Products - Home & Kitchen
INSERT INTO products (name, description, price, image_url, category_id, stock, rating, review_count, featured) VALUES
('Smart Coffee Maker', 'WiFi-enabled programmable coffee maker with built-in grinder, thermal carafe, and app control. Brews up to 12 cups of perfect coffee.', 179.99, 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500', 4, 120, 4.5, 2134, TRUE),
('Cast Iron Dutch Oven', 'Enameled cast iron Dutch oven with self-basting lid. Perfect for slow cooking, braising, and baking bread. Oven safe to 500°F.', 69.99, 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=500', 4, 200, 4.8, 3567, FALSE),
('Minimalist Desk Lamp', 'LED desk lamp with wireless charging base, 5 brightness levels, 3 color temperatures, and touch controls. Sleek aluminum design.', 59.99, 'https://images.unsplash.com/photo-1507473885765-e6ed057ab824?w=500', 4, 340, 4.3, 1245, FALSE),
('Luxury Bedding Set', 'Hotel-quality 400 thread count Egyptian cotton bedding set. Includes flat sheet, fitted sheet, and 2 pillowcases. Wrinkle resistant.', 119.99, 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=500', 4, 160, 4.6, 890, FALSE);

-- Insert Products - Sports & Outdoors
INSERT INTO products (name, description, price, image_url, category_id, stock, rating, review_count, featured) VALUES
('Yoga Mat Premium', 'Extra thick 6mm eco-friendly yoga mat with alignment lines. Non-slip surface, moisture resistant, and includes carry strap.', 49.99, 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500', 5, 400, 4.7, 5234, FALSE),
('Adjustable Dumbbell Set', 'Space-saving adjustable dumbbells from 5-52.5 lbs. Quick-change weight system with ergonomic handle. Replaces 15 pairs of dumbbells.', 299.99, 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=500', 5, 80, 4.8, 1876, TRUE),
('Hiking Backpack 40L', 'Ultralight hiking backpack with hydration compatibility, rain cover, and ventilated back panel. Multiple compartments for organized gear.', 89.99, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500', 5, 150, 4.5, 2345, FALSE),
('Insulated Water Bottle', 'Triple-insulated stainless steel water bottle keeps drinks cold 24 hrs or hot 12 hrs. BPA-free, leak-proof lid, available in 8 colors.', 34.99, 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500', 5, 600, 4.4, 7823, FALSE);

-- Insert Products - Toys & Games
INSERT INTO products (name, description, price, image_url, category_id, stock, rating, review_count, featured) VALUES
('Building Blocks Mega Set', '1000-piece creative building blocks set compatible with major brands. Includes baseplate, mini-figures, and idea booklet. Ages 6+.', 49.99, 'https://images.unsplash.com/photo-1587654780291-39c9404d7dd0?w=500', 6, 250, 4.8, 4532, TRUE),
('Strategy Board Game', 'Award-winning strategy board game for 2-5 players. Build, trade, and conquer in this exciting game of resource management. Ages 10+.', 44.99, 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=500', 6, 180, 4.6, 2187, FALSE),
('Remote Control Racing Car', 'High-speed RC car with 4WD, 2.4GHz remote control, and rechargeable battery. Reaches speeds up to 30mph. Includes spare tires.', 69.99, 'https://images.unsplash.com/photo-1581235707960-23b7e8f7e9d1?w=500', 6, 130, 4.3, 1456, FALSE),
('Educational Science Kit', 'Complete science experiment kit with 50+ experiments covering chemistry, physics, and biology. Includes safety goggles and lab equipment.', 39.99, 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=500', 6, 200, 4.7, 1890, FALSE);

-- Insert demo user (password: Demo123!)
INSERT INTO users (name, email, password_hash) VALUES
('Demo User', 'demo@example.com', '$2b$10$2veoZH9gE2ac9qSaqU01tOv2kHzd.aaMTHkqYLVYWKeL1JtJhglZ2');
