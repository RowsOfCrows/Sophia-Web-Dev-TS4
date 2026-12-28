document.addEventListener("DOMContentLoaded", function () {

    // helper functions from 4.3.2
    function showError(inputId, message) {
        const input = document.querySelector('#' + inputId);
        const errorSpan = document.querySelector('#' + inputId + '-error');

        input.classList.add('input-error');
        errorSpan.textContent = message;
    }

    function clearError(inputId) {
        const input = document.querySelector('#' + inputId);
        const errorSpan = document.querySelector('#' + inputId + '-error');

        input.classList.remove('input-error');
        errorSpan.textContent = '';
    }

    function isValidEmail(email) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailPattern.test(email);
    }



    const form = document.querySelector('#contact-form');


    form.addEventListener('submit', function (event) {

        event.preventDefault();

        clearError('requesttype');
        clearError('name');
        clearError('email');
        clearError('details');

        let isValid = true;

        const requestType = document.querySelector('#requesttype').value;
        if (requestType.trim() === '') {
            showError('requesttype', 'Please select a request type');
            isValid = false;
        }

        const name = document.querySelector('#name').value;
        if (name.trim() === '') {
            showError('name', 'Name is required');
            isValid = false;
        }

        const email = document.querySelector('#email').value;
        if (email.trim() === '') {
            showError('email', 'Email is required');
            isValid = false;
        } else if (!isValidEmail(email)) {
            showError('email', 'Please enter a valid email address');
            isValid = false;
        }


        if (isValid) {
            form.submit();
        }
    });


});