 
          (function () {
            const overlay = document.getElementById('formOverlay');

            
            overlay.innerHTML = 
            `<form id="formWhatsapp" name="Email-Form" class="formulario" novalidate>
            <input type="hidden" name="sheet_name" value="Hoja 1" />
            <div class="form-header">
              <div class="form-header-text" id="header-text">
                <p class="form-eyebrow">Direct contact</p>
                <h3 class="form-title">Send us a message</h3>
                <p class="form-subtitle">Fill out the form and we'll get back to you on WhatsApp.</p>
              </div>

              <button type="button" class="form-close" id="btnCloseForm" aria-label="Close form">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false">
                  <path d="M6 6l12 12M18 6 6 18"/>
                </svg>
              </button>
            </div>

            <div class="form-body">
              <div class="field">
                <label for="nombre" class="field-label">Name</label>
                <input type="text" id="nombre" name="Name" class="field-input" maxlength="80" placeholder="Your name" autocomplete="name" required>
              </div>

              <div class="field" id="second_input">
                <label for="mensaje" class="field-label">Message</label>
                <textarea id="mensaje" name="Email" class="field-input field-textarea" maxlength="1000" placeholder="Tell us how we can help you..." rows="5" required></textarea>
                <div class="field-meta">
                  <span class="field-hint" id="formHint">We'll get back to you as soon as possible.</span>
                  <span class="field-counter"><span id="mensajeCount">0</span>/1000</span>
                </div>
              </div>

              <p class="form-feedback" id="formFeedback" role="status" aria-live="polite"></p>
            </div>

            <div class="form-actions" id="form-actions">
              <button type="button" class="btn-secondary" id="btnCancelForm">Cancel</button>
              <button type="submit" class="btn-primary">
                <span id="span-send-button">Send via WhatsApp</span>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
                  <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z"/>
                </svg>
              </button>
            </div>
          </form>`;
          
            const form = document.getElementById('formWhatsapp');
            const btnNotify = document.getElementById('btnNotify');
            const btnClose = document.getElementById('btnCloseForm');
            const btnCancel = document.getElementById('btnCancelForm');
            const nombre = document.getElementById('nombre');
            const mensaje = document.getElementById('mensaje');
            const feedback = document.getElementById('formFeedback');
            const counter = document.getElementById('mensajeCount');

            function openForm() {
              overlay.classList.remove('ocultar');
              overlay.setAttribute('aria-hidden', 'false');
              feedback.textContent = '';
              feedback.className = 'form-feedback';
              window.setTimeout(function () { nombre.focus(); }, 120);
            }

            function closeForm() {
            const head = document.getElementById("hidden-to-click");
            head.classList.toggle("ocultar", false);
            head.classList.toggle("column", true);
              overlay.classList.add('ocultar');
              overlay.setAttribute('aria-hidden', 'true');
              
              btnNotify.focus();
            }

            btnNotify.addEventListener('click', openForm);
            btnClose.addEventListener('click', closeForm);
            btnCancel.addEventListener('click', closeForm);

            overlay.addEventListener('click', function (e) {
              if (e.target === overlay) closeForm();
            });

            document.addEventListener('keydown', function (e) {
              if (e.key === 'Escape' && !overlay.classList.contains('ocultar')) {
                closeForm();
              }
            });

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

              //|----------------------------------------------------------------------------------------------------------------------------|
            });
          })();
