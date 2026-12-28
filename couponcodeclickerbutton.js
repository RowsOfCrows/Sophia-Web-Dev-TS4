document.addEventListener("DOMContentLoaded", function () {

    const countdisplay = document.getElementById('display-clicked-number');
    const clickerbutton = document.getElementById('click-button');
    const resetbutton = document.getElementById('reset-button');
    const couponcodedisplay = document.getElementById('coupon-code');
    const winningclicks = 30;

    let count = Number(localStorage.getItem('clickCount')) || 0;
    countdisplay.textContent = count;

    function updateDisplayCode() {
        couponcodedisplay.hidden = count < winningclicks;
    }

    updateDisplayCode();


    clickerbutton.addEventListener('click', () => {
        count++;
        countdisplay.textContent = count;
        localStorage.setItem('clickCount', count);
        updateDisplayCode();
    });

    resetbutton.addEventListener('click', () => {
        count = 0;
        countdisplay.textContent = count;
        localStorage.setItem('clickCount', 0);
        updateDisplayCode();
    });
});