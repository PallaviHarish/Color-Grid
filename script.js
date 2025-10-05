
const brush=document.getElementById('brushColor');
    
(function(){document.documentElement.style.setProperty('--brush-color', brush.value);})();

    brush.addEventListener('input', () => {
    document.documentElement.style.setProperty('--brush-color', brush.value);
});
    const cell=document.querySelectorAll('.cell');
    cell.forEach((item)=>{
        
        item.addEventListener('click',(e)=>{
            console.log(brush.value)
            console.log(e.target)
            e.target.style.backgroundColor=brush.value;
        })
        
    })
 const eraser=document.querySelector('.eraser');
 eraser.addEventListener('click',()=>{
    cell.forEach((item)=>{
        let temp=brush.value;
        item.style.backgroundColor=''
    })
 })

  