let siteData = {
    title: "أكاديمية التميز",
    slogan: "رقم 1 في الجزائر للتقوية الدراسية",
    welcomeTitle: "أكاديمية التميز رقم 1 في الجزائر",
    welcomeText: "نحو تفوق أكاديمي وتميز دراسي في جميع المواد",
    primaryColor: "#3498db",
    courses: [],
    users: []
};

function loadData() {
    const savedData = localStorage.getItem('academyData');
    if (savedData) {
        siteData = JSON.parse(savedData);
        applySiteSettings();
        renderCourses();
        renderUsers();
    }
}

function saveData() {
    localStorage.setItem('academyData', JSON.stringify(siteData));
}

function applySiteSettings() {
    document.getElementById('siteLogo').innerHTML = `أكاديمية <span>التميز</span>`;
    document.getElementById('siteSlogan').textContent = siteData.slogan;
    document.getElementById('welcomeTitle').textContent = siteData.welcomeTitle;
    document.getElementById('welcomeText').textContent = siteData.welcomeText;
    
    document.documentElement.style.setProperty('--primary', siteData.primaryColor);
}

function checkAdmin() {
    const username = document.getElementById('adminUsername').value;
    const password = document.getElementById('adminPassword').value;
    
    if (username === 'ahmed' && password === '1010') {
        alert('مرحباً أحمد! تم الدخول كمسؤول.');
        hideAdminLogin();
    } else if (username === 'مالك' && password === '101010') {
        alert('مرحباً المالك! تم الدخول بحساب المالك.');
        hideAdminLogin();
        showAdminControls();
    } else {
        alert('بيانات الدخول غير صحيحة!');
    }
}

function hideAdminLogin() {
    document.getElementById('adminLogin').classList.add('hidden');
}

function showAdminControls() {
    document.getElementById('adminControls').classList.remove('hidden');
    document.getElementById('adminPanel').classList.remove('hidden');
    
    document.getElementById('siteTitle').value = siteData.title;
    document.getElementById('siteSloganInput').value = siteData.slogan;
    document.getElementById('welcomeMessage').value = siteData.welcomeText;
    document.getElementById('primaryColor').value = siteData.primaryColor;
}

function hideAdminControls() {
    document.getElementById('adminControls').classList.add('hidden');
}

function openTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    document.getElementById(tabId).classList.add('active');
    document.querySelector(`button[onclick="openTab('${tabId}')"]`).classList.add('active');
}

function addCourse() {
    const title = document.getElementById('courseTitle').value;
    const description = document.getElementById('courseDescription').value;
    const price = document.getElementById('coursePrice').value;
    const imageInput = document.getElementById('courseImage');
    
    if (!title || !description || !price) {
        alert('يرجى ملء جميع الحقول');
        return;
    }
    
    const newCourse = {
        id: Date.now(),
        title,
        description,
        price,
        image: imageInput.files.length > 0 ? URL.createObjectURL(imageInput.files[0]) : ''
    };
    
    siteData.courses.push(newCourse);
    saveData();
    renderCourses();
    
    document.getElementById('courseTitle').value = '';
    document.getElementById('courseDescription').value = '';
    document.getElementById('coursePrice').value = '';
    document.getElementById('courseImage').value = '';
    
    alert('تم إضافة الدورة بنجاح!');
}

function renderCourses() {
    const coursesContainer = document.getElementById('coursesContainer');
    const adminCoursesList = document.getElementById('coursesList');
    
    if (coursesContainer) {
        coursesContainer.innerHTML = '';
        
        siteData.courses.forEach(course => {
            const courseElement = document.createElement('div');
            courseElement.className = 'course-card';
            courseElement.innerHTML = `
                <div class="course-image" style="background-image: url('${course.image || ''}')">
                    ${course.image ? '' : '<i class="fas fa-book"></i>'}
                </div>
                <div class="course-content">
                    <h3>${course.title}</h3>
                    <p>${course.description}</p>
                    <div class="course-price">السعر: ${course.price} دينار جزائري</div>
                </div>
            `;
            coursesContainer.appendChild(courseElement);
        });
        
        if (siteData.courses.length === 0) {
            coursesContainer.innerHTML = '<p>لا توجد دورات متاحة حالياً</p>';
        }
    }
    
    if (adminCoursesList) {
        adminCoursesList.innerHTML = '';
        
        siteData.courses.forEach(course => {
            const courseItem = document.createElement('div');
            courseItem.className = 'course-item';
            courseItem.innerHTML = `
                <div>
                    <h4>${course.title}</h4>
                    <p>${course.description}</p>
                    <p>السعر: ${course.price} دينار جزائري</p>
                </div>
                <div>
                    <button onclick="editCourse(${course.id})" class="btn-primary">تعديل</button>
                    <button onclick="deleteCourse(${course.id})" class="btn-danger">حذف</button>
                </div>
            `;
            adminCoursesList.appendChild(courseItem);
        });
    }
}

function editCourse(id) {
    const course = siteData.courses.find(c => c.id === id);
    if (course) {
        document.getElementById('courseTitle').value = course.title;
        document.getElementById('courseDescription').value = course.description;
        document.getElementById('coursePrice').value = course.price;
        
        const deleteBtn = document.querySelector(`button[onclick="deleteCourse(${id})"]`);
        deleteBtn.textContent = 'إلغاء التعديل';
        deleteBtn.onclick = function() { cancelEdit(); };
        
        const addBtn = document.querySelector('button[onclick="addCourse()"]');
        addBtn.textContent = 'حفظ التعديلات';
        addBtn.onclick = function() { updateCourse(id); };
    }
}

function updateCourse(id) {
    const title = document.getElementById('courseTitle').value;
    const description = document.getElementById('courseDescription').value;
    const price = document.getElementById('coursePrice').value;
    const imageInput = document.getElementById('courseImage');
    
    if (!title || !description || !price) {
        alert('يرجى ملء جميع الحقول');
        return;
    }
    
    const courseIndex = siteData.courses.findIndex(c => c.id === id);
    if (courseIndex !== -1) {
        siteData.courses[courseIndex].title = title;
        siteData.courses[courseIndex].description = description;
        siteData.courses[courseIndex].price = price;
        
        if (imageInput.files.length > 0) {
            siteData.courses[courseIndex].image = URL.createObjectURL(imageInput.files[0]);
        }
        
        saveData();
        renderCourses();
        
        const addBtn = document.querySelector('button[onclick="updateCourse(' + id + ')"]');
        addBtn.textContent = 'إضافة دورة';
        addBtn.onclick = function() { addCourse(); };
        
        const cancelBtn = document.querySelector('button[onclick="cancelEdit()"]');
        cancelBtn.textContent = 'حذف';
        cancelBtn.onclick = function() { deleteCourse(id); };
        
        document.getElementById('courseTitle').value = '';
        document.getElementById('courseDescription').value = '';
        document.getElementById('coursePrice').value = '';
        document.getElementById('courseImage').value = '';
        
        alert('تم تعديل الدورة بنجاح!');
    }
}

function cancelEdit() {
    const addBtn = document.querySelector('button[onclick^="updateCourse"]');
    if (addBtn) {
        addBtn.textContent = 'إضافة دورة';
        addBtn.onclick = function() { addCourse(); };
    }
    
    const cancelBtn = document.querySelector('button[onclick="cancelEdit()"]');
    if (cancelBtn) {
        cancelBtn.textContent = 'حذف';
        cancelBtn.onclick = function() { 
            const id = parseInt(cancelBtn.onclick.toString().match(/\d+/)[0]);
            deleteCourse(id);
        };
    }
    
    document.getElementById('courseTitle').value = '';
    document.getElementById('courseDescription').value = '';
    document.getElementById('coursePrice').value = '';
    document.getElementById('courseImage').value = '';
}

function deleteCourse(id) {
    if (confirm('هل أنت متأكد من حذف هذه الدورة؟')) {
        siteData.courses = siteData.courses.filter(course => course.id !== id);
        saveData();
        renderCourses();
    }
}

function addUser() {
    const name = document.getElementById('userName').value;
    const email = document.getElementById('userEmail').value;
    const password = document.getElementById('userPassword').value;
    const role = document.getElementById('userRole').value;
    
    if (!name || !email || !password || !role) {
        alert('يرجى ملء جميع الحقول');
        return;
    }
    
    const newUser = {
        id: Date.now(),
        name,
        email,
        password,
        role
    };
    
    siteData.users.push(newUser);
    saveData();
    renderUsers();
    
    document.getElementById('userName').value = '';
    document.getElementById('userEmail').value = '';
    document.getElementById('userPassword').value = '';
    
    alert('تم إضافة المستخدم بنجاح!');
}

function renderUsers() {
    const usersList = document.getElementById('usersList');
    
    if (usersList) {
        usersList.innerHTML = '';
        
        siteData.users.forEach(user => {
            const userItem = document.createElement('div');
            userItem.className = 'user-item';
            userItem.innerHTML = `
                <div>
                    <h4>${user.name}</h4>
                    <p>${user.email} - ${user.role}</p>
                </div>
                <div>
                    <button onclick="editUser(${user.id})" class="btn-primary">تعديل</button>
                    <button onclick="deleteUser(${user.id})" class="btn-danger">حذف</button>
                </div>
            `;
            usersList.appendChild(userItem);
        });
    }
}

function editUser(id) {
    const user = siteData.users.find(u => u.id === id);
    if (user) {
        document.getElementById('userName').value = user.name;
        document.getElementById('userEmail').value = user.email;
        document.getElementById('userPassword').value = user.password;
        document.getElementById('userRole').value = user.role;
        
        const deleteBtn = document.querySelector(`button[onclick="deleteUser(${id})"]`);
        deleteBtn.textContent = 'إلغاء التعديل';
        deleteBtn.onclick = function() { cancelUserEdit(); };
        
        const addBtn = document.querySelector('button[onclick="addUser()"]');
        addBtn.textContent = 'حفظ التعديلات';
        addBtn.onclick = function() { updateUser(id); };
    }
}

function updateUser(id) {
    const name = document.getElementById('userName').value;
    const email = document.getElementById('userEmail').value;
    const password = document.getElementById('userPassword').value;
    const role = document.getElementById('userRole').value;
    
    if (!name || !email || !password || !role) {
        alert('يرجى ملء جميع الحقول');
        return;
    }
    
    const userIndex = siteData.users.findIndex(u => u.id === id);
    if (userIndex !== -1) {
        siteData.users[userIndex].name = name;
        siteData.users[userIndex].email = email;
        siteData.users[userIndex].password = password;
        siteData.users[userIndex].role = role;
        
        saveData();
        renderUsers();
        
        const addBtn = document.querySelector('button[onclick="updateUser(' + id + ')"]');
        addBtn.textContent = 'إضافة مستخدم';
        addBtn.onclick = function() { addUser(); };
        
        const cancelBtn = document.querySelector('button[onclick="cancelUserEdit()"]');
        cancelBtn.textContent = 'حذف';
        cancelBtn.onclick = function() { deleteUser(id); };
        
        document.getElementById('userName').value = '';
        document.getElementById('userEmail').value = '';
        document.getElementById('userPassword').value = '';
        
        alert('تم تعديل المستخدم بنجاح!');
    }
}

function cancelUserEdit() {
    const addBtn = document.querySelector('button[onclick^="updateUser"]');
    if (addBtn) {
        addBtn.textContent = 'إضافة مستخدم';
        addBtn.onclick = function() { addUser(); };
    }
    
    const cancelBtn = document.querySelector('button[onclick="cancelUserEdit()"]');
    if (cancelBtn) {
        cancelBtn.textContent = 'حذف';
        cancelBtn.onclick = function() { 
            const id = parseInt(cancelBtn.onclick.toString().match(/\d+/)[0]);
            deleteUser(id);
        };
    }
    
    document.getElementById('userName').value = '';
    document.getElementById('userEmail').value = '';
    document.getElementById('userPassword').value = '';
}

function deleteUser(id) {
    if (confirm('هل أنت متأكد من حذف هذا المستخدم؟')) {
        siteData.users = siteData.users.filter(user => user.id !== id);
        saveData();
        renderUsers();
    }
}

function updateSiteSettings() {
    const title = document.getElementById('siteTitle').value;
    const slogan = document.getElementById('siteSloganInput').value;
    const welcomeMessage = document.getElementById('welcomeMessage').value;
    const primaryColor = document.getElementById('primaryColor').value;
    
    siteData.title = title;
    siteData.slogan = slogan;
    siteData.welcomeText = welcomeMessage;
    siteData.primaryColor = primaryColor;
    
    saveData();
    applySiteSettings();
    
    alert('تم حفظ التعديلات بنجاح!');
}

document.addEventListener('DOMContentLoaded', function() {
    loadData();
    
    document.addEventListener('keydown', function(event) {
        if (event.ctrlKey && event.altKey && event.key === 'a') {
            document.getElementById('adminLogin').classList.remove('hidden');
        }
    });
    
    document.getElementById('adminPanel').addEventListener('click', function() {
        showAdminControls();
    });
    
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});