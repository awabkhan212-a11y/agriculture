/**
 * UI Orchestrator for the Agriculture Disease Detection Agent
 */

const diagnosisForm = document.getElementById('diagnosis-form');
const cropSelect = document.getElementById('crop-type');
const resultsSection = document.getElementById('results-section');
const loadingOverlay = document.getElementById('loading-overlay');
const resetBtn = document.getElementById('reset-app');

// Result Text Elements
const diagnosisText = document.getElementById('diagnosis-text');
const treatmentText = document.getElementById('treatment-text');
const actionText = document.getElementById('action-text');
const insightText = document.getElementById('insight-text');

/**
 * Handle form submission
 */
diagnosisForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // 1. Collect Input
    const selectedCrop = cropSelect.value;
    const selectedSymptoms = Array.from(document.querySelectorAll('input[name="symptom"]:checked'))
        .map(cb => cb.value);

    if (selectedSymptoms.length === 0) {
        alert("Please select at least one symptom.");
        return;
    }

    // 2. Show Loading
    setLoading(true);

    try {
        // 3. Process through Agent System
        const results = await window.AgriAgent.analyze(selectedCrop, selectedSymptoms);

        // 4. Update UI with results
        displayResults(results);

    } catch (error) {
        console.error("Analysis Error:", error);
        alert("An error occurred during analysis: " + error.message);
    } finally {
        setLoading(false);
    }
});

/**
 * Displays the agent results in the cards
 */
function displayResults(data) {
    diagnosisText.textContent = data.diagnosis;
    treatmentText.textContent = data.treatment;
    actionText.textContent = data.action;
    insightText.textContent = data.insight;

    resultsSection.classList.remove('hidden');
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

/**
 * Toggle loading overlay
 */
function setLoading(isLoading) {
    loadingOverlay.classList.toggle('hidden', !isLoading);
}

/**
 * Reset the application state
 */
resetBtn.addEventListener('click', () => {
    diagnosisForm.reset();
    resultsSection.classList.add('hidden');
    localStorage.removeItem('last_diagnosis');
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

/**
 * Check for previous diagnosis on load
 */
window.addEventListener('load', () => {
    const saved = localStorage.getItem('last_diagnosis');
    if (saved) {
        const data = JSON.parse(saved);
        // Pre-fill if possible, or just show last result
        displayResults(data);
    }
});
