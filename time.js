// ملف: script.js

// البيانات الأصلية المستخرجة من ملفات HTML المرفقة
const allSchedules = [
    // ------------------- من ملف time.html -------------------
    // الرياضيات
    { professor: "الأستاذة لعناق مريم", course: "رياضيات", day: "الأربعاء", time: "11:00 - 12:00", location: "غير محدد" },
    { professor: "الأستاذة حليلو مليكة", course: "رياضيات", day: "الثلاثاء", time: "10:00 - 11:00", location: "غير محدد" },
    { professor: "الأستاذة بوزيان بشرى", course: "رياضيات", day: "الأربعاء", time: "9:00 - 10:00", location: "غير محدد" },
    { professor: "الأستاذة حمادي زينب", course: "رياضيات", day: "الاثنين", time: "10:00 - 11:00", location: "غير محدد" },
    { professor: "الأستاذة ميهوب صبرينة", course: "رياضيات", day: "الأربعاء", time: "10:00 - 11:00", location: "غير محدد" },
    { professor: "الأستاذة سبع بشرى", course: "رياضيات", day: "الاحد", time: "10:00 - 11:00", location: "غير محدد" },
    // الفيزياء
    { professor: "الأستاذ بن ثابت نجيب", course: "فيزياء", day: "الاثنين", time: "9:00 - 10:00", location: "غير محدد" },
    { professor: "الأستاذة حمنيش كريمة", course: "فيزياء", day: "الاحد", time: "14:30 - 15:30", location: "غير محدد" },
    { professor: "الأستاذة لعوج يامينة", course: "فيزياء", day: "الاحد", time: "9:00 - 10:00", location: "غير محدد" },
    { professor: "الأستاذة بلعربي شيماء", course: "فيزياء", day: "الخميس", time: "13:30 - 14:30", location: "غير محدد" },
    { professor: "الأستاذة زردومي رميساء", course: "فيزياء", day: "الثلاثاء", time: "14:30 - 15:30", location: "غير محدد" },
    { professor: "الأستاذة داريس حليمة", course: "فيزياء", day: "الاثنين", time: "10:00 - 11:00", location: "غير محدد" },
    // علوم
    { professor: "الأستاذة لعناق مريم", course: "علوم", day: "الأربعاء", time: "11:00 - 12:00", location: "غير محدد" },
    { professor: "الأستاذة حليلو مليكة", course: "علوم", day: "الثلاثاء", time: "10:00 - 11:00", location: "غير محدد" },
    { professor: "الأستاذة بوزيان بشرى", course: "علوم", day: "الأربعاء", time: "9:00 - 10:00", location: "غير محدد" },
    { professor: "الأستاذة حمادي زينب", course: "علوم", day: "الاثنين", time: "10:00 - 11:00", location: "غير محدد" },
    { professor: "الأستاذة ميهوب صبرينة", course: "علوم", day: "الأربعاء", time: "10:00 - 11:00", location: "غير محدد" },
    { professor: "الأستاذة سبع بشرى", course: "علوم", day: "الاحد", time: "10:00 - 11:00", location: "غير محدد" },

    // ------------------- من ملف fin.html -------------------
    // اعلام آلي (تم تعديل "اعلام الى" لتكون "اعلام آلي" للقراءة)
    { professor: "الأستاذة كلفاح فاطيمة زهرة", course: "اعلام آلي", day: "الاربعاء", time: "10:00 - 11:00", location: "غير محدد" },
    { professor: "الأستاذ مسعود بلال", course: "اعلام آلي", day: "الاربعاء", time: "9:00 - 10:00", location: "غير محدد" },
    // هندسة مدنية
    { professor: "الأستاذة شريفي فريدة", course: "هندسة مدنية", day: "الاحد", time: "10:00 - 11:00", location: "غير محدد" },
    { professor: "الأستاذ منور محمد", course: "هندسة مدنية", day: "الخميس", time: "9:00 - 10:00", location: "غير محدد" },
    { professor: "الأستاذة بو عريشة وسيلة", course: "هندسة مدنية", day: "الاربعاء", time: "10:00 - 11:00", location: "غير محدد" },
    // هندسة ميكانيكية
    { professor: "الأستاذة عقاق خديجة", course: "هندسة ميكانيكية", day: "الاحد", time: "10:00 - 11:00", location: "غير محدد" },
    { professor: "الأستاذ رحيم طاهر", course: "هندسة ميكانيكية", day: "الاربعاء", time: "10:00 - 11:00", location: "غير محدد" },
    // تربية بدنية (تم تعديل "بدنية" لتكون "تربية بدنية" للقراءة)
    { professor: "الأستاذ قرين ايمن", course: "تربية بدنية", day: "الاثنين", time: "9:00 - 10:00", location: "غير محدد" },
    { professor: "الأستاذ عمر بن رحو اسامة", course: "تربية بدنية", day: "الاثنين", time: "9:00 - 10:00", location: "غير محدد" },
    { professor: "", course: "تربية بدنية", day: "الاثنين", time: "9:00 - 10:00", location: "غير محدد" }, // أستاذ غير مسمى
    // تسيير و اقتصاد
    { professor: "الأستاذ هواري", course: "تسيير و اقتصاد", day: "الاثنين", time: "9:00 - 10:00", location: "غير محدد" },
    { professor: "الأستاذ سيد احمد", course: "تسيير و اقتصاد", day: "الاثنين", time: "9:00 - 10:00", location: "غير محدد" },
    
    // ------------------- من ملف oth.html -------------------
    // علوم اسلامية
    { professor: "الأستاذة عاشورة", course: "علوم اسلامية", day: "الاربعاء", time: "10:00 - 11:00", location: "غير محدد" },
    { professor: "الأستاذة هوارية", course: "علوم اسلامية", day: "الثلاتاء", time: "10:00 - 11:00", location: "غير محدد" },
    { professor: "الأستاذ بن عبد الله فتحي", course: "علوم اسلامية", day: "الاربعاء", time: "10:00 - 11:00", location: "غير محدد" },
    // علوم اجتماعية
    { professor: "الأستاذة عدالية مليكة", course: "علوم اجتماعية", day: "الخميس", time: "10:00 - 11:00", location: "غير محدد" },
    { professor: "الأستاذ منور محمد", course: "علوم اجتماعية", day: "الخميس", time: "9:00 - 10:00", location: "غير محدد" },
    { professor: "الأستاذة حسني فراح", course: "علوم اجتماعية", day: "الاثنين", time: "10:00 - 11:00", location: "غير محدد" },
    { professor: "الأستاذة بن مريم نوالي", course: "علوم اجتماعية", day: "الاثنين", time: "10:0 - 11:0", location: "غير محدد" },
    { professor: "بن فرحات دهبية", course: "علوم اجتماعية", day: "الاربعاء", time: "10:00 - 11:00", location: "غير محدد" },
    
    // ------------------- من ملف arab.html -------------------
    // لغة عربية
    { professor: "الأستاذة طاوس", course: "لغة عربية", day: "الثلاثاء", time: "11:00 - 12:00", location: "غير محدد" },
    { professor: "الأستاذة بلعباس وردية", course: "لغة عربية", day: "الاحد", time: "9:00 - 10:00", location: "غير محدد" },
    { professor: "الأستاذ بن براهيم صفيان", course: "لغة عربية", day: "الاحد", time: "10:00 - 11:00", location: "غير محدد" },
    { professor: "الأستاذة رهواني حكيمة", course: "لغة عربية", day: "الاحد", time: "10:00 - 11:00", location: "غير محدد" },
    { professor: "الأستاذة حمان زهرة", course: "لغة عربية", day: "الخميس", time: "10:00 - 11:00", location: "غير محدد" },
    { professor: "الأستاذ بن احمد", course: "لغة عربية", day: "ثلاتاء", time: "11:00 - 12:00", location: "غير محدد" },
    // لغة فرنسية
    { professor: "الأستاذة حمان كهينة", course: "لغة فرنسية", day: "الاثنين", time: "10:00 - 11:00", location: "غير محدد" },
    { professor: "الأستاذة حتو وداد فادية", course: "لغة فرنسية", day: "الاحد", time: "10:00 - 11:00", location: "غير محدد" },
    { professor: "الأستاذة بو سعيدا اكرام", course: "لغة فرنسية", day: "الاحد", time: "9:00 - 10:00", location: "غير محدد" },
    { professor: "الأستاذة شاهي احلام", course: "لغة فرنسية", day: "الخميس", time: "14:30 - 15:30", location: "غير محدد" },
    { professor: "", course: "لغة فرنسية", day: "الاثنين", time: "9:00 - 10:00", location: "غير محدد" }, // أستاذ غير مسمى
    // لغة انجليزية
    { professor: "الأستاذة سيمو حياة", course: "لغة انجليزية", day: "الاحد", time: "13:30 - 14:30", location: "غير محدد" },
    { professor: "الأستاذة فاسي زهية", course: "لغة انجليزية", day: "الأربعاء", time: "9:00 - 10:00", location: "غير محدد" },
    { professor: "الأستاذة بن يحي هاجر", course: "لغة انجليزية", day: "الاثنين", time: "9:00 - 10:00", location: "غير محدد" },
    { professor: "الأستاذة حمادي زينب", course: "لغة انجليزية", day: "الاثنين", time: "10:00 - 11:00", location: "غير محدد" },
    { professor: "الأستاذة صحراوي شيماء", course: "لغة انجليزية", day: "الأربعاء", time: "9:00 - 10:00", location: "غير محدد" },
    { professor: "الأستاذة كباش اميرة", course: "لغة انجليزية", day: "الاحد", time: "9:00 - 10:00", location: "غير محدد" },
    // لغة اسبانية
    { professor: "الأستاذة اندلوسمي فتيحة", course: "لغة اسبانية", day: "الاثنين", time: "9:00 - 10:00", location: "غير محدد" },
];

const searchInput = document.getElementById('searchInput');
const scheduleBody = document.getElementById('scheduleBody');
const noResultsMessage = document.getElementById('noResults');
// تعريف المتغير الجديد لقسم الجدول بالكامل
const receptionScheduleSection = document.querySelector('.reception-schedule'); 

// ################### دالة البحث المعدّلة ###################
function filterSchedule() {
    // 1. نحصل على النص المدخل ونقوم بالتنظيف
    const searchTerm = searchInput.value.trim().toLowerCase();
    
    // 2. نمسح المحتوى الحالي للجدول الرئيسي
    scheduleBody.innerHTML = ''; 

    // 3. الشرط الأول: إذا كان مربع البحث فارغاً
    if (searchTerm.length === 0) {
        receptionScheduleSection.classList.add('hidden'); // إخفاء القسم بالكامل
        noResultsMessage.classList.add('hidden');
        return; 
    }

    // 4. تصفية البيانات
    const filteredSchedules = allSchedules.filter(item => {
        const professorMatch = item.professor.toLowerCase().includes(searchTerm);
        const courseMatch = item.course.toLowerCase().includes(searchTerm);
        return professorMatch || courseMatch;
    });

    // 5. التحكم في إظهار النتائج أو رسالة "لا يوجد نتائج"
    if (filteredSchedules.length > 0) {
        // إظهار القسم وعرض النتائج
        receptionScheduleSection.classList.remove('hidden'); 
        filteredSchedules.forEach(item => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${item.professor || 'غير مسمى'}</td>
                <td>${item.course}</td>
                <td>${item.day}</td>
                <td>${item.time}</td>
                <td>${item.location}</td>
            `;
            scheduleBody.appendChild(row);
        });
        noResultsMessage.classList.add('hidden'); 
    } else {
        // إظهار القسم لعرض رسالة عدم وجود نتائج
        receptionScheduleSection.classList.remove('hidden'); 
        noResultsMessage.classList.remove('hidden');
    }
}

// ربط دالة البحث بحدث الإدخال في مربع البحث
searchInput.addEventListener('input', filterSchedule);

// عرض الجدول الأولي عند تحميل الصفحة (يتم إخفاؤه مباشرة بسبب الشرط الأول في الدالة)
filterSchedule(); 

// ################### دوال عرض الجدول الخاص بالمادة (دون تعديل) ###################
const courseScheduleDetails = document.getElementById('courseScheduleDetails');
const specificScheduleBody = document.getElementById('specificScheduleBody');
const courseTitle = document.getElementById('courseTitle');
const courseNamePlaceholder = document.getElementById('courseNamePlaceholder');

// دالة لعرض جدول استقبال خاص بمادة معينة (يتم استدعاؤها من زر المادة)
function showCourseSchedule(courseName) {
    courseTitle.textContent = `جدول استقبال أساتذة مادة ${courseName}`;
    courseNamePlaceholder.textContent = courseName;
    
    // إخفاء جدول البحث عند عرض جدول المادة لعدم التداخل
    receptionScheduleSection.classList.add('hidden'); 

    const specificSchedules = allSchedules.filter(item => item.course === courseName);

    specificScheduleBody.innerHTML = '';
    
    if (specificSchedules.length > 0) {
        specificSchedules.forEach(item => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${item.professor || 'غير مسمى'}</td>
                <td>${item.day}</td>
                <td>${item.time}</td>
                <td>${item.location}</td>
            `;
            specificScheduleBody.appendChild(row);
        });
    } else {
        specificScheduleBody.innerHTML = '<tr><td colspan="4">لم يتم تحديد أوقات استقبال لهذه المادة بعد.</td></tr>';
    }

    courseScheduleDetails.classList.remove('hidden');
    courseScheduleDetails.scrollIntoView({ behavior: 'smooth' });
}

// دالة لإخفاء جدول استقبال المادة
function hideCourseSchedule() {
    courseScheduleDetails.classList.add('hidden');
}









// 1. تحديد زر الهامبرغر وحاوية الروابط
const toggleButton = document.querySelector('.toggle-button');
const navbarLinks = document.querySelector('.navbar-links');

// 2. الاستماع للنقرة على زر الهامبرغر
toggleButton.addEventListener('click', () => {
    // تبديل الكلاس 'active' على حاوية الروابط (لفتح/إغلاق القائمة)
    navbarLinks.classList.toggle('active');
    
    // **الجزء الأهم:** تبديل الكلاس 'active' على زر الهامبرغر (لتحويله إلى X)
    toggleButton.classList.toggle('active'); 
});