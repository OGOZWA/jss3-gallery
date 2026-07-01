// Register Element Hooks
const imageLoader = document.getElementById('imageLoader');
const galleryGrid = document.getElementById('galleryGrid');

// Event Listener for File Input/Upload Interaction
imageLoader.addEventListener('change', handleUpload);

function handleUpload(event) {
    const file = event.target.files[0];
    
    // Safety check if user cancels window
    if (!file) return;

    const reader = new FileReader();

    // Triggered when file reading finishes successfully
    reader.onload = function(e) {
        const imageSrc = e.target.result;

        // Generate DOM Wrapper Structure
        const itemDiv = document.createElement('div');
        itemDiv.classList.add('gallery-item');

        // Create image element node
        const img = document.createElement('img');
        img.src = imageSrc;
        img.alt = "Uploaded Wallpaper";

        // Create action button down-link
        const button = document.createElement('button');
        button.classList.add('download-btn');
        button.innerText = 'Download';
        
        // Connect download handler passing local binary data strings
        button.addEventListener('click', () => {
            downloadImage(imageSrc, 'uploaded-wallpaper.jpg');
        });

        // Assemble pieces together into target parent container
        itemDiv.appendChild(img);
        itemDiv.appendChild(button);
        galleryGrid.insertBefore(itemDiv, galleryGrid.firstChild);
    };

    // Convert file object to data URL string
    reader.readAsDataURL(file);
}

// Global programmatic download helper engine
function downloadImage(url, filename) {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}