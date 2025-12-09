// WadiBabies Salon - Interactive Features
console.log("💇‍♀️ WadiBabies Salon Website Loaded!");

// 1. Set current year
document.getElementById('currentYear').textContent = new Date().getFullYear();

// 2. Smooth scrolling for nav links
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// 3. WhatsApp booking animation
document.querySelectorAll('a[href*="whatsapp"]').forEach(btn => {
    btn.addEventListener('click', function() {
        console.log("📞 WhatsApp booking clicked for WadiBabies!");
        // Add click effect
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
    });
});

// 4. Service card hover effects
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// 5. Gallery image placeholders - add later with real photos
// For now, add click to open Instagram
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
        window.open('https://instagram.com/Wadi.babies', '_blank');
    });
});

// 6. Price tag click effect
document.querySelectorAll('.price-item strong').forEach(price => {
    price.addEventListener('click', function() {
        const service = this.parentElement.querySelector('span').textContent;
        const priceValue = this.textContent;
        
        // Create a simple notification
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: #8A2BE2;
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            z-index: 9999;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            animation: slideIn 0.3s ease;
        `;
        
        notification.innerHTML = `
            <strong>${service}</strong><br>
            <small>Price: ${priceValue}</small>
            <p style="margin-top: 10px; font-size: 0.9rem;">
                Click WhatsApp button to book!
            </p>
        `;
        
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    });
});

// 7. Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    @keyframes pulse {
        0% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.7); }
        70% { box-shadow: 0 0 0 10px rgba(37, 211, 102, 0); }
        100% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0); }
    }
    
    .btn-whatsapp, .float-btn {
        animation: pulse 2s infinite;
    }
`;
document.head.appendChild(style);

// 8. Page load animation
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// 9. Track visits
let visits = localStorage.getItem('wadiVisits') || 0;
visits = parseInt(visits) + 1;
localStorage.setItem('wadiVisits', visits);

console.log(`👋 Visitor #${visits} to WadiBabies Salon`);

// 10. Contact form simulation (simple)
console.log("📱 Website ready for clients!");
console.log("💬 Share this link with friends: http://localhost:8080");
