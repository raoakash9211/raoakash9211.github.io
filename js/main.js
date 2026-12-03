/* Vista Scaffoldings — Lightweight Progressive Enhancement Script */
document.addEventListener('DOMContentLoaded', function () {
  // 1. Mobile Navigation Toggle
  var menuBtn = document.getElementById('mobile-menu-toggle');
  var mobileDrawer = document.getElementById('mobile-drawer');
  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener('click', function () {
      var isOpen = mobileDrawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // 2. Products Page Category & Search Filter
  var filterTabs = document.querySelectorAll('[data-filter-cat]');
  var searchInput = document.getElementById('product-search');
  var productCards = document.querySelectorAll('[data-product-card]');
  var countEl = document.getElementById('product-count');
  var emptyEl = document.getElementById('products-empty');
  var resetBtn = document.getElementById('reset-product-filters');

  if (productCards.length > 0) {
    var activeCategory = 'All';

    function applyProductFilters() {
      var query = searchInput ? searchInput.value.trim().toLowerCase() : '';
      var visible = 0;

      productCards.forEach(function (card) {
        var cat = card.getAttribute('data-category') || '';
        var text = (card.getAttribute('data-search') || '').toLowerCase();
        var matchesCat = activeCategory === 'All' || cat === activeCategory;
        var matchesQuery = !query || text.indexOf(query) !== -1;

        if (matchesCat && matchesQuery) {
          card.style.display = '';
          visible += 1;
        } else {
          card.style.display = 'none';
        }
      });

      if (countEl) {
        countEl.textContent = 'Showing ' + visible + ' of ' + productCards.length + ' products';
      }
      if (emptyEl) {
        emptyEl.style.display = visible === 0 ? 'block' : 'none';
      }
    }

    filterTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        activeCategory = tab.getAttribute('data-filter-cat') || 'All';
        filterTabs.forEach(function (t) {
          t.classList.toggle('active', t === tab);
          t.setAttribute('aria-selected', String(t === tab));
        });
        applyProductFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', applyProductFilters);
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        activeCategory = 'All';
        if (searchInput) searchInput.value = '';
        filterTabs.forEach(function (t, i) {
          t.classList.toggle('active', i === 0);
          t.setAttribute('aria-selected', String(i === 0));
        });
        applyProductFilters();
      });
    }
  }

  // 3. Blog Page Category Filter
  var blogTabs = document.querySelectorAll('[data-blog-cat]');
  var blogCards = document.querySelectorAll('[data-blog-card]');
  if (blogTabs.length > 0 && blogCards.length > 0) {
    blogTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var cat = tab.getAttribute('data-blog-cat') || 'All';
        blogTabs.forEach(function (t) {
          t.classList.toggle('active', t === tab);
        });
        blogCards.forEach(function (card) {
          var cardCat = card.getAttribute('data-category') || '';
          card.style.display = cat === 'All' || cardCat === cat ? '' : 'none';
        });
      });
    });
  }

  // 4. Product Detail Studio / Engineering Elevation Toggle
  var studioBtn = document.getElementById('view-studio-btn');
  var schematicBtn = document.getElementById('view-schematic-btn');
  var studioPanel = document.getElementById('media-studio-panel');
  var schematicPanel = document.getElementById('media-schematic-panel');

  if (studioBtn && schematicBtn && studioPanel && schematicPanel) {
    studioBtn.addEventListener('click', function () {
      studioPanel.style.display = 'block';
      schematicPanel.style.display = 'none';
      studioBtn.className = 'btn btn-primary btn-sm';
      schematicBtn.className = 'btn btn-outline btn-sm';
    });
    schematicBtn.addEventListener('click', function () {
      studioPanel.style.display = 'none';
      schematicPanel.style.display = 'block';
      schematicBtn.className = 'btn btn-primary btn-sm';
      studioBtn.className = 'btn btn-outline btn-sm';
    });
  }

  // 5. FAQ Accordion
  var faqButtons = document.querySelectorAll('[data-faq-trigger]');
  faqButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      if (!item) return;
      var willOpen = !item.classList.contains('open');
      item.classList.toggle('open', willOpen);
      btn.setAttribute('aria-expanded', String(willOpen));
    });
  });

  // 6. Contact Us Form Validation & WhatsApp / Email Dispatch Workflow
  var enquiryForm = document.getElementById('enquiry-form');
  if (enquiryForm) {
    var params = new URLSearchParams(window.location.search);
    var productSelect = document.getElementById('enquiry-product');
    var typeSelect = document.getElementById('enquiry-type');
    var exportNote = document.getElementById('export-enquiry-note');

    var pParam = params.get('product');
    var tParam = params.get('type');
    if (pParam && productSelect) {
      for (var i = 0; i < productSelect.options.length; i++) {
        if (productSelect.options[i].value === pParam) {
          productSelect.value = pParam;
          break;
        }
      }
    }
    if (tParam && typeSelect) {
      for (var j = 0; j < typeSelect.options.length; j++) {
        if (typeSelect.options[j].value === tParam) {
          typeSelect.value = tParam;
          break;
        }
      }
    }

    function syncExportNote() {
      if (exportNote && typeSelect) {
        exportNote.style.display = typeSelect.value === 'Export Enquiry' ? 'block' : 'none';
      }
    }
    if (typeSelect) {
      typeSelect.addEventListener('change', syncExportNote);
      syncExportNote();
    }

    enquiryForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var nameEl = document.getElementById('enquiry-name');
      var companyEl = document.getElementById('enquiry-company');
      var phoneEl = document.getElementById('enquiry-phone');
      var emailEl = document.getElementById('enquiry-email');
      var cityEl = document.getElementById('enquiry-city');
      var qtyEl = document.getElementById('enquiry-quantity');
      var msgEl = document.getElementById('enquiry-message');

      var errName = document.getElementById('err-name');
      var errPhone = document.getElementById('err-phone');
      var errEmail = document.getElementById('err-email');
      var errCity = document.getElementById('err-city');
      var errMsg = document.getElementById('err-message');

      var valid = true;
      [errName, errPhone, errEmail, errCity, errMsg].forEach(function (el) {
        if (el) el.textContent = '';
      });

      if (!nameEl.value.trim()) {
        errName.textContent = 'Please enter your full name.';
        valid = false;
      }

      var digits = phoneEl.value.replace(/\D/g, '');
      if (digits.length < 10) {
        errPhone.textContent = 'Please enter a valid 10-digit phone or WhatsApp number.';
        valid = false;
      }

      if (emailEl.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim())) {
        errEmail.textContent = 'Please enter a valid email address or leave blank.';
        valid = false;
      }

      if (!cityEl.value.trim()) {
        errCity.textContent = 'Please specify your city and state.';
        valid = false;
      }

      if (!msgEl.value.trim()) {
        errMsg.textContent = 'Please add brief details about your requirement.';
        valid = false;
      }

      if (!valid) return;

      var summaryText = [
        'New Enquiry for Vista Scaffoldings',
        '--------------------------------',
        'Name: ' + nameEl.value.trim(),
        'Company: ' + (companyEl.value.trim() || 'Not specified'),
        'Phone: ' + phoneEl.value.trim(),
        'Email: ' + (emailEl.value.trim() || 'Not provided'),
        'City / State: ' + cityEl.value.trim(),
        'Enquiry Type: ' + typeSelect.value,
        'Product Interested In: ' + productSelect.value,
        'Quantity Required: ' + (qtyEl.value.trim() || 'To be discussed'),
        'Message: ' + msgEl.value.trim()
      ].join('\n');

      var summaryPanel = document.getElementById('enquiry-summary-panel');
      var summaryPre = document.getElementById('enquiry-summary-text');
      var waBtn = document.getElementById('send-whatsapp-btn');
      var mailBtn = document.getElementById('send-email-btn');
      var copyBtn = document.getElementById('copy-summary-btn');

      if (summaryPre) summaryPre.textContent = summaryText;
      if (waBtn) waBtn.href = 'https://wa.me/917056400331?text=' + encodeURIComponent(summaryText);
      if (mailBtn) {
        var subject = 'Enquiry: ' + typeSelect.value + ' — ' + productSelect.value;
        mailBtn.href =
          'mailto:vistascaffoldings@gmail.com?subject=' +
          encodeURIComponent(subject) +
          '&body=' +
          encodeURIComponent(summaryText);
      }
      if (summaryPanel) {
        summaryPanel.style.display = 'block';
        summaryPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      if (copyBtn) {
        copyBtn.onclick = function () {
          if (navigator.clipboard) {
            navigator.clipboard.writeText(summaryText).then(function () {
              copyBtn.textContent = 'Copied to Clipboard';
              setTimeout(function () {
                copyBtn.textContent = 'Copy Summary';
              }, 2500);
            });
          }
        };
      }
    });
  }
});
