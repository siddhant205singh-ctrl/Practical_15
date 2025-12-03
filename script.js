document.addEventListener('DOMContentLoaded',function(){
    const form = document.getElementById('bookingForm');
    const msg = document.getElementById('bookingMessage');
    const year = document.getElementById('year');
    if(year) year.textContent = new Date().getFullYear();

    if(!form) return;
    form.addEventListener('submit', function(e){
        e.preventDefault();
        msg.textContent = '';
        const data = new FormData(form);
        const name = data.get('name').trim();
        const email = data.get('email').trim();
        const service = data.get('service');
        const date = data.get('date');
        const time = data.get('time');

        if(!name || !email || !service || !date || !time){
            msg.style.color = 'crimson';
            msg.textContent = 'Please fill in all required fields.';
            return;
        }

        // Simulate sending request (replace with real API integration later)
        msg.style.color = 'green';
        msg.textContent = 'Thanks, ' + name + '! Your booking request for ' + service + ' on ' + date + ' at ' + time + ' has been received. We will contact you via ' + email + ' to confirm.';
        form.reset();
        setTimeout(()=>{ msg.textContent = ''; }, 12000);
    });
});
