document.addEventListener("DOMContentLoaded", () => {
  // Preloader
  const preloader = document.getElementById("preloader");
  setTimeout(() => {
    if (preloader) {
      preloader.style.transition = "opacity .4s";
      preloader.style.opacity = 0;
      setTimeout(() => preloader.remove(), 500);
    }
  }, 600);

  // Nav toggle for small screens
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      navMenu.classList.toggle("open");
      navToggle.classList.toggle("open");
    });
  }

  // Expanded services catalog
  const services = [
    {
      title: "Corte Elite & Estilo",
      desc: "Corte de cabello premium adaptado a tu rostro, lavado y peinado",
      longDesc: "Nuestro servicio estrella de corte. Incluye una consulta de estilo inicial, corte realizado con técnicas clásicas y modernas, lavado relajante con champú premium, masaje capilar y peinado final con productos de fijación de alta gama. Perfecto para mantener un estilo impecable.",
      img: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=600&q=80",
      price: "$25.00",
      priceVal: 25.00,
      duration: "45 min",
      specialist: 1 // Andrés Ruiz
    },
    {
      title: "Degradado Premium",
      desc: "Fade moderno y pulido con transiciones suaves y perfilado",
      longDesc: "Especialidad en degradados (Low, Mid, High Fade). Un trabajo milimétrico y de alta precisión utilizando máquinas de última generación. Incluye lavado, afeitado del contorno con navaja tradicional y peinado personalizado. Ideal para quienes buscan un look moderno y nítido.",
      img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&h=600&fit=crop",
      price: "$30.00",
      priceVal: 30.00,
      duration: "50 min",
      specialist: 0 // Carlos Méndez
    },
    {
      title: "Perfilado de Barba & Navaja",
      desc: "Esculpido de barba con toalla caliente y navaja libre",
      longDesc: "La experiencia tradicional de barbería para tu barba. Comenzamos con la aplicación de aceites hidratantes y toalla caliente para abrir los poros. Diseñamos y esculpimos tu barba con navaja libre, finalizando con un bálsamo acondicionador y masaje frío. Máxima suavidad e hidratación.",
      img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&h=600&fit=crop",
      price: "$20.00",
      priceVal: 20.00,
      duration: "35 min",
      specialist: 2 // Jorge López
    },
    {
      title: "Combo Elite (Corte + Barba)",
      desc: "Servicio completo que combina nuestro Corte Elite y Perfilado de Barba",
      longDesc: "El tratamiento definitivo para el caballero moderno. Combina nuestro Corte Elite y el Perfilado de Barba tradicional con toalla caliente. Incluye doble lavado capilar, hidratación profunda, exfoliación facial exprés y peinado profesional. Sal de la barbería sintiéndote como nuevo.",
      img: "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=800&q=80" ,
      price: "$40.00",
      priceVal: 40.00,
      duration: "80 min",
      specialist: 0 // Carlos Méndez
    },
    {
      title: "Coloración & Platinado",
      desc: "Bleach o coloración premium con protección capilar y matiz",
      longDesc: "Transforma tu look con coloraciones en tendencia. Desde platinados extremos y grises urbanos hasta reflejos naturales. Utilizamos decolorantes de alta calidad con aditivos protectores de fibra capilar (Plex) para minimizar el daño. Incluye matizado y tratamiento reparador intensivo.",
      img: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80",
      price: "$60.00",
      priceVal: 60.00,
      duration: "120 min",
      specialist: 1 // Andrés Ruiz
    },
    {
      title: "Facial & Cuidado de Piel",
      desc: "Limpieza facial profunda con exfoliación, mascarilla negra y masaje",
      longDesc: "Consiente tu rostro con un tratamiento facial rejuvenecedor. Incluye limpieza con vapor de ozono, exfoliación profunda para remover células muertas, mascarilla negra purificante para puntos negros, hidratación profunda con sérum de ácido hialurónico y un relajante masaje facial.",
      img: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=800&h=600&fit=crop",
      price: "$18.00",
      priceVal: 18.00,
      duration: "30 min",
      specialist: 2 // Jorge López
    }
  ];

  // Barbers data with bios and active state
  const barbers = [
    {
      name: "Carlos Méndez",
      role: "Master Barber",
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop",
      bio: "Con más de 10 años de experiencia, Carlos se especializa en cortes clásicos ingleses y degradados complejos. Fundador de la barbería y apasionado de la educación capilar.",
      active: true
    },
    {
      name: "Andrés Ruiz",
      role: "Stylist & Colorist",
      img: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=400&h=400&fit=crop",
      bio: "Experto en tendencias urbanas y coloración. Andrés se formó en academias de Milán y domina las técnicas de coloración avanzada y platinado sin dañar la hebra capilar.",
      active: true
    },
    {
      name: "Jorge López",
      role: "Barbero Senior",
      img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
      bio: "Un artista en el afeitado clásico. Jorge es el especialista de la casa en toalla caliente y cuidado de la barba, rescatando las técnicas tradicionales de afeitado italiano.",
      active: true
    }
  ];

  // In-memory Appointments storage initialized with mock data
  const appointments = [
    {
      clientName: "Juan Pérez",
      clientPhone: "+1 (234) 567-1111",
      serviceIdx: 1, // Degradado Premium ($30.00)
      barberIdx: 0, // Carlos Méndez
      date: "2026-06-16",
      time: "10:30",
      notes: "Degradado bajo pulido",
      paymentMethod: "online"
    },
    {
      clientName: "Marcos Delgado",
      clientPhone: "+1 (234) 567-2222",
      serviceIdx: 2, // Perfilado de Barba & Navaja ($20.00)
      barberIdx: 2, // Jorge López
      date: "2026-06-16",
      time: "15:00",
      notes: "Piel sensible, usar loción suave",
      paymentMethod: "local"
    },
    {
      clientName: "Mateo Medina",
      clientPhone: "+1 (234) 567-3333",
      serviceIdx: 4, // Coloración & Platinado ($60.00)
      barberIdx: 1, // Andrés Ruiz
      date: "2026-06-17",
      time: "11:00",
      notes: "Platinado completo",
      paymentMethod: "online"
    }
  ];

  // Render service cards
  const cortesGrid = document.getElementById("cortes-grid");
  if (cortesGrid) {
    services.forEach((s, idx) => {
      const el = document.createElement("div");
      el.className = "card";
      el.dataset.index = idx;
      el.innerHTML = `
        <div class="card-img-wrapper">
          <img src="${s.img}" alt="${s.title}" loading="lazy">
          <div class="card-actions-overlay">
            <button class="btn btn-primary btn-sm btn-reserve-now" data-index="${idx}">Reservar</button>
            <a href="#/servicio/${idx}" class="btn btn-outline btn-sm btn-view-more">Ver Más</a>
          </div>
        </div>
        <div class="card-body">
          <div class="card-title-row">
            <h3>${s.title}</h3>
            <span class="card-price">${s.price}</span>
          </div>
          <p>${s.desc}</p>
        </div>
      `;

      // Mobile touch support: click on card toggles overlay
      el.addEventListener("click", (e) => {
        if (e.target.closest('.card-actions-overlay')) {
          return;
        }
        
        const isActive = el.classList.contains("active");
        cortesGrid.querySelectorAll(".card").forEach((c) => c.classList.remove("active"));
        if (!isActive) {
          el.classList.add("active");
        }
      });

      // Hook click events on overlay buttons
      el.querySelector(".btn-reserve-now").addEventListener("click", (e) => {
        e.stopPropagation();
        openBookingForm(idx, s.specialist);
      });

      el.querySelector(".btn-view-more").addEventListener("click", (e) => {
        e.stopPropagation();
      });

      cortesGrid.appendChild(el);
    });
  }

  // Render barbers public
  const barberosGrid = document.getElementById("barberos-grid");
  if (barberosGrid) {
    barbers.forEach((b) => {
      const el = document.createElement("div");
      el.className = "card barber-card";
      el.innerHTML = `
        <img src="${b.img}" alt="${b.name}" loading="lazy">
        <h3>${b.name}</h3>
        <p class="barber-role">${b.role}</p>
      `;
      barberosGrid.appendChild(el);
    });
  }

  // Populate selects
  const serviceSelect = document.getElementById("service-select");
  const barberSelect = document.getElementById("barber-select");
  
  if (serviceSelect) {
    serviceSelect.innerHTML = '<option value="">Selecciona un servicio</option>';
    services.forEach((s, i) => {
      const o = document.createElement("option");
      o.value = i;
      o.textContent = `${s.title} (${s.price})`;
      serviceSelect.appendChild(o);
    });
  }
  
  function populateBarbersSelect() {
    if (!barberSelect) return;
    const currentVal = barberSelect.value;
    barberSelect.innerHTML = '<option value="">Selecciona un barbero</option>';
    barbers.forEach((b, i) => {
      // Only list active barbers in booking form
      if (b.active) {
        const o = document.createElement("option");
        o.value = i;
        o.textContent = b.name;
        barberSelect.appendChild(o);
      }
    });
    // Restore value if still valid and active
    if (currentVal !== "" && barbers[+currentVal] && barbers[+currentVal].active) {
      barberSelect.value = currentVal;
    }
  }
  populateBarbersSelect();

  // Show service preview when selected in form
  const selectedPreview = document.getElementById("selected-service-preview");
  if (serviceSelect) {
    serviceSelect.addEventListener("change", () => {
      const v = serviceSelect.value;
      if (v === "") {
        if (selectedPreview) selectedPreview.classList.add("hidden");
        return;
      }
      const s = services[+v];
      if (selectedPreview && s) {
        selectedPreview.classList.remove("hidden");
        selectedPreview.innerHTML = `
          <div class="service-preview-container">
            <img src="${s.img}" alt="${s.title}">
            <div class="service-preview-info">
              <strong>${s.title}</strong>
              <div class="service-preview-meta">
                <span>${s.price}</span>
                <span>&bull;</span>
                <span>${s.duration}</span>
              </div>
            </div>
          </div>
        `;
      }
    });
  }

  // Date input logic: disable past dates
  const dateInput = document.getElementById("booking-date");
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }

  // Payment method option cards visual toggle
  const payLocalLabel = document.getElementById("pay-local-label");
  const payOnlineLabel = document.getElementById("pay-online-label");
  const paymentInputs = document.getElementsByName("metodo_pago");

  paymentInputs.forEach(input => {
    input.addEventListener("change", () => {
      if (input.value === "local") {
        if (payLocalLabel) payLocalLabel.classList.add("active");
        if (payOnlineLabel) payOnlineLabel.classList.remove("active");
      } else {
        if (payOnlineLabel) payOnlineLabel.classList.add("active");
        if (payLocalLabel) payLocalLabel.classList.remove("active");
      }
      updateSummary();
    });
  });

  // Views elements for Hash Router
  const homeView = document.getElementById("home-view");
  const detailView = document.getElementById("detail-view");
  const bookingView = document.getElementById("reservar");
  const dashboardView = document.getElementById("dashboard-view");

  let lastHash = "#/";

  // Hash Router
  function router() {
    const hash = window.location.hash || "#/";

    // Route: Booking view modal overlay
    if (hash === "#reservar") {
      if (bookingView) {
        bookingView.classList.remove("hidden");
        document.body.style.overflow = "hidden";
      }
      return;
    } else {
      if (bookingView) {
        bookingView.classList.add("hidden");
        document.body.style.overflow = "";
      }
    }

    // Save the last home/detail/dashboard page hash
    if (hash !== "#reservar") {
      lastHash = hash;
    }

    // Route: Admin Dashboard
    if (hash === "#/dashboard") {
      window.location.href = "dashboard.html";
      return;
    }
    // Route: Service Detail
    else if (hash.startsWith("#/servicio/")) {
      const id = parseInt(hash.replace("#/servicio/", ""), 10);
      if (!isNaN(id) && services[id]) {
        renderDetailView(id);
        if (homeView) homeView.classList.add("hidden");
        if (dashboardView) dashboardView.classList.add("hidden");
        if (detailView) {
          detailView.classList.remove("hidden");
          window.scrollTo(0, 0);
        }
      } else {
        window.location.hash = "#/";
      }
    } 
    // Route: Main Home Sections
    else {
      if (detailView) detailView.classList.add("hidden");
      if (dashboardView) dashboardView.classList.add("hidden");
      if (homeView) homeView.classList.remove("hidden");

      // Extract section ID (e.g. #cortes, #barberos)
      const sectionId = hash.replace("#/", "").replace("#", "");
      if (sectionId && sectionId !== "/" && sectionId !== "inicio") {
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
          setTimeout(() => {
            targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 100);
        }
      } else if (hash === "#/" || hash === "#inicio") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }

    updateActiveNavLink(hash);
  }

  // Helper to update navbar styling depending on hash
  function updateActiveNavLink(hash) {
    const links = document.querySelectorAll(".nav-link");
    links.forEach(link => {
      link.classList.remove("active");
      const sectionAttr = link.getAttribute("data-section");
      
      if (hash === "#/" || hash === "" || hash === "#inicio") {
        if (sectionAttr === "inicio") link.classList.add("active");
      } else if (hash.startsWith("#/servicio/")) {
        if (sectionAttr === "cortes") link.classList.add("active");
      } else if (hash === "#/dashboard") {
        if (sectionAttr === "dashboard") link.classList.add("active");
      } else if (hash.includes(sectionAttr)) {
        link.classList.add("active");
      }
    });
  }

  // Populate and render detail view
  function renderDetailView(id) {
    const s = services[id];
    const b = barbers[s.specialist];

    const dImg = document.getElementById("detail-img");
    const dTitle = document.getElementById("detail-title");
    const dPrice = document.getElementById("detail-price");
    const dDuration = document.getElementById("detail-duration");
    const dDesc = document.getElementById("detail-desc");
    const sImg = document.getElementById("specialist-img");
    const sName = document.getElementById("specialist-name");
    const sRole = document.getElementById("specialist-role");
    const sBio = document.getElementById("specialist-bio");

    if (dImg) dImg.src = s.img;
    if (dTitle) dTitle.textContent = s.title;
    if (dPrice) dPrice.textContent = s.price;
    if (dDuration) dDuration.textContent = s.duration;
    if (dDesc) dDesc.textContent = s.longDesc;

    if (sImg) sImg.src = b.img;
    if (sName) sName.textContent = b.name;
    if (sRole) sRole.textContent = b.role;
    if (sBio) sBio.textContent = b.bio;

    const reserveBtn = document.getElementById("detail-reserve-btn");
    if (reserveBtn) {
      reserveBtn.onclick = () => {
        openBookingForm(id, s.specialist);
      };
    }
  }

  // Open booking flow with selections
  function openBookingForm(serviceIdx = "", barberIdx = "") {
    // Make sure select lists only display active barbers
    populateBarbersSelect();
    
    window.location.hash = "#reservar";

    if (serviceSelect && serviceIdx !== "") {
      serviceSelect.value = serviceIdx;
      serviceSelect.dispatchEvent(new Event("change"));
    }
    if (barberSelect && barberIdx !== "") {
      // Only set value if barber is active
      if (barbers[barberIdx] && barbers[barberIdx].active) {
        barberSelect.value = barberIdx;
      } else {
        barberSelect.value = "";
      }
    }

    // Reset payment option to local by default
    const localRadio = document.querySelector('input[name="metodo_pago"][value="local"]');
    if (localRadio) {
      localRadio.checked = true;
      localRadio.dispatchEvent(new Event("change"));
    }

    currentStep = 1;
    showStep(1);
  }

  // Close booking modal when click on close button or overlay
  const closeBooking = document.getElementById("close-booking");
  if (closeBooking) {
    closeBooking.addEventListener("click", () => {
      window.location.hash = lastHash;
    });
  }
  if (bookingView) {
    bookingView.addEventListener("click", (e) => {
      if (e.target === bookingView) {
        window.location.hash = lastHash;
      }
    });
  }

  // Close mobile nav menu when clicking a link
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      if (navMenu && navMenu.classList.contains("open")) {
        navMenu.classList.remove("open");
        if (navToggle) navToggle.classList.remove("open");
      }
    });
  });

  // Modal elements
  const bookingForm = document.getElementById("booking-form");
  const successModal = document.getElementById("success-modal");
  const modalClose = document.getElementById("modal-close");

  // Booking Stepper Logic
  let currentStep = 1;
  const btnNext = document.getElementById("btn-next");
  const btnPrev = document.getElementById("btn-prev");
  const btnSubmit = document.getElementById("btn-submit");
  const steps = document.querySelectorAll(".form-step-content");

  function showStep(n) {
    steps.forEach((s) => s.classList.remove("active"));
    const el = document.getElementById("form-step-" + n);
    if (el) el.classList.add("active");
    
    document.querySelectorAll(".step").forEach((st, i) => {
      st.classList.toggle("active", i + 1 === n);
    });
    
    if (btnPrev) btnPrev.classList.toggle("hidden", n === 1);
    if (btnNext) btnNext.classList.toggle("hidden", n === 3);
    if (btnSubmit) btnSubmit.classList.toggle("hidden", n !== 3);
  }

  function validateStep(n) {
    if (n === 1) {
      const name = document.getElementById("client-name");
      const phone = document.getElementById("client-phone");
      return name.reportValidity() && phone.reportValidity();
    }
    if (n === 2) {
      return serviceSelect.reportValidity() && barberSelect.reportValidity();
    }
    return true;
  }

  const summaryDetails = document.getElementById("summary-details");
  const modalSummary = document.getElementById("modal-summary");

  function updateSummary() {
    if (!summaryDetails) return;

    const name = document.getElementById("client-name").value || "-";
    const phone = document.getElementById("client-phone").value || "-";
    
    const sIdx = serviceSelect.value;
    const serviceName = sIdx !== "" ? services[sIdx].title : "-";
    const servicePrice = sIdx !== "" ? services[sIdx].price : "-";
    
    const bIdx = barberSelect.value;
    const barberName = bIdx !== "" ? barbers[bIdx].name : "-";
    
    const date = document.getElementById("booking-date").value || "-";
    const time = document.getElementById("booking-time").value || "-";

    const paymentVal = document.querySelector('input[name="metodo_pago"]:checked').value;
    const paymentMethodText = paymentVal === "online" ? "Pagado Online (Tarjeta)" : "Pago en Barbería (Al llegar)";

    const summaryHTML = `
      <div class="summary-row"><strong>Cliente:</strong> <span>${name}</span></div>
      <div class="summary-row"><strong>Teléfono:</strong> <span>${phone}</span></div>
      <div class="summary-row"><strong>Servicio:</strong> <span>${serviceName} (${servicePrice})</span></div>
      <div class="summary-row"><strong>Barbero:</strong> <span>${barberName}</span></div>
      <div class="summary-row"><strong>Fecha y Hora:</strong> <span>${date} a las ${time}</span></div>
      <div class="summary-row"><strong>Método Pago:</strong> <span>${paymentMethodText}</span></div>
    `;

    summaryDetails.innerHTML = summaryHTML;
    if (modalSummary) {
      modalSummary.innerHTML = summaryHTML;
    }
  }

  if (btnNext) {
    btnNext.addEventListener("click", () => {
      if (validateStep(currentStep)) {
        if (currentStep < 3) {
          currentStep++;
          showStep(currentStep);
          if (currentStep === 3) {
            updateSummary();
          }
        }
      }
    });
  }

  if (btnPrev) {
    btnPrev.addEventListener("click", () => {
      if (currentStep > 1) {
        currentStep--;
        showStep(currentStep);
      }
    });
  }

  // Keyboard navigation on stepper
  if (bookingForm) {
    bookingForm.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && e.target.tagName !== "TEXTAREA") {
        e.preventDefault();
        if (currentStep < 3) {
          if (btnNext) btnNext.click();
        } else {
          if (btnSubmit) btnSubmit.click();
        }
      }
    });
  }

  // Booking form submit -> add reservation to list and show success modal
  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const name = document.getElementById("client-name").value;
      const phone = document.getElementById("client-phone").value;
      const serviceIdx = +serviceSelect.value;
      const barberIdx = +barberSelect.value;
      const date = document.getElementById("booking-date").value;
      const time = document.getElementById("booking-time").value;
      const notes = document.getElementById("booking-notes").value;
      const paymentMethod = document.querySelector('input[name="metodo_pago"]:checked').value;

      // Add to appointments array in memory
      appointments.push({
        clientName: name,
        clientPhone: phone,
        serviceIdx,
        barberIdx,
        date,
        time,
        notes,
        paymentMethod
      });

      // Update summary for modal
      updateSummary();

      // Close booking modal view
      window.location.hash = "#/";
      
      // Show success modal
      if (successModal) successModal.style.display = "flex";
      
      // Reset form
      bookingForm.reset();
      if (selectedPreview) selectedPreview.classList.add("hidden");
    });
  }
  
  if (modalClose) {
    modalClose.addEventListener("click", () => {
      if (successModal) successModal.style.display = "none";
    });
  }

  // Render Admin Dashboard Contents
  function renderDashboard() {
    // 1. Calculate stats metrics
    const totalAppointments = appointments.length;
    let projectedRevenue = 0;
    let onlinePayments = 0;

    appointments.forEach(app => {
      const s = services[app.serviceIdx];
      if (s) {
        projectedRevenue += s.priceVal;
        if (app.paymentMethod === "online") {
          onlinePayments += s.priceVal;
        }
      }
    });

    document.getElementById("stat-total-appointments").textContent = totalAppointments;
    document.getElementById("stat-projected-revenue").textContent = `$${projectedRevenue.toFixed(2)}`;
    document.getElementById("stat-online-payments").textContent = `$${onlinePayments.toFixed(2)}`;

    // 2. Render appointments table
    const appointmentsList = document.getElementById("dashboard-appointments-list");
    if (appointmentsList) {
      appointmentsList.innerHTML = "";
      
      if (appointments.length === 0) {
        appointmentsList.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--text-muted);">No hay citas reservadas.</td></tr>';
      } else {
        // Sort appointments: latest first (or by date)
        const sortedAppointments = [...appointments].reverse();
        
        sortedAppointments.forEach(app => {
          const s = services[app.serviceIdx];
          const b = barbers[app.barberIdx];
          
          const row = document.createElement("tr");
          
          // Badge payment status
          const paymentBadge = app.paymentMethod === "online" 
            ? '<span class="payment-badge badge-paid-online"><i class="fas fa-check-circle"></i> Pagado Online</span>'
            : '<span class="payment-badge badge-pay-local"><i class="fas fa-clock"></i> Pago en Local</span>';

          row.innerHTML = `
            <td>
              <div class="client-info-td">
                <span class="client-name-bold">${app.clientName}</span>
                <span class="client-phone-sub">${app.clientPhone}</span>
              </div>
            </td>
            <td>${s ? s.title : "Servicio Desconocido"}</td>
            <td>${b ? b.name : "Cualquiera"}</td>
            <td><strong>${app.date}</strong> a las <strong>${app.time}</strong></td>
            <td>${paymentBadge}</td>
          `;
          appointmentsList.appendChild(row);
        });
      }
    }

    // 3. Render barbers availability toggle panel
    const barbersListContainer = document.getElementById("dashboard-barbers-list");
    if (barbersListContainer) {
      barbersListContainer.innerHTML = "";
      
      barbers.forEach((b, idx) => {
        const item = document.createElement("div");
        item.className = "barber-control-item";
        
        const statusText = b.active 
          ? '<span class="status-active-text"><i class="fas fa-check-circle"></i> Disponible</span>'
          : '<span class="status-inactive-text"><i class="fas fa-times-circle"></i> No disponible</span>';
        
        item.innerHTML = `
          <div class="barber-control-info">
            <img src="${b.img}" alt="${b.name}" class="barber-control-avatar">
            <div class="barber-control-text">
              <h4>${b.name}</h4>
              <span id="barber-status-label-${idx}">${statusText}</span>
            </div>
          </div>
          <label class="switch-toggle">
            <input type="checkbox" id="barber-toggle-${idx}" ${b.active ? 'checked' : ''}>
            <span class="switch-slider"></span>
          </label>
        `;

        // Listen switch change
        item.querySelector('input[type="checkbox"]').addEventListener("change", (e) => {
          b.active = e.target.checked;
          
          // Update status label text
          const statusLabel = document.getElementById(`barber-status-label-${idx}`);
          if (statusLabel) {
            statusLabel.innerHTML = b.active 
              ? '<span class="status-active-text"><i class="fas fa-check-circle"></i> Disponible</span>'
              : '<span class="status-inactive-text"><i class="fas fa-times-circle"></i> No disponible</span>';
          }
          
          // Re-render select options so that inactive barbers cannot be selected
          populateBarbersSelect();
          
          // Recalculate dashboard metrics/view if anything depends on it
          // (No metrics directly depend on barber active status, but keeps select clean)
        });

        barbersListContainer.appendChild(item);
      });
    }
  }

  // Listeners for router
  window.addEventListener("hashchange", router);
  window.addEventListener("load", router);

  // Simple counter animation for stats
  document.querySelectorAll(".stat-number").forEach((el) => {
    const target = +el.getAttribute("data-target") || 0;
    let val = 0;
    const step = Math.max(1, Math.floor(target / 80));
    const t = setInterval(() => {
      val += step;
      if (val >= target) {
        el.textContent = target;
        clearInterval(t);
      } else el.textContent = val;
    }, 12);
  });
});
