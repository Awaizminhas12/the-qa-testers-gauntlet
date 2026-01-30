let counter1Value = 0;
let counter2Value = 0;
let counter3Value = 0;

function startTest() {
    const startBtn = document.getElementById('start-test-btn');
    const progressContainer = document.getElementById('progress-container');
    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');
    const downloadBtn = document.getElementById('download-results-btn');

    startBtn.disabled = true;
    progressContainer.classList.remove('hidden');

    let progress = 0;
    const duration = 5000;
    const interval = 50;
    const increment = (interval / duration) * 100;

    const progressInterval = setInterval(() => {
        progress += increment;

        if (progress >= 100) {
            progress = 100;
            clearInterval(progressInterval);
            progressFill.style.width = '100%';
            progressText.textContent = '100%';

            setTimeout(() => {
                downloadBtn.classList.remove('hidden');
            }, 300);
        } else {
            progressFill.style.width = progress + '%';
            progressText.textContent = Math.floor(progress) + '%';
        }
    }, interval);
}

function updateCounter1(delta) {
    counter1Value += delta;
    document.getElementById('counter1-display').textContent = counter1Value;
}

function updateCounter2(delta) {
    counter2Value += delta;

    if (counter2Value >= 10) {
        counter2Value = 0;
    } else if (counter2Value < 0) {
        counter2Value = 0;
    }

    document.getElementById('counter2-display').textContent = counter2Value;
}

function updateCounter3(delta) {
    counter3Value += delta;
    document.getElementById('counter3-display').textContent = counter3Value;
    document.getElementById('counter3-hidden').value = counter3Value;
}

function addDynamicElement() {
    const container = document.getElementById('dynamic-container');
    const elementCount = container.children.length + 1;
    const timestamp = new Date().toLocaleTimeString();

    const element = document.createElement('div');
    element.className = 'dynamic-element';
    element.id = `dynamic-element-${elementCount}`;
    element.setAttribute('data-testid', `dynamic-element-${elementCount}`);
    element.setAttribute('data-element-id', `DYN-${elementCount}`);
    element.setAttribute('data-timestamp', timestamp);

    element.innerHTML = `
        <span>Dynamic Element #${elementCount} - Created at ${timestamp}</span>
        <button class="btn-logs" onclick="removeDynamicElement('dynamic-element-${elementCount}')">Remove</button>
    `;

    container.appendChild(element);
}

function removeDynamicElement(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.remove();
    }
}

function clearDynamicElements() {
    const container = document.getElementById('dynamic-container');
    container.innerHTML = '';
}

function initializeShadowDOM() {
    const shadowHost = document.getElementById('shadow-host');
    const shadowRoot = shadowHost.attachShadow({ mode: 'open' });

    shadowRoot.innerHTML = `
        <style>
            .shadow-box {
                padding: 2rem;
                background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
                border-radius: 10px;
                color: white;
                font-size: 1.2rem;
                line-height: 1.8;
                border: 3px solid #e5e7eb;
            }
            .shadow-box h3 {
                color: white;
                margin-bottom: 1rem;
            }
            .shadow-content {
                font-family: 'Courier New', monospace;
                background: rgba(0, 0, 0, 0.2);
                padding: 1rem;
                border-radius: 6px;
                margin-top: 1rem;
            }
        </style>
        <div class="shadow-box">
            <h3 id="shadow-title" data-testid="shadow-title">Hidden in Shadow DOM</h3>
            <p id="shadow-description" data-testid="shadow-description">
                This content is encapsulated within a Shadow DOM.
                Standard DOM queries won't find these elements!
            </p>
            <div class="shadow-content" id="shadow-secret" data-testid="shadow-secret" data-secret-id="SHADOW-X9K2L">
                Secret ID: SHADOW-X9K2L
            </div>
        </div>
    `;
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('start-test-btn').addEventListener('click', startTest);

    document.getElementById('counter1-inc').addEventListener('click', () => updateCounter1(1));
    document.getElementById('counter1-dec').addEventListener('click', () => updateCounter1(-1));

    document.getElementById('counter2-inc').addEventListener('click', () => updateCounter2(1));
    document.getElementById('counter2-dec').addEventListener('click', () => updateCounter2(-1));

    document.getElementById('counter3-inc').addEventListener('click', () => updateCounter3(1));
    document.getElementById('counter3-dec').addEventListener('click', () => updateCounter3(-1));

    document.getElementById('add-element-btn').addEventListener('click', addDynamicElement);
    document.getElementById('clear-elements-btn').addEventListener('click', clearDynamicElements);

    initializeShadowDOM();
});
