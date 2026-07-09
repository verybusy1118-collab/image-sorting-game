document.addEventListener('DOMContentLoaded', () => {
    // 1. 初始化拖曳排序 (SortableJS) - 支援兩個區域互相拖曳
    const pool = document.getElementById('image-pool');
    const grid = document.getElementById('sortable-grid');
    
    // 更新所有圖片的順序標籤 (只有在排序區的才顯示數字)
    const updateBadges = () => {
        // 隱藏待選區的徽章
        const poolItems = pool.querySelectorAll('.grid-item');
        poolItems.forEach(item => {
            const badge = item.querySelector('.badge');
            if (badge) badge.style.display = 'none';
        });

        // 更新排序區的徽章
        const gridItems = grid.querySelectorAll('.grid-item');
        gridItems.forEach((item, index) => {
            const badge = item.querySelector('.badge');
            if (badge) {
                badge.style.display = 'flex';
                badge.textContent = index + 1;
            }
        });
    };

    const sortableOptions = {
        group: 'shared', // 允許在兩個列表間互相拖曳
        animation: 150,
        ghostClass: 'sortable-ghost',
        dragClass: 'sortable-drag',
        onEnd: function () {
            // 當拖曳結束後，更新數字標籤
            updateBadges();
        }
    };

    new Sortable(pool, sortableOptions);
    new Sortable(grid, sortableOptions);

    // 2. 處理姓名輸入同步
    const nameInput = document.getElementById('participant-name');
    const displayName = document.getElementById('display-name');

    nameInput.addEventListener('input', (e) => {
        const val = e.target.value.trim();
        displayName.textContent = val ? val : '未命名';
    });

    // 3. 設定當前日期
    const dateElement = document.getElementById('current-date');
    const now = new Date();
    dateElement.textContent = `${now.getFullYear()}/${(now.getMonth() + 1).toString().padStart(2, '0')}/${now.getDate().toString().padStart(2, '0')} ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

    // 4. 處理下載圖片 (改為列印 PDF)
    const downloadBtn = document.getElementById('download-btn');

    downloadBtn.addEventListener('click', () => {
        if (!nameInput.value.trim()) {
            alert('請先輸入您的姓名再儲存結果喔！');
            nameInput.focus();
            return;
        }
        
        const gridItems = document.getElementById('sortable-grid').querySelectorAll('.grid-item');
        if (gridItems.length === 0) {
            alert('請至少將一張圖片拖曳到排序區再儲存結果！');
            return;
        }

        // 直接呼叫瀏覽器的列印功能
        // 由於我們有設定 @media print CSS，這會完美隱藏按鈕，只保留結果區域
        setTimeout(() => {
            window.print();
        }, 100);
    });
});
