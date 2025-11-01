const popupOverlay = document.createElement('div');
popupOverlay.id = 'popupOverlay';
popupOverlay.style.display = 'none';
popupOverlay.style.position = 'fixed';
popupOverlay.style.top = '0';
popupOverlay.style.left = '0';
popupOverlay.style.width = '100%';
popupOverlay.style.height = '100%';
popupOverlay.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
popupOverlay.style.zIndex = '1000';
popupOverlay.style.justifyContent = 'center';
popupOverlay.style.alignItems = 'center';

const popupContent = document.createElement('div');
popupContent.id = 'popupContent';
popupContent.style.backgroundColor = 'white';
popupContent.style.padding = '20px';
popupContent.style.borderRadius = '8px';
popupContent.style.maxWidth = '500px';
popupContent.style.width = '80%';
popupContent.style.position = 'relative';

const exitButton = document.createElement('button');
exitButton.id = 'exitButton';
exitButton.innerText = 'Exit';
exitButton.style.position = 'absolute';
exitButton.style.top = '10px';
exitButton.style.right = '10px';

popupContent.appendChild(exitButton);
popupOverlay.appendChild(popupContent);
document.body.appendChild(popupOverlay);

function showPopup(content) {
    popupContent.innerHTML = content;
    popupContent.appendChild(exitButton);
    popupOverlay.style.display = 'flex';
}

function hidePopup() {
    popupOverlay.style.display = 'none';
}

exitButton.addEventListener('click', hidePopup);
popupOverlay.addEventListener('click', (event) => {
    if (event.target === popupOverlay) {
        hidePopup();
    }
});

export { showPopup };