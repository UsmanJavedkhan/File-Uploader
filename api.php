<?php
if(isset($_FILES['file'])) {
    $file_name = $_FILES['file']['name'];
    $tmp_name = $_FILES['file']['tmp_name'];
    $file_up_name = time() . '_' . $file_name;
    // Ensure the "files" directory exists before uploading
    if(!is_dir("files")){
        mkdir("files");
    }
    // Move uploaded file to "files" directory
    if(move_uploaded_file($tmp_name, "files/" . $file_up_name)){
        echo "File uploaded successfully!";
    } else {
        echo "Failed to upload file.";
    }
}
?>
