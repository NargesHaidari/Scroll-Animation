let boxes = document.querySelectorAll('.box');

window.addEventListener('scroll', showBox);

function showBox(){
    let bottom = window.innerHeight / 1.12;
    
    boxes.forEach(a => {
        let boxTop = a.getBoundingClientRect().top;

        if(boxTop < bottom){
            a.classList.add('show')
        }else{
            a.classList.remove('show')
        }
    })
}