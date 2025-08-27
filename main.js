const formContainer = document.querySelector('.form-input-container');
const formInput = document.querySelectorAll('.form-input');

//form reset after submission
const resetForm = ()=>{
        formInput.forEach((input)=>{input.value = ""})
        location.reload();
}

// remove error once something is typed
formInput.forEach((input)=>{
    input.addEventListener('keyup', ()=>{
        let isValid = true;

        // if(input.value.trim() === ""){
        //     isValid = flase
        // }
        
        if(isValid){
            input.parentElement.classList.remove('show-error')
        }
    })
})

//form validation
formContainer.addEventListener('submit', (e)=>{
    e.preventDefault()
    document.querySelectorAll('.alert-error').forEach((error)=>error.remove())
    let hasError = false

    formInput.forEach((input)=>{
        let value = input.value;
        let placeholder = input.placeholder.charAt(0).toUpperCase() + input.placeholder.slice(1).toLowerCase()
   
        //email validation test    
        function validateEmail(value) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(value);
        }
        
        let errMsg = ""
    
        //check if the following conditions are met    
         if(value.trim() === ''){ 
            errMsg = `${placeholder} cannot be empty`
           input.parentElement.classList.add('show-error'); 
           hasError = true
        }

        else if(input.name === 'email' && !validateEmail(value)){
            console.log('incorrect email');
           errMsg = `Email address not formatted correctly`
           document.querySelector('input[name="email"]').parentElement.classList.add('show-error')
            hasError = true  
        }

        if(errMsg){
           const error = document.createElement('p');
           error.className = 'alert-error'
           error.textContent = errMsg
           input.parentElement.appendChild(error)
        }  
    })

    if(!hasError){
        formContainer.classList.add('show-success')
            setTimeout(() => {
                resetForm()
            }, 2000);
        input.parentElement.classList.remove('show-error')
    }
        
})