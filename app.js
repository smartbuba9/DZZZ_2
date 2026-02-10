const input1 = document.querySelector("#inp1")
const input2 = document.querySelector("#inp2")
const btn = document.querySelector("#btn1")
const info = document.querySelector("#info")


btn.onclick = () => {

        
    const val_1 = input1.value
    const val_2 = input2.value  
    
    if (val_1.length >= 1 && val_2.length >= 1 ) {
            const val1 = Number(input1.value)
            const val2 = Number(input2.value)
         if (val1 > val2) {
        info.innerHTML = '>'
    } else if (val2 > val1) {
        info.innerHTML = '<'
    } else if (val1 === val2)  {
        info.innerHTML = '='
    }
    } else {
        alert('oshibka zapolnite ulara')
    }

   

}
