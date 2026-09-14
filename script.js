// template_oljyfhp
// service_0t0fj2g
// ZY1QPMhEcMi1vQIh3

let isModalOpen = false;
let contrastToggle = false;

function toggleContrast() {
    contrastToggle = !contrastToggle;
    if(contrastToggle) {
        document.body.classList += " dark-theme";
    }
    else {
        document.body.classList.remove("dark-theme");
    }
}

function contact(event) {
    event.preventDefault();
    const loading = document.querySelector('.modal__overlay--loading');
    const success = document.querySelector('.modal__overlay--success');
    loading.classList.add('modal__overlay--visible');
    emailjs.sendForm (
        'service_0t0fj2g',
        'template_oljyfhp', 
        event.target, 
        'ZY1QPMhEcMi1vQIh3'
    ).then(() => {
        loading.classList.remove('modal__overlay--visible');
        success.classList.add('modal__overlay--visible');
    }).catch(() => {
        loading.classList.remove('modal__overlay--visible');
        alert(
            "The email service is temporarily unavailable. Please contact me directly on embalumba.dbs@gmail.com"
        );
    })
}

function toggleModal() {
    if(isModalOpen) {
        isModalOpen = false;
        return document.body.classList.remove("modal__open");
    }
    isModalOpen = true;
    document.body.classList += " modal__open";


}