document.addEventListener('DOMContentLoaded', () => {
    
    const uploadState = document.getElementById('initial-state');
    const fileInput = document.getElementById('file-input');
    
    const previewState = document.getElementById('preview-state');
    const imagePreview = document.getElementById('image-preview');
    
    const loadingState = document.getElementById('loading-state');
    const imageScanning = document.getElementById('image-scanning');
    
    const resultContainer = document.getElementById('result-container');
    const diagnosisBox = document.getElementById('diagnosis-box');
    const statusIcon = document.getElementById('status-icon');
    const diagnosisText = document.getElementById('diagnosis-text');
    const confidencePercentage = document.getElementById('confidence-percentage');
    const progressFill = document.getElementById('progress-fill');
    
    const btnCancel = document.getElementById('btn-cancel');
    const btnAnalyze = document.getElementById('btn-analyze');
    const btnCloseResult = document.getElementById('btn-close-result');

    let currentFile = null;

    // --- Drag and Drop Handling ---
    uploadState.addEventListener('click', () => fileInput.click());

    uploadState.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadState.classList.add('drag-over');
    });

    uploadState.addEventListener('dragleave', () => {
        uploadState.classList.remove('drag-over');
    });

    uploadState.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadState.classList.remove('drag-over');
        if (e.dataTransfer.files.length) {
            handleFile(e.dataTransfer.files[0]);
        }
    });

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length) {
            handleFile(e.target.files[0]);
        }
    });

    function handleFile(file) {
        if (!file.type.startsWith('image/')) {
            alert('Please upload a valid image file (JPEG, PNG).');
            return;
        }

        currentFile = file;
        const reader = new FileReader();
        
        reader.onload = (e) => {
            imagePreview.src = e.target.result;
            imageScanning.src = e.target.result;
            
            // Switch UI state
            uploadState.classList.add('hidden');
            previewState.classList.remove('hidden');
            resultContainer.classList.add('hidden');
        };
        
        reader.readAsDataURL(file);
    }

    // --- Actions ---
    btnCancel.addEventListener('click', () => {
        currentFile = null;
        fileInput.value = "";
        previewState.classList.add('hidden');
        uploadState.classList.remove('hidden');
        resultContainer.classList.add('hidden');
    });

    btnAnalyze.addEventListener('click', async () => {
        if (!currentFile) return;

        // Switch to Loading State
        previewState.classList.add('hidden');
        loadingState.classList.remove('hidden');

        // Form Data
        const formData = new FormData();
        formData.append('file', currentFile);

        try {
            const response = await fetch('/predict', {
                method: 'POST',
                body: formData
            });

            if (!response.ok) {
                throw new Error('Server returned an error');
            }

            const data = await response.json();
            
            // Artificial delay to show cool scanning animation
            setTimeout(() => {
                showResults(data);
            }, 1800);

        } catch (error) {
            console.error('Error during prediction:', error);
            alert('An error occurred during analysis. Make sure the backend server is running.');
            loadingState.classList.add('hidden');
            previewState.classList.remove('hidden');
        }
    });

    btnCloseResult.addEventListener('click', () => {
        resultContainer.classList.add('hidden');
        previewState.classList.remove('hidden');
        progressFill.style.width = '0%';
    });

    // --- Display Results ---
    function showResults(data) {
        loadingState.classList.add('hidden');
        uploadState.classList.add('hidden');
        resultContainer.classList.remove('hidden');

        const isTumor = data.has_tumor;
        const conf = (data.confidence * 100).toFixed(2);

        // Reset classes
        diagnosisBox.className = 'diagnosis-box';
        resultContainer.classList.remove('danger', 'success');

        if (isTumor) {
            diagnosisBox.classList.add('danger');
            resultContainer.classList.add('danger');
            statusIcon.className = 'fa-solid fa-triangle-exclamation status-icon';
            diagnosisText.innerText = 'Tumor Detected';
        } else {
            diagnosisBox.classList.add('success');
            resultContainer.classList.add('success');
            statusIcon.className = 'fa-solid fa-shield-check status-icon';
            diagnosisText.innerText = 'No Tumor Detected';
        }

        confidencePercentage.innerText = `${conf}%`;
        
        // Trigger reflow for animation
        setTimeout(() => {
            progressFill.style.width = `${conf}%`;
        }, 100);
    }
});
