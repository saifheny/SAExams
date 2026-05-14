import { auth, onAuthStateChanged, signOut, db, ref, get } from './firebase-config.js';

document.addEventListener('DOMContentLoaded', () => {
    const welcomeTitle = document.getElementById('welcome-title');
    const btnEnterExam = document.getElementById('btn-enter-exam');
    const examCodeInput = document.getElementById('exam-code-input');

    let studentName = localStorage.getItem('studentName');
    
    if (studentName) {
        setStudentUI(studentName);
    }

    onAuthStateChanged(auth, async (user) => {
        if (user) {
            try {
                const userSnap = await get(ref(db, 'users/' + user.uid));
                if (userSnap.exists()) {
                    const userData = userSnap.val();
                    if (userData.role !== 'student') {
                        window.location.replace('index.html');
                        return;
                    }
                    studentName = userData.name || 'طالب';
                    localStorage.setItem('studentId', user.uid);
                    localStorage.setItem('studentName', studentName);
                    setStudentUI(studentName);
                } else {
                    window.location.replace('index.html');
                }
            } catch (err) {
                console.error('Error verifying student:', err);
            }
        } else {
            window.location.replace('index.html');
        }
    });

    const accountBtn = document.getElementById('account-btn');
    const accountDropdown = document.getElementById('account-dropdown');
    
    if (accountBtn && accountDropdown) {
        accountBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            accountDropdown.classList.toggle('show');
        });

        document.addEventListener('click', function(e) {
            if (!accountDropdown.contains(e.target) && e.target !== accountBtn) {
                accountDropdown.classList.remove('show');
            }
        });

        document.getElementById('btn-logout').addEventListener('click', function() {
            accountDropdown.classList.remove('show');
            showConfirmModal('تسجيل الخروج', 'هل أنت متأكد من رغبتك في تسجيل الخروج من حسابك؟', function() {
                signOut(auth).then(() => {
                    localStorage.clear();
                    window.location.replace('index.html');
                });
            });
        });

        document.getElementById('btn-edit-name').addEventListener('click', function() {
            accountDropdown.classList.remove('show');
            showConfirmModal('تعديل الاسم', 'هل تريد الانتقال لصفحة التسجيل لتعديل اسمك؟', function() {
                window.location.href = 'index.html?action=edit_name';
            });
        });

        document.getElementById('btn-delete-account').addEventListener('click', function() {
            accountDropdown.classList.remove('show');
            showConfirmModal('حذف الحساب', 'هل أنت متأكد من حذف الحساب نهائياً؟ هذا الإجراء لا يمكن التراجع عنه.', async function() {
                try {
                    if (auth.currentUser) {
                        // Assuming you want to delete user node from RTDB
                        import('./firebase-config.js').then(async ({ remove }) => {
                            await remove(ref(db, 'users/' + auth.currentUser.uid));
                            await auth.currentUser.delete();
                            localStorage.clear();
                            window.location.replace('index.html');
                        });
                    }
                } catch(e) {
                    console.error(e);
                    alert('حدث خطأ أثناء محاولة حذف الحساب. قد تحتاج لتسجيل الدخول مرة أخرى.');
                }
            });
        });
    }

    btnEnterExam.addEventListener('click', () => {
        const code = examCodeInput.value.trim().toUpperCase();
        if (!code) {
            alert('يرجى إدخال كود الامتحان');
            return;
        }
        window.location.href = `exam.html?id=${code}#${code}`;
    });

    function setStudentUI(name) {
        const nameLabel = document.getElementById('dropdown-user-name');
        if (nameLabel) nameLabel.textContent = name;
        if (welcomeTitle) welcomeTitle.textContent = `مرحباً بك يا ${name}!`;
    }

    function showConfirmModal(title, msg, onConfirm) {
        var modal = document.getElementById('modal-confirm');
        if (!modal) return;
        var okBtn = document.getElementById('btn-confirm-ok');
        var cancelBtn = document.getElementById('btn-confirm-cancel');
        var closeBtn = document.getElementById('modal-confirm-x');

        document.getElementById('modal-confirm-title').textContent = title;
        document.getElementById('modal-confirm-msg').textContent = msg;

        modal.style.display = 'flex';

        var close = function() {
            modal.style.display = 'none';
            okBtn.removeEventListener('click', okHandler);
            cancelBtn.removeEventListener('click', close);
            closeBtn.removeEventListener('click', close);
        };

        var okHandler = function() {
            close();
            if (onConfirm) onConfirm();
        };

        okBtn.addEventListener('click', okHandler);
        cancelBtn.addEventListener('click', close);
        closeBtn.addEventListener('click', close);
    }
});
