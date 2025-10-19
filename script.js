document.addEventListener('DOMContentLoaded', () => {

    // 获取所有需要的页面元素
    const needInput = document.getElementById('need-input');
    const addBtn = document.getElementById('add-btn');
    const drawBtn = document.getElementById('draw-btn');
    const resultDisplay = document.getElementById('result-display');
    const cardCountSpan = document.getElementById('card-count');
    const rewardsList = document.getElementById('rewards-list');

    // 关键：从 localStorage 加载数据，如果没有则初始化为空数组
    let needsBox = JSON.parse(localStorage.getItem('rewardsBox')) || [];

    // --- 核心功能函数 ---

    // 1. 保存当前奖励列表到 localStorage
    function saveNeeds() {
        localStorage.setItem('rewardsBox', JSON.stringify(needsBox));
    }

    // 2. 渲染（显示）整个奖励列表到页面上
    function renderNeedsList() {
        // 先清空现有列表
        rewardsList.innerHTML = '';

        if (needsBox.length === 0) {
            rewardsList.innerHTML = '<li>奖励池是空的哦...</li>';
            return;
        }

        // 遍历数组，为每个奖励创建一个列表项
        needsBox.forEach((need, index) => {
            const li = document.createElement('li');
            
            const textSpan = document.createElement('span');
            textSpan.textContent = need;
            
            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = '×';
            deleteBtn.className = 'delete-btn';
            // 重要：通过自定义属性告诉按钮它要删除的是第几个
            deleteBtn.dataset.index = index; 

            deleteBtn.addEventListener('click', deleteNeed);
            
            li.appendChild(textSpan);
            li.appendChild(deleteBtn);
            rewardsList.appendChild(li);
        });
    }

    // 3. 更新界面上的奖励数量
    function updateCardCount() {
        cardCountSpan.textContent = needsBox.length;
    }

    // 4. 添加一个新的奖励
    function addNeed() {
        const newNeed = needInput.value.trim();
        if (newNeed) {
            needsBox.push(newNeed);
            saveNeeds(); // 保存
            renderNeedsList(); // 重新渲染列表
            updateCardCount(); // 更新数量
            needInput.value = '';
        } else {
            alert('奖励内容不能为空哦！');
        }
    }

    // 5. 删除一个指定的奖励
    function deleteNeed(event) {
        // 从按钮的自定义属性中获取要删除项的索引
        const indexToDelete = parseInt(event.target.dataset.index, 10);
        needsBox.splice(indexToDelete, 1); // 从数组中删除
        saveNeeds(); // 保存
        renderNeedsList(); // 重新渲染
        updateCardCount(); // 更新数量
    }

    // 6. 抽取奖励（动画逻辑保持不变）
    function drawNeed() {
        if (needsBox.length === 0) {
            resultDisplay.textContent = '盲盒是空的，快去添加奖励吧！';
            resultDisplay.classList.add('result-placeholder');
            return;
        }

        drawBtn.disabled = true;
        drawBtn.textContent = '开启中...';
        resultDisplay.classList.add('animating');
        resultDisplay.classList.remove('result-placeholder');

        const animationInterval = setInterval(() => {
            const randomIndex = Math.floor(Math.random() * needsBox.length);
            resultDisplay.textContent = needsBox[randomIndex];
        }, 100);

        setTimeout(() => {
            clearInterval(animationInterval);
            resultDisplay.classList.remove('animating');

            const finalIndex = Math.floor(Math.random() * needsBox.length);
            resultDisplay.textContent = `🎉 ${needsBox[finalIndex]} 🎉`;
            
            drawBtn.disabled = false;
            drawBtn.textContent = '✨ 再开一次 ✨';

        }, 2500);
    }


    // --- 事件监听 ---

    addBtn.addEventListener('click', addNeed);
    needInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') addNeed();
    });
    drawBtn.addEventListener('click', drawNeed);


    // --- 页面初始化 ---
    function init() {
        renderNeedsList();
        updateCardCount();
    }
    init();

});