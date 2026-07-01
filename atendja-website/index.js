/* ==========================================================================
   ATENDJA - INTERACTIVE LOGIC & SCRIPTS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ─── MOBILE NAVIGATION TOGGLE ─────────────────
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('open');
      navMenu.classList.toggle('open');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('open');
        navMenu.classList.remove('open');
      });
    });
  }

  // ─── STICKY HEADER ON SCROLL ──────────────────
  const header = document.getElementById('header');
  
  const handleScrollHeader = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScrollHeader);
  handleScrollHeader();

  // ─── SCROLL REVEAL ANIMATIONS ─────────────────
  const revealElements = document.querySelectorAll('.reveal');
  
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('active'));
  }

  // ─── ACTIVE LINK NAVIGATION ON SCROLL ─────────
  const navItems = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  const handleActiveNav = () => {
    let scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 100;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        document.querySelector(`.nav-link[href*='${sectionId}']`)?.classList.add('active');
      } else {
        document.querySelector(`.nav-link[href*='${sectionId}']`)?.classList.remove('active');
      }
    });
  };

  window.addEventListener('scroll', handleActiveNav);

  // ─── WHATSAPP CHAT SIMULATOR ENGINE ───────────
  const simChatBody = document.getElementById('sim-chat-body');
  const simTyping = document.getElementById('sim-typing');
  const simAgentName = document.getElementById('sim-agent-name');
  const nicheBtns = document.querySelectorAll('.niche-btn');

  // Dialogs definitions
  const dialogs = {
    gym: {
      name: "Atendja · CrossFit Norte",
      steps: [
        { type: 'incoming', text: "Oi! Tem vaga para o treino das 7h de amanhã?", delay: 1000 },
        { type: 'typing', delay: 800 },
        { type: 'outgoing', text: "Oi! Temos sim 😊 A aula das 7h de amanhã ainda tem 4 vagas disponíveis.", delay: 1800 },
        { type: 'typing', delay: 600 },
        { type: 'outgoing', text: "Quer que eu reserve uma vaga para você? É só me confirmar o seu nome completo!", delay: 1500 },
        { type: 'incoming', text: "Quero sim! Reserva para Carla Souza.", delay: 1200 },
        { type: 'typing', delay: 800 },
        { type: 'outgoing', text: "Feito, Carla! Sua vaga no treino das 7h de amanhã está agendada ✅.", delay: 1600 },
        { type: 'typing', delay: 500 },
        { type: 'outgoing', text: "Lembre-se de trazer toalha e garrafa de água. Nos vemos amanhã!", delay: 1400 }
      ]
    },
    laundry: {
      name: "Atendja · Lavanderia Clean",
      steps: [
        { type: 'incoming', text: "Olá, quanto custa para lavar um edredom de casal?", delay: 1000 },
        { type: 'typing', delay: 800 },
        { type: 'outgoing', text: "Oi! O edredom de casal fica R$ 28,00 na lavagem completa com secagem inclusa 🧺.", delay: 1800 },
        { type: 'typing', delay: 600 },
        { type: 'outgoing', text: "Funcionamos de segunda a sábado das 8h às 20h, na Rua das Flores, 312. Posso agendar sua entrega para hoje?", delay: 1600 },
        { type: 'incoming', text: "Posso levar hoje por volta das 16h?", delay: 1200 },
        { type: 'typing', delay: 800 },
        { type: 'outgoing', text: "Pode sim! Estaremos te aguardando às 16h. Hoje a lavanderia está com ótima disponibilidade de máquinas 😊.", delay: 1800 }
      ]
    },
    salon: {
      name: "Atendja · Studio de Beleza",
      steps: [
        { type: 'incoming', text: "Oi! Tem algum horário livre para amanhã de manhã?", delay: 1000 },
        { type: 'typing', delay: 800 },
        { type: 'outgoing', text: "Bom dia! ☀️ Amanhã pela manhã temos horários disponíveis às 9h e às 10h30 com a cabeleireira Juliana.", delay: 1800 },
        { type: 'typing', delay: 600 },
        { type: 'outgoing', text: "Qual dos horários você prefere agendar?", delay: 1500 },
        { type: 'incoming', text: "Acho que 9h fica ótimo. Meu nome é Júlia.", delay: 1200 },
        { type: 'typing', delay: 800 },
        { type: 'outgoing', text: "Agendada, Júlia! Amanhã às 9h com a Juliana ✅.", delay: 1500 },
        { type: 'typing', delay: 500 },
        { type: 'outgoing', text: "Se precisar remarcar, pedimos aviso prévio de 2 horas. Até amanhã!", delay: 1400 }
      ]
    }
  };

  let simTimeoutId = null;
  let activeSimulation = 'gym';

  const clearChat = () => {
    if (simChatBody) {
      simChatBody.innerHTML = '';
    }
    if (simTyping) {
      simTyping.style.display = 'none';
    }
    if (simTimeoutId) {
      clearTimeout(simTimeoutId);
    }
  };

  const addMessageBubble = (type, text) => {
    const bubble = document.createElement('div');
    bubble.className = `msg ${type}`;
    
    const time = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    bubble.innerHTML = `${text}<span class="msg-time">${time} ${type === 'outgoing' ? '✓✓' : ''}</span>`;
    
    if (simChatBody) {
      simChatBody.appendChild(bubble);
      simChatBody.scrollTop = simChatBody.scrollHeight;
    }
  };

  const playDialogStep = (dialogKey, stepIndex) => {
    const dialog = dialogs[dialogKey];
    if (!dialog || stepIndex >= dialog.steps.length) return;

    const step = dialog.steps[stepIndex];

    simTimeoutId = setTimeout(() => {
      if (step.type === 'typing') {
        if (simTyping) simTyping.style.display = 'flex';
        if (simChatBody) simChatBody.scrollTop = simChatBody.scrollHeight;
        playDialogStep(dialogKey, stepIndex + 1);
      } else if (step.type === 'incoming' || step.type === 'outgoing') {
        if (simTyping) simTyping.style.display = 'none';
        addMessageBubble(step.type, step.text);
        playDialogStep(dialogKey, stepIndex + 1);
      }
    }, step.delay);
  };

  const startSimulation = (nicheKey) => {
    clearChat();
    activeSimulation = nicheKey;
    
    // Update Agent UI Header Name
    if (simAgentName && dialogs[nicheKey]) {
      simAgentName.textContent = dialogs[nicheKey].name;
    }

    // Play dialog sequence
    playDialogStep(nicheKey, 0);
  };

  // Niche button click handler in simulation bar
  nicheBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const niche = e.target.getAttribute('data-niche');
      nicheBtns.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      
      // Update niche card on main screen if highlighted
      const nicheCards = document.querySelectorAll('.niche-card');
      nicheCards.forEach(c => {
        if (c.getAttribute('data-niche') === niche) {
          c.classList.add('selected');
        } else {
          c.classList.remove('selected');
        }
      });

      startSimulation(niche);
    });
  });

  // Niches cards on homepage trigger simulation change
  const homeNicheCards = document.querySelectorAll('.niche-card');
  homeNicheCards.forEach(card => {
    card.addEventListener('click', () => {
      const niche = card.getAttribute('data-niche');
      
      // Highlight button in simulator
      nicheBtns.forEach(btn => {
        if (btn.getAttribute('data-niche') === niche) {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      });

      // Smooth scroll back to top of simulator if clicked down the page
      if (niche === 'gym' || niche === 'laundry' || niche === 'salon') {
        startSimulation(niche);
        document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Start default simulation
  startSimulation('gym');


  // ─── MULTI-STEP MODAL SIGNUP FLOW ─────────────
  const modal = document.getElementById('signup-modal');
  const closeModalBtn = document.getElementById('modal-close');
  const triggerBtns = document.querySelectorAll('.btn-trial-trigger');
  
  const form = document.getElementById('signup-form');
  const prevBtn = document.getElementById('btn-modal-prev');
  const nextBtn = document.getElementById('btn-modal-next');
  const submitBtn = document.getElementById('btn-modal-submit');
  
  const step1 = document.getElementById('step-1');
  const step2 = document.getElementById('step-2');
  const step3 = document.getElementById('step-3');
  
  const progStep1 = document.getElementById('prog-step-1');
  const progStep2 = document.getElementById('prog-step-2');
  const progStep3 = document.getElementById('prog-step-3');
  
  const modalTitle = document.getElementById('modal-card-title');
  const modalSubtitle = document.getElementById('modal-card-subtitle');

  let currentStep = 1;

  const openModal = (planValue = 'complete') => {
    if (modal) {
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    
    // Set plan default based on button clicked
    const planSelect = document.getElementById('plan-select');
    if (planSelect) {
      planSelect.value = planValue;
    }

    updateModalPlanOptions();
    goToStep(1);
  };

  const closeModal = () => {
    if (modal) {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }
    currentStep = 1;
    form.reset();
    resetModalCards();
  };

  const resetModalCards = () => {
    const cards = document.querySelectorAll('.niche-select-card');
    cards.forEach(c => {
      if (c.getAttribute('data-value') === 'gym') {
        c.classList.add('selected');
      } else {
        c.classList.remove('selected');
      }
    });
    const hiddenNiche = document.getElementById('selected-niche');
    if (hiddenNiche) hiddenNiche.value = 'gym';
  };

  // --- BILLING CYCLE PRICING TOGGLE ---
  const pricingToggle = document.getElementById('pricing-toggle');
  const labelMonthly = document.getElementById('label-monthly');
  const labelSemi = document.getElementById('label-semi');
  const priceEssential = document.getElementById('price-essential');
  const priceComplete = document.getElementById('price-complete');
  const setupEssential = document.getElementById('setup-essential');
  const setupComplete = document.getElementById('setup-complete');

  let activeBillingCycle = 'monthly';

  const updateModalPlanOptions = () => {
    const planSelect = document.getElementById('plan-select');
    if (!planSelect) return;
    
    const optionEssential = planSelect.options[0];
    const optionComplete = planSelect.options[1];
    
    if (activeBillingCycle === 'semestral') {
      optionEssential.textContent = 'Plano Essencial | Semestral (R$ 247/mês - Setup Grátis)';
      optionComplete.textContent = 'Plano Completo | Semestral (R$ 347/mês - Setup Grátis)';
    } else {
      optionEssential.textContent = 'Plano Essencial | Mensal (R$ 297/mês + Setup R$ 197)';
      optionComplete.textContent = 'Plano Completo | Mensal (R$ 397/mês - Setup Grátis)';
    }
  };

  if (pricingToggle) {
    pricingToggle.addEventListener('click', () => {
      pricingToggle.classList.toggle('active');
      
      if (pricingToggle.classList.contains('active')) {
        activeBillingCycle = 'semestral';
        labelMonthly.classList.remove('active');
        labelSemi.classList.add('active');
        
        // Swap values to Semestral
        if (priceEssential) priceEssential.textContent = '247';
        if (setupEssential) {
          setupEssential.textContent = 'Setup Grátis (Economia de R$ 197)';
          setupEssential.className = 'plan-setup free';
        }
        
        if (priceComplete) priceComplete.textContent = '347';
        if (setupComplete) {
          setupComplete.textContent = 'Setup Grátis (Economia de R$ 300/semestre)';
          setupComplete.className = 'plan-setup free';
        }
      } else {
        activeBillingCycle = 'monthly';
        labelMonthly.classList.add('active');
        labelSemi.classList.remove('active');
        
        // Swap values to Monthly
        if (priceEssential) priceEssential.textContent = '297';
        if (setupEssential) {
          setupEssential.textContent = 'Setup único de R$ 197';
          setupEssential.className = 'plan-setup paid';
        }
        
        if (priceComplete) priceComplete.textContent = '397';
        if (setupComplete) {
          setupComplete.textContent = 'Setup Gratuito (Contrato de 3 meses)';
          setupComplete.className = 'plan-setup free';
        }
      }
      
      updateModalPlanOptions();
    });
  }

  // Bind trigger clicks
  triggerBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      let planPref = 'complete';
      if (btn.id === 'btn-plan-essential') {
        planPref = 'essential';
      }
      openModal(planPref);
    });
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  // Multi-step Navigation
  const goToStep = (step) => {
    currentStep = step;

    // Show/hide steps content
    if (currentStep === 1) {
      step1.classList.add('active');
      step2.classList.remove('active');
      step3.classList.remove('active');

      progStep1.classList.add('active');
      progStep2.classList.remove('active');
      progStep3.classList.remove('active');

      prevBtn.style.display = 'none';
      nextBtn.style.display = 'block';
      submitBtn.style.display = 'none';

      modalTitle.textContent = "Teste Grátis 14 Dias";
      modalSubtitle.textContent = "Passo 1 de 3 | Identificação";
    } 
    else if (currentStep === 2) {
      step1.classList.remove('active');
      step2.classList.add('active');
      step3.classList.remove('active');

      progStep1.classList.add('active');
      progStep2.classList.add('active');
      progStep3.classList.remove('active');

      prevBtn.style.display = 'block';
      nextBtn.style.display = 'block';
      submitBtn.style.display = 'none';

      modalTitle.textContent = "Escolha o Segmento";
      modalSubtitle.textContent = "Passo 2 de 3 | Informações do Ramo";
    } 
    else if (currentStep === 3) {
      step1.classList.remove('active');
      step2.classList.remove('active');
      step3.classList.add('active');

      progStep1.classList.add('active');
      progStep2.classList.add('active');
      progStep3.classList.add('active');

      prevBtn.style.display = 'block';
      nextBtn.style.display = 'none';
      submitBtn.style.display = 'block';

      modalTitle.textContent = "Sua Landing Page";
      modalSubtitle.textContent = "Passo 3 de 3 | Pré-personalização visual";
    }
  };

  const validateStep = (step) => {
    if (step === 1) {
      const ownerName = document.getElementById('owner-name');
      const whatsappNum = document.getElementById('whatsapp-num');
      const businessName = document.getElementById('business-name');

      if (!ownerName.value.trim() || !whatsappNum.value.trim() || !businessName.value.trim()) {
        alert("Por favor, preencha todos os campos obrigatórios.");
        return false;
      }
      return true;
    }
    return true;
  };

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (validateStep(currentStep)) {
        goToStep(currentStep + 1);
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goToStep(currentStep - 1);
    });
  }

  // Niche Card Selection inside Modal
  const modalNicheCards = document.querySelectorAll('.niche-select-card');
  const hiddenNicheInput = document.getElementById('selected-niche');

  modalNicheCards.forEach(card => {
    card.addEventListener('click', () => {
      modalNicheCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      
      const nicheValue = card.getAttribute('data-value');
      if (hiddenNicheInput) {
        hiddenNicheInput.value = nicheValue;
      }
    });
  });

  // Form Submission - Redirects to WhatsApp with pre-filled message
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const ownerName = document.getElementById('owner-name').value;
      const whatsappNum = document.getElementById('whatsapp-num').value;
      const businessName = document.getElementById('business-name').value;
      const niche = document.getElementById('selected-niche').value;
      const instagramUrl = document.getElementById('instagram-url').value || 'Não informado';
      const brandColor = document.getElementById('brand-color').value;
      const plan = document.getElementById('plan-select').value;

      // Save lead details to localStorage
      const leadData = { ownerName, whatsappNum, businessName, niche, instagramUrl, brandColor, plan, date: new Date() };
      localStorage.setItem('atendja_lead', JSON.stringify(leadData));

      // Build WhatsApp message format
      const formattedNiche = {
        gym: '🏋️ CrossFit / Academia',
        laundry: '👗 Lavanderia',
        salon: '💇 Salão / Barbearia',
        pilates: '🧘 Pilates / Yoga',
        clinic: '🏥 Clínica / Consultório',
        other: '⚙️ Outro Segmento'
      }[niche] || niche;

      let formattedPlan = '';
      if (plan === 'complete') {
        formattedPlan = activeBillingCycle === 'semestral' ? 'Completo | Semestral (R$ 347/mês - Setup Grátis)' : 'Completo | Mensal (R$ 397/mês - Setup Grátis)';
      } else {
        formattedPlan = activeBillingCycle === 'semestral' ? 'Essencial | Semestral (R$ 247/mês - Setup Grátis)' : 'Essencial | Mensal (R$ 297/mês + Setup R$ 197)';
      }

      const text = `Olá! Quero iniciar meu teste gratuito de 14 dias do Atendja.

Dados de Pré-personalização:
- Proprietário: ${ownerName}
- Contato: ${whatsappNum}
- Empresa: ${businessName}
- Segmento: ${formattedNiche}
- Instagram: ${instagramUrl}
- Cor de preferência: ${brandColor}
- Plano de interesse: ${formattedPlan}`;

      const waNumber = '5538998897040'; // Official number
      const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;

      // Open WA Chat
      window.open(waUrl, '_blank');

      // Feedback & Close
      alert("Seu cadastro foi simulado! Redirecionando para o WhatsApp do suporte da Atendja para ativação em até 48h.");
      closeModal();
    });
  }

});
