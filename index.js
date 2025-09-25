const showAlertBox = document.querySelector('.alertBox');

function showAlert(){
    //show alert
    showAlertBox.classList.add("show");

    //Auto-hide after 3 seconds
    setTimeout(function(){
        showAlertBox.classList.remove("show");
    }, 3000);
}
