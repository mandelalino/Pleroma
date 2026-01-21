document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('pleromaForm');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button');
        
        // محاكاة عملية إرسال احترافية
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري التحقق من المعايير...';
        btn.disabled = true;

        setTimeout(() => {
            alert("تم استقبال بياناتك بنجاح. سنقوم بمعالجتها وفقاً لميثاق Pleroma الأخلاقي والشفافية التامة.");
            form.reset();
            btn.innerHTML = 'إرسال التقرير للمراجعة';
            btn.disabled = false;
        }, 2500);
    });
});