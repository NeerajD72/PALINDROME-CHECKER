const input_field = document.getElementById('input')
const button = document.getElementById('button')
const display = document.getElementById('display')


button.addEventListener('click',()=>{
    const original_txt = input_field.value
    input_field.value =""
  const lowercase = original_txt.toLowerCase().replace(/[^a-z0-9]/g, '')
  if(lowercase === 0){
    display.textContent = 'please enter the right text'
    return
  }
  const reverse = lowercase.split('').reverse().join('')

  if(original_txt === reverse){
    display.textContent = `"${original_txt}" is a palindrome!`
  }
  else{
    
    display.textContent = `"${original_txt}" is not a palindrome!`
  }
 
})