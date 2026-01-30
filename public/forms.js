function generateUUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

function updateCharacterCount() {
    const bioTextarea = document.getElementById('bio');
    const charCountSpan = document.getElementById('char-count');
    charCountSpan.textContent = bioTextarea.value.length;
}

function updateExperienceValue() {
    const experienceRange = document.getElementById('experience-level');
    const experienceValue = document.getElementById('experience-value');
    experienceValue.textContent = experienceRange.value;
}

function checkFormValidity() {
    const checkboxes = document.querySelectorAll('input[name="notifications"]:checked');
    const submitBtn = document.getElementById('submit-btn');

    if (checkboxes.length >= 3) {
        submitBtn.disabled = false;
    } else {
        submitBtn.disabled = true;
    }
}

function handleFormSubmit(e) {
    e.preventDefault();

    const form = document.getElementById('user-profile-form');
    const successMessage = document.getElementById('success-message');
    const profileUUID = document.getElementById('profile-uuid');

    const uuid = generateUUID();
    profileUUID.textContent = uuid;

    form.classList.add('hidden');
    successMessage.classList.remove('hidden');
}

document.addEventListener('DOMContentLoaded', () => {
    const bioTextarea = document.getElementById('bio');
    bioTextarea.addEventListener('input', updateCharacterCount);

    const experienceRange = document.getElementById('experience-level');
    experienceRange.addEventListener('input', updateExperienceValue);

    const checkboxes = document.querySelectorAll('input[name="notifications"]');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', checkFormValidity);
    });

    const form = document.getElementById('user-profile-form');
    form.addEventListener('submit', handleFormSubmit);
});
