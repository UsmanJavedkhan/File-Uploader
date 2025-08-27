const form = document.querySelector("form"),
fileInput = form.querySelector(".file-input"),
progressArea = document.querySelector(".progress-area"),
uploadedArea = document.querySelector(".uploaded-area");

form.addEventListener("click", () => {
    fileInput.click();
});
fileInput.onchange = ({ target }) => {
    let file = target.files[0];
    if (file) {
        let filename = file.name;
        if (filename.length >= 12) {
            let splitName = filename.split('.');
            filename = splitName[0].substring(0, 12) + "... ." + splitName[1];
        }
        uploadFile(filename, file);
    }
};

form.addEventListener("dragover", (event) => {
    event.preventDefault();
    form.classList.add("active"); 
});

form.addEventListener("dragleave", () => {
    form.classList.remove("active"); // Remove visual feedback when dragging leaves the form
});

form.addEventListener("drop", (event) => {
    event.preventDefault();
    form.classList.remove("active");
    
    let file = event.dataTransfer.files[0];
    if (file) {
        let filename = file.name;
        if (filename.length >= 12) {
            let splitName = filename.split('.');
            filename = splitName[0].substring(0, 12) + "... ." + splitName[1];
        }
        uploadFile(filename, file);
    }
});

function uploadFile(name, file) {
    let xhr = new XMLHttpRequest();
    xhr.open("POST", "fileuploader/api.php");

    xhr.upload.addEventListener("progress", ({ loaded, total }) => {
        let fileLoaded = Math.floor((loaded / total) * 100);
        let fileTotal = Math.floor(total / 1000); // in KB
        let fileSize = (fileTotal < 1024) ? fileTotal + " KB" : (total / (1024 * 1024)).toFixed(2) + " MB";
        
        let progressHTML = `
        <li class="row">
            <i class="fas fa-file-alt"></i>
            <div class="content">
                <div class="details">
                    <span class="name">${name} Uploading</span>
                    <span class="percent">${fileLoaded}%</span>
                </div>
                <div class="progress-bar">
                    <div class="progress" style="width: ${fileLoaded}%"></div>
                </div>
            </div>
        </li>`;

        progressArea.innerHTML = progressHTML;

        if (loaded == total) {
            progressArea.innerHTML = "";
            let uploadedHTML = `
            <li class="row">
                <div class="content">
                    <i class="fas fa-file-alt"></i>
                    <div class="details">
                        <span class="name">${name}</span>
                        <span class="size">${fileSize}</span>
                    </div>
                </div>
                <i class="fas fa-check"></i>
            </li>`;
            uploadedArea.insertAdjacentHTML("afterbegin", uploadedHTML);
        }
    });

    let formData = new FormData();
    formData.append("file", file);
    xhr.send(formData);
}
