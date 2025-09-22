var parentEle = document.querySelector('#parent')
var btnEle = document.querySelector('#action')
var iconEle = document.querySelector('#icon')

btnEle.addEventListener('click',()=>{
    if(btnEle.innerHTML === 'ON'){
        parentEle.classList.remove('light-off')
        parentEle.classList.add('light-on')
        btnEle.innerHTML = 'OFF'
        iconEle.classList.remove('fa-regular')
        iconEle.classList.add('fa-solid')
    }
    else{
        parentEle.classList.remove('light-on')
        parentEle.classList.add('light-off')
        btnEle.innerHTML = 'ON'
        iconEle.classList.remove('fa-solid')
        iconEle.classList.add('fa-regular')
    }
})