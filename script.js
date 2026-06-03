// ========== 相册数据 ==========
const photos = [
    {
        id: 1,
        src: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1200",
        title: "家庭聚会",
        desc: "2024 年春节全家福",
        date: "2024-02-10",
        category: "family",
        favorite: false
    },
    {
        id: 2,
        src: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200",
        title: "瑞士旅行",
        desc: "阿尔卑斯山美景",
        date: "2024-07-15",
        category: "travel",
        favorite: false
    },
    {
        id: 3,
        src: "https://images.unsplash.com/photo-1530103862676-de3c9da59af7?w=1200",
        title: "生日派对",
        desc: "妈妈的 60 岁生日",
        date: "2024-05-20",
        category: "celebration",
        favorite: false
    },
    {
        id: 4,
        src: "https://images.unsplash.com/photo-1556910103-1c02745a30bf?w=1200",
        title: "周末早餐",
        desc: "一家人一起吃早餐",
        date: "2024-08-03",
        category: "daily",
        favorite: false
    },
    {
        id: 5,
        src: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=1200",
        title: "狗狗玩耍",
        desc: "小金毛在公园",
        date: "2024-06-12",
        category: "pets",
        favorite: false
    },
    {
        id: 6,
        src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200",
        title: "海边度假",
        desc: "三亚海滩日落",
        date: "2024-01-28",
        category: "travel",
        favorite: false
    },
    {
        id: 7,
        src: "https://images.unsplash.com/photo-1542037104857-ffbb0b9155fb?w=1200",
        title: "爷爷奶奶",
        desc: "回老家看望长辈",
        date: "2024-10-01",
        category: "family",
        favorite: false
    },
    {
        id: 8,
        src: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=1200",
        title: "新年庆祝",
        desc: "2024 年新年快乐",
        date: "2024-01-01",
        category: "celebration",
        favorite: false
    },
    {
        id: 9,
        src: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200",
        title: "朋友聚会",
        desc: "老同学重聚",
        date: "2024-09-15",
        category: "daily",
        favorite: false
    }
];

let currentPhotoIndex = 0;
let favorites = [];

// ========== 暗黑模式 ==========
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    html.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// ========== 平滑滚动 ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ========== 导航激活状态 ==========
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ========== 照片分类过滤 ==========
const filterBtns = document.querySelectorAll('.filter-btn');
const photoCards = document.querySelectorAll('.photo-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filter = btn.dataset.filter;
        
        photoCards.forEach(card => {
            if (filter === 'all' || card.dataset.category === filter) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 100);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});

// ========== 灯箱查看器 ==========
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxDesc = document.getElementById('lightboxDesc');
const lightboxDate = document.getElementById('lightboxDate');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

function openLightbox(index) {
    currentPhotoIndex = index;
    const photo = photos[index];
    
    lightboxImage.src = photo.src;
    lightboxTitle.textContent = photo.title;
    lightboxDesc.textContent = photo.desc;
    lightboxDate.innerHTML = `<i class="fas fa-calendar"></i> ${photo.date}`;
    
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function showPrev() {
    currentPhotoIndex = (currentPhotoIndex - 1 + photos.length) % photos.length;
    updateLightbox();
}

function showNext() {
    currentPhotoIndex = (currentPhotoIndex + 1) % photos.length;
    updateLightbox();
}

function updateLightbox() {
    const photo = photos[currentPhotoIndex];
    lightboxImage.src = photo.src;
    lightboxTitle.textContent = photo.title;
    lightboxDesc.textContent = photo.desc;
    lightboxDate.innerHTML = `<i class="fas fa-calendar"></i> ${photo.date}`;
}

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', showPrev);
lightboxNext.addEventListener('click', showNext);

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPrev();
    if (e.key === 'ArrowRight') showNext();
});

// ========== 照片交互 ==========
photoCards.forEach((card, index) => {
    const viewBtn = card.querySelector('.view');
    const favoriteBtn = card.querySelector('.favorite');
    const downloadBtn = card.querySelector('.download');
    
    // 查看大图
    viewBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openLightbox(index);
    });
    
    // 收藏
    favoriteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        photos[index].favorite = !photos[index].favorite;
        favoriteBtn.classList.toggle('active');
        favoriteBtn.querySelector('i').classList.toggle('far');
        favoriteBtn.querySelector('i').classList.toggle('fas');
        
        if (photos[index].favorite) {
            favorites.push(photos[index]);
            showNotification('已添加到收藏 ❤️');
        } else {
            favorites = favorites.filter(p => p.id !== photos[index].id);
            showNotification('已取消收藏');
        }
        
        updateFavoritesCount();
        updateFavoritesGrid();
    });
    
    // 下载
    downloadBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        downloadPhoto(photos[index].src, photos[index].title);
    });
    
    // 点击卡片打开灯箱
    card.addEventListener('click', () => {
        openLightbox(index);
    });
});

// ========== 下载照片 ==========
function downloadPhoto(url, filename) {
    const link = document.createElement('a');
    link.href = url;
    link.download = `${filename}.jpg`;
    link.target = '_blank';
    link.click();
    showNotification('开始下载 📥');
}

// ========== 收藏功能 ==========
function updateFavoritesCount() {
    const count = favorites.length;
    document.getElementById('totalFavorites').textContent = count;
}

function updateFavoritesGrid() {
    const favoritesGrid = document.getElementById('favoritesGrid');
    
    if (favorites.length === 0) {
        favoritesGrid.innerHTML = '<p class="empty-message">还没有收藏的照片，点击照片上的 ❤️ 收藏吧！</p>';
        return;
    }
    
    favoritesGrid.innerHTML = favorites.map(photo => `
        <div class="photo-card">
            <div class="photo-wrapper">
                <img src="${photo.src}" alt="${photo.title}" loading="lazy">
                <div class="photo-overlay">
                    <div class="photo-info">
                        <h3>${photo.title}</h3>
                        <p>${photo.desc}</p>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// ========== 上传功能 ==========
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const uploadPreview = document.getElementById('uploadPreview');
const uploadBtn = document.getElementById('uploadBtn');

uploadBtn.addEventListener('click', () => {
    fileInput.click();
});

uploadArea.addEventListener('click', () => {
    fileInput.click();
});

uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('dragover');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('dragover');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    
    const files = e.dataTransfer.files;
    handleFiles(files);
});

fileInput.addEventListener('change', (e) => {
    const files = e.target.files;
    handleFiles(files);
});

function handleFiles(files) {
    Array.from(files).forEach(file => {
        if (!file.type.startsWith('image/')) {
            showNotification('请上传图片文件！', 'error');
            return;
        }
        
        if (file.size > 10 * 1024 * 1024) {
            showNotification('图片大小不能超过 10MB！', 'error');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = (e) => {
            const previewItem = document.createElement('div');
            previewItem.className = 'preview-item';
            previewItem.innerHTML = `<img src="${e.target.result}" alt="预览">`;
            uploadPreview.appendChild(previewItem);
            
            showNotification(`"${file.name}" 上传成功！✅`);
        };
        reader.readAsDataURL(file);
    });
}

// ========== 通知提示 ==========
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// 添加动画样式
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ========== 加载更多 ==========
const loadMoreBtn = document.getElementById('loadMoreBtn');

loadMoreBtn.addEventListener('click', () => {
    showNotification('正在加载更多内容...', 'success');
    setTimeout(() => {
        showNotification('已经到底啦！', 'success');
    }, 1000);
});

// ========== 统计数字 ==========
function animateStats() {
    const totalPhotos = document.getElementById('totalPhotos');
    const totalAlbums = document.getElementById('totalAlbums');
    const totalFavorites = document.getElementById('totalFavorites');
    
    totalPhotos.textContent = photos.length;
    totalAlbums.textContent = 6; // 6 个分类
    totalFavorites.textContent = favorites.length;
}

// ========== 页面加载完成 ==========
document.addEventListener('DOMContentLoaded', () => {
    console.log('📸 家庭相册加载完成！');
    animateStats();
    
    // 滚动动画
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.photo-card').forEach(el => {
        observer.observe(el);
    });
});

// ========== 键盘快捷键 ==========
document.addEventListener('keydown', (e) => {
    // Ctrl+U 上传
    if (e.ctrlKey && e.key === 'u') {
        e.preventDefault();
        fileInput.click();
    }
    // Ctrl+F 搜索
    if (e.ctrlKey && e.key === 'f') {
        e.preventDefault();
        document.querySelector('.category-filter input')?.focus();
    }
});
