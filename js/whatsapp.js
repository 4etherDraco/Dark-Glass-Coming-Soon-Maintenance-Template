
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

              //el siguiente ejemplo es de un numero de telefono venezolano (+58), la variable telefono modificala y coloca el codigo de tu pais seguido de tu numero telefonico

              //Replace with your country code + phone number without + or spaces. example: +58 (Venezuela) + 4128496132 = 584128496132
              const telefono = "584128496132"; // Cambia por tu número
          const website = "https://4etherdraco.github.io/Dark-Glass-Coming-Soon-Maintenance-Template/"
              const texto = `Hi, i'm *${nombreVal}*.\nI'm writing from the website: ${website}\n and i have this message for you: '${mensajeVal}'`;
              const url = `https://wa.me/${telefono}?text=${encodeURIComponent(texto)}`;
              
              feedback.textContent = "Opening WhatsApp...";
              feedback.className = 'form-feedback is-success';
              window.open(url, '_blank');
              //|----------------------------------------------------------------------------------------------------------------------------|
            });
          })();
