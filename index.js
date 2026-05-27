window.onload = function() {
  const menuSection = document.querySelector("#menu");
  if (menuSection) {
    menuSection.scrollIntoView({ behavior: "smooth" });
  }
};

  window.onload = function()  {
    // Always scroll to the top when page loads/reloads
    window.scrollTo(0, 0)

  };


  const nameInput = document.querySelector('.name');
   const y = document.querySelector('#error');
     const send = document.querySelector('#send');
     const  error1 = document.querySelector('#error1');
     
       const form = document.querySelector('#validform');
    
       
       let b ="";
   nameInput.addEventListener('input', function() {
  const value = nameInput.value; // get current input
  const length = value.length;

  // 1️⃣ Check length
  if (length < 3 || value==="") {
    y.innerHTML = "⚠ Name must be at least 3 characters long";
    y.style.color = "red";
    nameInput.style.border = "2px solid red";
    } else {
     
    if (/^[a-zA-Z]+$/.test(value)) {
      y.innerHTML = "✅ Looks good";
      y.style.color = "green";
      nameInput.style.border = "2px solid green";
    }

    else {
      y.innerHTML = "⚠ Only letters allowed";
      y.style.color = "red";
      nameInput.style.border = "2px solid red";
    }
  }
    }); 




    const email = document.querySelector('#email');
const emailerror = document.querySelector('#emailerror');

email.addEventListener('input', function() {
  const value = email.value;

  // simple email regex
  const validEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;

  if (value === "") {
    email.style.border = "2px solid red";
    emailerror.textContent = "⚠ Enter a valid email";
  } else if (!validEmail.test(value)) {
    email.style.border = "2px solid red";
    emailerror.textContent = "⚠ Enter a valid email";
    emailerror.style.color = "red";
  } else {
    email.style.border = "2px solid green";
    emailerror.textContent = "✅ Looks good";
    emailerror.style.color = "green";
  }
});


const textarea = document.querySelector('#textarea');
const textareaerror = document.querySelector('#textareaerror');

textarea.addEventListener('input', function(){
  if( textarea.value==="") {
          textareaerror.textContent="⚠ You Must have to enter the message"
          textarea.style.border= "2px solid red";
         textareaerror.style.color="red";
  }

} );



    
