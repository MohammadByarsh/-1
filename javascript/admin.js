        const tabs = document.querySelectorAll('.tab');
        const tabContents = document.querySelectorAll('.tab-content');

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const targetTab = tab.getAttribute('data-tab');
                
                tabs.forEach(t => t.classList.remove('active'));
                tabContents.forEach(tc => tc.classList.remove('active'));
                
                tab.classList.add('active');
                document.getElementById(targetTab).classList.add('active');
            });
        });

        // Product Modal
        const productModal = document.getElementById('productModal');

        function openAddProductModal() {
            productModal.classList.add('show');
        }

        function closeProductModal() {
            productModal.classList.remove('show');
        }

        function saveProduct(event) {
            event.preventDefault();
            alert('محصول با موفقیت ذخیره شد!');
            closeProductModal();
        }

        function editProduct(id) {
            openAddProductModal();
            document.querySelector('.modal-header h2').textContent = 'ویرایش محصول';
        }

        function deleteProduct(id) {
            if (confirm('آیا از حذف این محصول اطمینان دارید؟')) {
                alert('محصول حذف شد!');
            }
        }

        // Status Menu
        function toggleStatusMenu(element) {
            const menu = element.nextElementSibling;
            document.querySelectorAll('.status-menu').forEach(m => {
                if (m !== menu) m.classList.remove('show');
            });
            menu.classList.toggle('show');
        }

        function changeStatus(element, text, statusClass) {
            const badge = element.parentElement.previousElementSibling;
            badge.textContent = text;
            badge.className = `status-badge ${statusClass}`;
            element.parentElement.classList.remove('show');
        }

        // Close dropdowns when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.status-dropdown')) {
                document.querySelectorAll('.status-menu').forEach(m => m.classList.remove('show'));
            }
        });

        // Close modal when clicking overlay
        productModal.addEventListener('click', (e) => {
            if (e.target === productModal) {
                closeProductModal();
            }
        });