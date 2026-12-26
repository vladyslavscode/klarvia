const whatsappConfig={floatingButton:true,calculatorButtons:true};function isWhatsAppAvailable(){return true}function showDemoPreview(title,message){const dlg=document.createElement("dialog"),heading=document.createElement("h2"),note=document.createElement("p"),box=document.createElement("pre"),close=document.createElement("button");dlg.className="demo-dialog";dlg.setAttribute("aria-labelledby","demo-heading");heading.id="demo-heading";heading.textContent=title;note.textContent="Demo · Es wurde nichts versendet oder gebucht.";box.textContent=message;close.type="button";close.textContent="Schließen";close.addEventListener("click",()=>dlg.close());dlg.addEventListener("close",()=>dlg.remove(),{once:true});dlg.append(heading,note,box,close);document.body.append(dlg);dlg.showModal();}function openWhatsApp(message){showDemoPreview("WhatsApp-Vorschau",message||"Guten Tag! Ich interessiere mich für Ihre Reinigungsleistungen und würde gerne ein unverbindliches Angebot erhalten.");}(function initFloatingWhatsApp(){function createFloatingButton(){if(!isWhatsAppAvailable())return;if(!whatsappConfig.floatingButton)return;if(document.getElementById("whatsapp-floating")){return;}const button=document.createElement("button");button.id="whatsapp-floating";button.className="whatsapp-floating";button.type="button";button.addEventListener("click",()=>openWhatsApp());button.setAttribute("aria-label","WhatsApp-Vorschau öffnen");button.innerHTML=`

            <span class="whatsapp-tooltip"
                  aria-hidden="true">

                Schreiben Sie uns

            </span>

            <span class="whatsapp-pulse"
                  aria-hidden="true">
            </span>

            <span class="whatsapp-icon">

                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    width="32"
                    height="32"
                    fill="currentColor"
                    aria-hidden="true">

                    <path d="
                        M17.472 14.382
                        c-.297-.149-1.758-.867-2.03-.967
                        -.273-.099-.471-.148-.67.15
                        -.197.297-.767.966-.94 1.164
                        -.173.199-.347.223-.644.075
                        -.297-.15-1.255-.463-2.39-1.475
                        -.883-.788-1.48-1.761-1.653-2.059
                        -.173-.297-.018-.458.13-.606
                        .134-.133.298-.347.446-.52
                        .149-.174.198-.298.298-.497
                        .099-.198.05-.371-.025-.52
                        -.075-.149-.669-1.612-.916-2.206
                        -.242-.579-.487-.5-.669-.51
                        -.173-.008-.371-.01-.57-.01
                        -.198 0-.52.074-.792.372
                        -.272.297-1.04 1.016-1.04 2.479
                        0 1.462 1.065 2.875 1.213 3.074
                        .149.198 2.096 3.2 5.077 4.487
                        .709.306 1.262.489 1.694.625
                        .712.226 1.36.194 1.872.118
                        .571-.085 1.758-.719 2.006-1.413
                        .248-.694.248-1.289.173-1.413
                        -.074-.124-.272-.198-.57-.347
                        m-5.421 7.403
                        h-.004
                        a9.87 9.87 0 0 1-5.031-1.378
                        l-.361-.214-3.741.982.998-3.648
                        -.235-.374
                        a9.86 9.86 0 0 1-1.51-5.26
                        c.001-5.45 4.436-9.884 9.89-9.884
                        2.64.001 5.122 1.03 6.988 2.898
                        a9.825 9.825 0 0 1 2.893 6.994
                        c-.002 5.45-4.437 9.884-9.887 9.884
                        M20.465 3.488
                        A11.815 11.815 0 0 0 12.05 0
                        C5.495 0 .16 5.335.157 11.892
                        c0 2.096.547 4.142 1.588 5.945
                        L.057 24l6.304-1.654
                        a11.88 11.88 0 0 0 5.683 1.448
                        h.005
                        c6.554 0 11.89-5.335 11.893-11.893
                        a11.821 11.821 0 0 0-3.477-8.413
                        Z
                    "/>

                </svg>

            </span>

        `;document.body.appendChild(button);setTimeout(()=>{button.classList.add("is-visible");},800);const menuToggle=document.querySelector(".menu-toggle");if(menuToggle){function updateButtonVisibility(){const menuOpen=menuToggle.getAttribute("aria-expanded")==="true";button.classList.toggle("whatsapp-hidden",menuOpen);}const observer=new MutationObserver(updateButtonVisibility);observer.observe(menuToggle,{attributes:true,attributeFilter:["aria-expanded"]});updateButtonVisibility();}}if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",createFloatingButton,{once:true});}else{createFloatingButton();}})();(function initCalculatorWhatsApp(){function createCalculatorButtons(){if(!isWhatsAppAvailable())return;if(!whatsappConfig.calculatorButtons)return;const existingIcon=document.querySelector(".whatsapp-icon svg");function createWhatsAppIcon(){if(existingIcon){const icon=existingIcon.cloneNode(true);icon.setAttribute("width","23");icon.setAttribute("height","23");return icon;}const icon=document.createElement("span");icon.textContent="↗";icon.setAttribute("aria-hidden","true");return icon;}function addWhatsAppButton(originalButton,buttonId,calculatorType){if(!originalButton)return;if(document.getElementById(buttonId))return;const wrapper=document.createElement("div");wrapper.className="calculator-whatsapp-wrapper";const divider=document.createElement("div");divider.className="calculator-whatsapp-divider";divider.innerHTML=`

                <span></span>

                <small>oder</small>

                <span></span>

            `;const button=document.createElement("button");button.type="button";button.id=buttonId;button.className="calculator-whatsapp-btn";button.dataset.calculator=calculatorType;button.setAttribute("aria-label","WhatsApp-Vorschau");const icon=createWhatsAppIcon();button.appendChild(icon);const text=document.createElement("span");text.textContent="WhatsApp-Vorschau";button.appendChild(text);button.addEventListener("click",()=>{if(button.disabled)return;if(calculatorType==="glass"){const message=createGlassWhatsAppMessage();if(!message){alert("Bitte wählen Sie mindestens "+"ein Fenster oder eine Tür aus.");return;}openWhatsApp(message);return;}if(calculatorType==="cleaning"){if(typeof window.createCleaningWhatsAppMessage==="function"){const message=window.createCleaningWhatsAppMessage();if(message){openWhatsApp(message);return;}}openWhatsApp();}});wrapper.append(divider,button);originalButton.insertAdjacentElement("afterend",wrapper);function updateButtonState(){const disabled=originalButton.disabled===true||originalButton.getAttribute("aria-disabled")==="true"||originalButton.classList.contains("glass-disabled");button.disabled=disabled;}const observer=new MutationObserver(updateButtonState);observer.observe(originalButton,{attributes:true,attributeFilter:["disabled","aria-disabled","class"]});updateButtonState();}addWhatsAppButton(document.getElementById("calculator-contact"),"whatsapp-cleaning-btn","cleaning");addWhatsAppButton(document.getElementById("glass-contact"),"whatsapp-glass-btn","glass");}if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",createCalculatorButtons,{once:true});}else{createCalculatorButtons();}})();function formatWhatsAppPrice(value){return new Intl.NumberFormat("de-DE",{style:"currency",currency:"EUR",minimumFractionDigits:2,maximumFractionDigits:2}).format(value);}function createGlassWhatsAppMessage(){const data=window.currentGlassCalculation;if(!data||data.totalCount<=0||!Number.isFinite(data.finalPrice)||data.finalPrice<=0){return null;}let message="Guten Tag! \n\n"+"Ich möchte gerne ein unverbindliches "+"Angebot für eine Glasreinigung "+"anfragen.\n\n";message +="*Fenster und Türen*\n\n";if(data.standard>0){message +="• Standardfenster: "+ data.standard +" Stück\n";}if(data.large>0){message +="• Große Fenster: "+ data.large +" Stück\n";}if(data.panorama>0){message +="• Panoramafenster: "+ data.panorama +" Stück\n";}if(data.door>0){message +="• Balkontüren: "+ data.door +" Stück\n";}message +="\nGesamtanzahl: "+ data.totalCount +"\n\n";message +="*Zusatzleistungen*\n\n";if(data.frames){message +="• Rahmenreinigung: +"+ formatWhatsAppPrice(data.framesPrice)+"\n";}if(data.sills){message +="• Fensterbänke: +"+ formatWhatsAppPrice(data.sillsPrice)+"\n";}if(data.dirt){message +="• Starke Verschmutzung: +"+ formatWhatsAppPrice(data.surcharge)+"\n";}if(!data.frames&&!data.sills&&!data.dirt){message +="Keine Zusatzleistungen\n";}message +="\n*Preisübersicht*\n\n";message +="Grundpreis: "+ formatWhatsAppPrice(data.basePrice)+"\n";message +="Zusatzleistungen: "+ formatWhatsAppPrice(data.extrasPrice)+"\n";if(data.dirt){message +="Verschmutzungszuschlag: "+ formatWhatsAppPrice(data.surcharge)+"\n";}if(data.minimumApplied){message +="Mindestauftragswert berücksichtigt\n";}message +="\n*Geschätzter Gesamtpreis: "+ formatWhatsAppPrice(data.finalPrice)+"*\n\n";message +="Könnten Sie mir bitte ein Angebot "+"und mögliche Termine mitteilen?\n\n"+"Vielen Dank!";return message;}