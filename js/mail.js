
const send_button = document.getElementById("span-send-button");
const btn_icon = document.getElementById("btn-notify-icon");
btn_icon.innerHTML = "";
const head_text = document.getElementById("header-text");
send_button.textContent = "Send via Email";
head_text.innerHTML = `
                <h3 class="form-title">email</h3>
                <p class="form-subtitle">Fill the inputs for send a message to us for email.</p>`;

         (function () {
          const nombre = document.getElementById('nombre');
          const form = document.getElementById('formWhatsapp');
          const mensaje = document.getElementById('mensaje');
          const feedback = document.getElementById('formFeedback');
          const counter = document.getElementById('mensajeCount');
            

            mensaje.addEventListener('input', function () {
              counter.textContent = String(mensaje.value.length);
            });

            form.addEventListener('submit', function (e) {
              e.preventDefault();

              const nombreVal = nombre.value.trim();
              const mensajeVal = mensaje.value.trim();

              if (!nombreVal || !mensajeVal) {
                feedback.textContent = 'Please fill out your name and message';
                feedback.className = 'form-feedback is-error';
                (!nombreVal ? nombre : mensaje).focus();
                return;
              }






              //|---------------------------EDIT THIS:--------------------------------------------------------------------------------------|
              const website = `https://4etherdraco.github.io/Dark-Glass-Coming-Soon-Maintenance-Template/`;
              
              const to = `yelamopelaezjuandavid@gmail.com`;
              const subject = encodeURIComponent(`Hello, i'm ${nombreVal} and i'm from of the website : ${website}.`);
              const body = encodeURIComponent(`${mensajeVal}`);
              window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
              //|----------------------------------------------------------------------------------------------------------------------------|
            });
          })();
