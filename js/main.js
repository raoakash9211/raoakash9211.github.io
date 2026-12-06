/* Elegant Scaffoldings — Lightweight Progressive Enhancement Script */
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

});

