console.log("..connected successfully!");

const buttons=document.querySelectorAll('.button');
const body=document.querySelector('body');
buttons.forEach((item)=>{
    item.addEventListener('click', (e)=>{
        console.log(e.target);
        body.style.backgroundColor=e.target.id;
    })
})