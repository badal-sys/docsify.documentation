
    const loginbtn = document.getElementById('loginbtn');
    const closebtn = document.getElementById('closebtn');
    const loginup = document.getElementById('loginup');


    const sign = document.getElementById('sign');
    const signup = document.getElementById('signupform');
    const closesingup = document.getElementById('closesingup');

    loginbtn.addEventListener('click', () => {
      loginup.style.display ='block';
         signup.style.display ='none';
    });

    closebtn.addEventListener('click', () => {
     loginup.style.display ='none';
    
    });


   

    sign.addEventListener('click', () => {
      signup.style.display ='block';
      loginup.style.display ='none';

    });

    
     closesingup.addEventListener('click', () => {
     signup.style.display ='none';
    
    });


   window.addEventListener("load", () => {
  if (window.innerWidth >= 700) {          // ✅ Only for mobile
    setTimeout(() => {
      const signup = document.getElementById("signupform");
      signup.style.display = "block";      // show the form
      signup.style.right = "0";            // if you want slide effect
    }, 2000); // show after 2 seconds
  }
});

/*      const popbtn = document.getElementsByClassName('submit');
      const trans = document.getElementById('trans');
      const cross = document.getElementById('cross');
      popbtn.addEventListener('click', () => {
        
       trans.style.display ='block';
       document.body.classList.add("lock-scroll");
       document.body.style.filter = "blur";
        signup.style.display='none'; 
      

        
        cross.addEventListener('click', () =>{
          trans.style.display ='none'
           document.body.classList.remove("lock-scroll");


        });

        
           });
*/
  document.addEventListener('DOMContentLoaded', function() {
    // get the form, overlay, signup form container and OK button
    const form = document.querySelector('.formsign');
    const signupFormDiv = document.getElementById('signupform');
    const overlay = document.getElementById('trans');
    const okButton = document.getElementById('cross');

    form.addEventListener('submit', function(event) {
      event.preventDefault();  // prevent actual submission for now

      // hide the signup form if you want, or disable it
      signupFormDiv.style.display = 'none';

      // show the overlay message
      overlay.style.display = 'flex';
    });

    okButton.addEventListener('click', function() {
      // hide overlay
      overlay.style.display = 'none';

      // optionally reset form fields to blank
      form.reset();

      // show signup form again
      signupFormDiv.style.display = 'block';
    });
  });


 document.getElementById('contactForm').addEventListener('submit', function(event) {
      event.preventDefault(); // Stop regular form submission

      // Grab your form values
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const question = document.getElementById('question').value.trim();

      // Your phone number in WhatsApp link (country code + number, no plus sign)
      //const yourNumber = '8178978032';

      // Format the message with line breaks
      const text = `Name: ${name}\nEmail: ${email}\nQuestion: ${question}`;

      // Encode it so it works in URL
      const encodedText = encodeURIComponent(text);

      // Create the WhatsApp link
      const waLink = `https://wa.me/8178978032?text=${encodedText}`;

      // Opens WhatsApp (web/app) with the message ready
      window.open(waLink, '_blank');
    });

document.addEventListener("DOMContentLoaded", () => {
  const forms = document.querySelectorAll("form");  // get all forms
  forms.forEach(form => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();  // remove this line if you actually want to send data
      form.reset();        // 🔹 clears all inputs, selects, checkboxes
    });
  });
});






    





