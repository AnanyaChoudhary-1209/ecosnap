// ── Preview & Drag-and-Drop ──

const dropZone = document.getElementById('dropZone');
const imageInput = document.getElementById('imageInput');
const preview = document.getElementById('preview');
const previewWrapper = document.getElementById('previewWrapper');
const uploadPlaceholder = document.getElementById('uploadPlaceholder');

function previewImage() {
  const file = imageInput.files[0];
  if (!file) return;
  showPreview(file);
}

function showPreview(file) {
  const reader = new FileReader();

  reader.onload = function (e) {
    preview.src = e.target.result;
    previewWrapper.classList.add('show');
    uploadPlaceholder.style.display = 'none';
    hideResult();
  };

  reader.readAsDataURL(file);
}

function removeImage(e) {
  e.stopPropagation();
  e.preventDefault();

  imageInput.value = '';
  preview.src = '';
  previewWrapper.classList.remove('show');
  uploadPlaceholder.style.display = '';
  hideResult();
}

// ── Drag and drop ──

dropZone.addEventListener('dragover', function (e) {
  e.preventDefault();
  dropZone.classList.add('drag-over');
});

dropZone.addEventListener('dragleave', function () {
  dropZone.classList.remove('drag-over');
});

dropZone.addEventListener('drop', function (e) {
  e.preventDefault();
  dropZone.classList.remove('drag-over');

  const file = e.dataTransfer.files[0];

  if (file && file.type.startsWith('image/')) {
    const dt = new DataTransfer();
    dt.items.add(file);
    imageInput.files = dt.files;
    showPreview(file);
  }
});

// ── Analysis ──

function analyzeImage() {
  const resultEl = document.getElementById('result');
  const btn = document.getElementById('analyzeBtn');
  const wasteType = document.getElementById('wasteType').value;

  if (!imageInput.files || !imageInput.files[0]) {
    shakeElement(dropZone);
    return;
  }

  if (!wasteType) {
    alert("Please select waste type first");
    return;
  }

  btn.classList.add('loading');
  hideResult();

  setTimeout(function () {
    let outcome;

    if (
      wasteType === 'bottle' ||
      wasteType === 'paper' ||
      wasteType === 'glass'
    ) {
      outcome = {
        type: 'recyclable',
        emoji: '♻️',
        label: 'Recyclable',
        item: wasteType
      };
    } else {
      outcome = {
        type: 'non-recyclable',
        emoji: '🗑️',
        label: 'Non-Recyclable',
        item: wasteType
      };
    }

    resultEl.className = 'result-card show ' + outcome.type;

    resultEl.innerHTML =
      '<div class="result-inner">' +
        '<span class="result-emoji">' + outcome.emoji + '</span>' +
        '<div class="result-text">' +
          '<div class="result-label">' + outcome.label + '</div>' +
          '<div class="result-item">' + formatWasteName(outcome.item) + '</div>' +
        '</div>' +
      '</div>';

    btn.classList.remove('loading');
  }, 1200);
}

function formatWasteName(type) {
  const names = {
    bottle: 'Plastic Bottle',
    paper: 'Paper / Cardboard',
    wrapper: 'Food Wrapper',
    tissue: 'Used Tissue',
    glass: 'Glass Jar'
  };

  return names[type] || type;
}

function hideResult() {
  const resultEl = document.getElementById('result');
  resultEl.className = 'result-card';
  resultEl.innerHTML = '';
}

function shakeElement(el) {
  el.style.animation = 'none';
  el.offsetHeight;
  el.style.animation = 'shake 0.5s ease';

  setTimeout(function () {
    el.style.animation = '';
  }, 500);
}

// ── Shake animation ──

const shakeStyle = document.createElement('style');

shakeStyle.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20% { transform: translateX(-8px); }
    40% { transform: translateX(8px); }
    60% { transform: translateX(-6px); }
    80% { transform: translateX(6px); }
  }
`;

document.head.appendChild(shakeStyle);