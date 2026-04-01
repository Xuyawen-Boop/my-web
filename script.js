// 页面加载完成后执行
window.addEventListener('DOMContentLoaded', function() {
    // 平滑滚动
    smoothScroll();
    
    // 联系表单提交
    handleContactForm();
    
    // AI 内容推荐
    loadRecommendations();
    
    // AI 聊天机器人
    initChatbot();
});

// 平滑滚动功能
function smoothScroll() {
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        });
    });
    
    // 了解更多按钮
    const ctaButton = document.querySelector('.cta-button');
    ctaButton.addEventListener('click', function() {
        window.scrollTo({
            top: document.querySelector('#about').offsetTop - 70,
            behavior: 'smooth'
        });
    });
}

// 联系表单提交处理
function handleContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 获取表单数据
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');
        
        // 模拟表单提交
        alert(`感谢您的留言，${name}！我们会尽快与您联系。`);
        contactForm.reset();
    });
}

// AI 内容推荐
function loadRecommendations() {
    const recommendationsContainer = document.getElementById('recommendations');
    
    // 模拟 AI 推荐内容
    const recommendations = [
        {
            title: '专业技能提升建议',
            content: '根据您的专业背景，我们建议您加强以下技能：对外汉语教学实践、跨文化交际能力、教学课件设计和中国文化知识。'
        },
        {
            title: '职业发展路径',
            content: '基于您的汉语国际师范专业背景，您可以考虑成为对外汉语教师、国际教育工作者、文化交流专员或留学顾问。'
        },
        {
            title: '简历优化建议',
            content: '建议您在简历中添加教学实习经历、志愿者活动、语言能力证书和文化活动参与情况，这样可以更有效地展示您的专业能力。'
        }
    ];
    
    // 清空容器
    recommendationsContainer.innerHTML = '';
    
    // 添加推荐内容
    recommendations.forEach(rec => {
        const card = document.createElement('div');
        card.className = 'recommendation-card';
        card.innerHTML = `
            <h3>${rec.title}</h3>
            <p>${rec.content}</p>
        `;
        recommendationsContainer.appendChild(card);
    });
}

// AI 聊天机器人
function initChatbot() {
    const chatbotToggle = document.getElementById('chatbot-toggle');
    const chatbot = document.getElementById('chatbot');
    const chatbotClose = document.getElementById('chatbot-close');
    const chatbotMessages = document.getElementById('chatbot-messages');
    const chatbotInputField = document.getElementById('chatbot-input-field');
    const chatbotSend = document.getElementById('chatbot-send');
    
    // 切换聊天机器人显示/隐藏
    chatbotToggle.addEventListener('click', function() {
        chatbot.classList.toggle('active');
    });
    
    // 关闭聊天机器人
    chatbotClose.addEventListener('click', function() {
        chatbot.classList.remove('active');
    });
    
    // 发送消息
    function sendMessage() {
        const message = chatbotInputField.value.trim();
        if (message) {
            // 添加用户消息
            addMessage(message, 'user');
            chatbotInputField.value = '';
            
            // 模拟 AI 回复
            setTimeout(() => {
                const reply = getAIReply(message);
                addMessage(reply, 'bot');
            }, 1000);
        }
    }
    
    // 发送按钮点击事件
    chatbotSend.addEventListener('click', sendMessage);
    
    // 回车键发送
    chatbotInputField.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    // 添加消息到聊天窗口
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        messageDiv.innerHTML = `<p>${text}</p>`;
        chatbotMessages.appendChild(messageDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }
    
    // 模拟 AI 回复
    function getAIReply(message) {
        message = message.toLowerCase();
        
        if (message.includes('你好') || message.includes(' hello')) {
            return '你好！我是你的AI助手，有什么可以帮助你的吗？';
        } else if (message.includes('简历') || message.includes('cv')) {
            return '您可以在网站上查看我的简历信息，包括技能、经历和联系方式。';
        } else if (message.includes('技能') || message.includes('skills')) {
            return '我的技能包括专业技能、软技能和各种工具的使用能力，详细信息可以在技能部分查看。';
        } else if (message.includes('经历') || message.includes('experience')) {
            return '我的工作经历可以在经历部分查看，包括我在不同公司的职位和工作内容。';
        } else if (message.includes('联系') || message.includes('contact')) {
            return '您可以通过网站上的联系表单与我联系，或者直接发送邮件到我的邮箱。';
        } else if (message.includes('推荐') || message.includes('recommend')) {
            return '根据您的兴趣，我可以为您推荐一些相关的内容和资源。';
        } else {
            return '抱歉，我不太理解您的问题。您可以尝试询问关于简历、技能、经历或联系方式的问题。';
        }
    }
}

// 添加滚动动画
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (sectionTop < windowHeight * 0.8) {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }
    });
});

// 初始化滚动动画样式
function initScrollAnimations() {
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
}

// 调用初始化函数
initScrollAnimations();