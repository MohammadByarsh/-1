        // Product data with categories
        const products = [
            {
                id: 1,
                category: 'نیترو',
                title: 'نیترو کلاسیک',
                desc: 'دسترسی به امکانات پریمیوم دیسکورد با قیمت مناسب',
                icon: '👑',
                stock: 50,
                price: 4.99,
                oldPrice: 9.99,
                discount: 50,
                featured: true
            },
            {
                id: 2,
                category: 'نیترو',
                title: 'نیترو کامل',
                desc: 'تجربه کامل امکانات پریمیوم دیسکورد',
                icon: '👑',
                stock: 30,
                price: 9.99,
                oldPrice: 14.99,
                discount: 33,
                featured: true
            },
            {
                id: 3,
                category: 'بات‌ها',
                title: 'بات موزیک',
                desc: 'ربات پخش موزیک با کیفیت بالا و بدون وقفه',
                icon: '🎵',
                stock: 100,
                price: 3.99,
                featured: false
            },
            {
                id: 4,
                category: 'بات‌ها',
                title: 'بات مدیریت',
                desc: 'ربات مدیریت و کنترل خودکار سرور',
                icon: '🛡️',
                stock: 80,
                price: 5.99,
                featured: false
            },
            {
                id: 5,
                category: 'بوست سرور',
                title: 'بوست سرور',
                desc: 'ارتقای سرور به سطح بالاتر با امکانات ویژه',
                icon: '⚡',
                stock: 20,
                price: 14.99,
                oldPrice: 19.99,
                discount: 25,
                featured: true
            },
            {
                id: 6,
                category: 'ممبر',
                title: 'افزایش ممبر',
                desc: 'افزودن اعضای واقعی و فعال به سرور شما',
                icon: '👥',
                stock: 15,
                price: 19.99,
                featured: false
            },
            {
                id: 7,
                category: 'نیترو',
                title: 'نیترو سالانه',
                desc: 'اشتراک نیترو برای یک سال کامل',
                icon: '👑',
                stock: 25,
                price: 49.99,
                oldPrice: 99.99,
                discount: 50,
                featured: false
            },
            {
                id: 8,
                category: 'بات‌ها',
                title: 'بات امنیتی',
                desc: 'محافظت پیشرفته از سرور در برابر حملات',
                icon: '🔒',
                stock: 45,
                price: 7.99,
                featured: false
            },
            {
                id: 9,
                category: 'بوست سرور',
                title: 'بوست VIP',
                desc: 'بوست سرور با بالاترین سطح امکانات',
                icon: '⚡',
                stock: 10,
                price: 24.99,
                oldPrice: 34.99,
                discount: 29,
                featured: false
            }
        ];

        let currentCategory = 'همه محصولات';
        let currentSearch = '';
        let isLoggedIn = false;
        let cart = {}; // Object to store product quantities

        // User menu functions
        const userButton = document.getElementById('userButton');
        const userDropdown = document.getElementById('userDropdown');
        const loginModal = document.getElementById('loginModal');
        const userText = document.getElementById('userText');

        userButton.addEventListener('click', function(e) {
            e.stopPropagation();
            if (isLoggedIn) {
                userDropdown.classList.toggle('show');
            } else {
                openModal();
            }
        });

        document.addEventListener('click', function() {
            userDropdown.classList.remove('show');
        });

        function openModal() {
            loginModal.classList.add('show');
        }

        function closeModal() {
            loginModal.classList.remove('show');
        }

        function switchToRegister(event) {
            event.preventDefault();
            document.querySelector('.modal-header h2').textContent = 'ثبت نام';
            document.querySelector('.login-button').textContent = 'ثبت نام';
            document.querySelector('.register-link').innerHTML = 'حساب کاربری دارید؟ <a href="#" onclick="switchToLogin(event)">وارد شوید</a>';
        }

        function switchToLogin(event) {
            event.preventDefault();
            document.querySelector('.modal-header h2').textContent = 'ورود به حساب';
            document.querySelector('.login-button').textContent = 'ورود';
            document.querySelector('.register-link').innerHTML = 'حساب کاربری ندارید؟ <a href="#" onclick="switchToRegister(event)">ثبت نام کنید</a>';
        }

        function handleLogin(event) {
            event.preventDefault();
            isLoggedIn = true;
            userText.textContent = 'admin';
            closeModal();
        }

        function logout() {
            isLoggedIn = false;
            userText.textContent = 'وارد شوید';
            userDropdown.classList.remove('show');
        }

        function openProfile() {
            alert('صفحه پروفایل');
            userDropdown.classList.remove('show');
        }

        function openPanel() {
            alert('پنل مدیریت');
            userDropdown.classList.remove('show');
        }

        // Close modal when clicking overlay
        loginModal.addEventListener('click', function(e) {
            if (e.target === loginModal) {
                closeModal();
            }
        });

        // Render products
        function renderProducts() {
            const productsGrid = document.querySelector('.products-grid');
            productsGrid.innerHTML = '';

            const filteredProducts = products.filter(product => {
                const matchesCategory = currentCategory === 'همه محصولات' || product.category === currentCategory;
                const matchesSearch = product.title.toLowerCase().includes(currentSearch) || 
                                    product.desc.toLowerCase().includes(currentSearch);
                return matchesCategory && matchesSearch;
            });

            if (filteredProducts.length === 0) {
                productsGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: #999; font-size: 1.2rem;">محصولی یافت نشد 😔</div>';
                return;
            }

            filteredProducts.forEach(product => {
                const productCard = document.createElement('div');
                productCard.className = `product-card ${product.featured ? 'featured' : ''}`;
                
                const quantity = cart[product.id] || 0;
                const hasInCart = quantity > 0;
                
                productCard.innerHTML = `
                    ${product.featured ? '<span class="badge">محبوب ✓</span>' : ''}
                    <div class="product-icon">${product.icon}</div>
                    <h3 class="product-title">${product.title}</h3>
                    <p class="product-desc">${product.desc}</p>
                    <div class="product-stock">
                        <span>⚡</span>
                        <span>موجودی: ${product.stock}</span>
                    </div>
                    <div class="price-section">
                        <span class="current-price">${product.price}</span>
                        ${product.oldPrice ? `<span class="old-price">${product.oldPrice}</span>` : ''}
                        ${product.discount ? `<div class="discount-badge">تخفیف ${product.discount}%</div>` : ''}
                    </div>
                    <button class="add-to-cart ${hasInCart ? 'added' : ''}" data-product-id="${product.id}">
                        ${hasInCart ? '✓ اضافه شد' : 'افزودن به سبد'}
                    </button>
                    <div class="quantity-controls ${hasInCart ? 'show' : ''}" data-product-id="${product.id}">
                        <button class="delete-btn" onclick="removeFromCart(${product.id})">حذف</button>
                        <button class="quantity-btn" onclick="changeQuantity(${product.id}, -1)">-</button>
                        <div class="quantity-display">${quantity}</div>
                        <button class="quantity-btn" onclick="changeQuantity(${product.id}, 1)">+</button>
                    </div>
                `;
                
                productsGrid.appendChild(productCard);
            });

            attachAddToCartListeners();
        }

        // Category tabs functionality
        const categoryTabs = document.querySelectorAll('.category-tab');
        categoryTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                categoryTabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                currentCategory = this.textContent.trim();
                renderProducts();
            });
        });

        // Add to cart functionality
        function attachAddToCartListeners() {
            const addToCartButtons = document.querySelectorAll('.add-to-cart');
            addToCartButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const productId = parseInt(this.getAttribute('data-product-id'));
                    addToCart(productId);
                });
            });
        }

        function addToCart(productId) {
            if (!cart[productId]) {
                cart[productId] = 1;
            } else {
                cart[productId]++;
            }
            renderProducts();
        }

        function changeQuantity(productId, change) {
            if (cart[productId]) {
                cart[productId] += change;
                if (cart[productId] <= 0) {
                    delete cart[productId];
                }
                renderProducts();
            }
        }

        function removeFromCart(productId) {
            delete cart[productId];
            renderProducts();
        }

        // Search functionality
        const searchInput = document.querySelector('.search-box input');
        searchInput.addEventListener('input', function(e) {
            currentSearch = e.target.value.toLowerCase();
            renderProducts();
        });

        // Initial render
        renderProducts();