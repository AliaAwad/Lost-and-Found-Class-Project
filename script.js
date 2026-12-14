

/* =========================================

   FINDIT - LOST & FOUND

   JavaScript Functionality

========================================= */
 
 
/* 1. SELECT HTML ELEMENTS */

const API_URL = "ebtwx5lml4.execute-api.eu-north-1.amazonaws.com/items";
 
const itemForm = document.getElementById("item-form");
 
const imageInput = document.getElementById("item-image");
 
const imagePreview = document.getElementById("image-preview");
 
const formStatus = document.getElementById("form-status");
 
 
/* 2. IMAGE UPLOAD AND PREVIEW */
 
imageInput.addEventListener("change", function () {
 
    const file = imageInput.files[0];
 
    // Check whether a file was selected

    if (!file) {

        return;

    }
 
    // Allowed image formats

    const allowedTypes = [

        "image/jpeg",

        "image/png",

        "image/webp"

    ];
 
    // Validate file type

    if (!allowedTypes.includes(file.type)) {
 
        formStatus.textContent =

            "Please upload a JPG, PNG or WEBP image.";
 
        formStatus.style.color = "#dc2626";
 
        imageInput.value = "";

        imagePreview.hidden = true;
 
        return;

    }
 
    // Maximum file size: 5 MB

    const maxSize = 5 * 1024 * 1024;
 
    if (file.size > maxSize) {
 
        formStatus.textContent =

            "Image must be smaller than 5 MB.";
 
        formStatus.style.color = "#dc2626";
 
        imageInput.value = "";

        imagePreview.hidden = true;
 
        return;

    }
 
    // Display image preview

    const imageURL = URL.createObjectURL(file);
 
    imagePreview.src = imageURL;
 
    imagePreview.hidden = false;
 
    formStatus.textContent = "";
 
});
 
 
/* 3. FORM SUBMISSION */
 
itemForm.addEventListener("submit", function (event) {
 
    // Prevent the browser from refreshing the page

    event.preventDefault();
 
    // Retrieve form information

    const itemName =

        document.getElementById("item-name").value.trim();
 
    const category =

        document.getElementById("item-category").value;
 
    const description =

        document.getElementById("item-description").value.trim();
 
    const location =

        document.getElementById("item-location").value.trim();
 
    const date =

        document.getElementById("item-date").value;
 
    const reportType =

        document.getElementById("report-type").value;
 
    const imageFile = imageInput.files[0];
 
 
    // Check that an image has been selected

    if (!imageFile) {
 
        showMessage(

            "Please upload a photograph.",

            "#dc2626"

        );
 
        return;

    }
 
 
    // Check required information

    if (

        !itemName ||

        !category ||

        !description ||

        !location ||

        !date ||

        !reportType

    ) {
 
        showMessage(

            "Please complete all required fields.",

            "#dc2626"

        );
 
        return;

    }
 
 
    // Create an item object

    const itemData = {
 
        itemName: itemName,
 
        category: category,
 
        description: description,
 
        location: location,
 
        date: date,
 
        reportType: reportType,
 
        imageName: imageFile.name,
 
        submittedAt: new Date().toISOString()
 
    };
 
 
    // Display submission confirmation

    console.log("Item information:", itemData);
 
    showMessage(

        "Report submitted successfully! (Demo only)",

        "#16a34a"

    );
 
 
    // Reset the form

    itemForm.reset();
 
    imagePreview.src = "";
 
    imagePreview.hidden = true;
 
});
 
 
/* 4. STATUS MESSAGE FUNCTION */
 
function showMessage(message, colour) {
 
    formStatus.textContent = message;
 
    formStatus.style.color = colour;
 
}

 