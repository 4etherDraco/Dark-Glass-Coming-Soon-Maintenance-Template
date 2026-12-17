/*let functions = document.getElementById("functions");
console.log(functions);
if (functions) {
    functions.innerHTML = '<form name="Email-Form"><!-- Specify the sheet that you want to store the submissions in --><input type="hidden" name="Email List" value="YOUR_SHEET_NAME" /><!-- If this hidden input is not present, it defaults to 'Sheet1' --><input name="email" type="email" placeholder="Email" required /><button type="submit">Send</button></form>';    
}
    */
const head_text = document.getElementById("header-text");
const second_input = document.getElementById("second_input");
const form_actions = document.getElementById("form-actions");
head_text.innerHTML = `
                <h3 class="form-title">email</h3>
                <p class="form-subtitle">Leave your name and email address, and we'll let you know when the website is ready.</p>`;
second_input.innerHTML = `             
			<label for="mensaje" class="field-label">Email</label>
				<input type="email" id="mensaje" name="Email" class="field-input" maxlength="200" placeholder="Enter your Mail ID (name@example.com)" autocomplete="name" required>
                
                <div class="field-meta">
                  <span class="field-hint" id="formHint">We'll get back to you as soon as possible.</span>
                  <span class="field-counter"><span id="mensajeCount">0</span>/1000</span>
                </div>`;
form_actions.innerHTML = `
			<div class="form-actions" id="form-actions">
              <button type="button" class="btn-secondary" id="btnCancelForm">Cancel</button>
              <button type="submit" class="btn-primary">
                <span>Save your Email</span>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
                  <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z"/>
                </svg>
              </button>
            </div>`;





  //_______________EDIT THIS: Please go to next link https://docs.google.com/spreadsheets/d/18Zs28gGqCLy66La2LJxFwyUOzoErFVXYm0VGBLVijwI/edit?usp=sharing
  //  and copy this google sheet, then go to extentions > appScript and click execute, then click on implement > new implementation > click the icon of configuration > select app web and fill the description and user with access = Any.
  //click on implement > accept all > copy the APP WEB URL and paste here in the const scriptURL. And you are ready.

  const scriptURL = 'https://script.google.com/macros/s/AKfycbzKRKIVIf99EjQnkbLi-dJg3tZTV2aeN72Gmn5TZiAYsCopKlI0UcpHiL5eFphF-q2O/exec';
	const form = document.forms['Email-Form'];
  let email = form.Email.value.trim();
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


	form.addEventListener('submit', e => {
		e.preventDefault()

    if(!emailRegex.test(email)){
      console.log("error, mail invalido");
      
    } else{
      fetch(scriptURL, { method: 'POST', body: new FormData(form) })
            .then(response => response.json())
            .then(response => console.log('Success!', response))
            .catch(error => console.error('Error!', error.message))
      }
    }

		)