(function() {
  var root = document.documentElement;
  var stored = localStorage.getItem('cerbere-theme');
  if (stored === 'light') document.body.classList.add('light');

  function updateToggleIcon() {
    document.querySelectorAll('[data-theme-toggle]').forEach(function(btn) {
      btn.innerHTML = document.body.classList.contains('light') ? sunIcon() : moonIcon();
    });
  }
  function moonIcon() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>';
  }
  function sunIcon() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/></svg>';
  }
  document.querySelectorAll('[data-theme-toggle]').forEach(function(btn) {
    btn.addEventListener('click', function() {
      document.body.classList.toggle('light');
      localStorage.setItem('cerbere-theme', document.body.classList.contains('light') ? 'light' : 'dark');
      updateToggleIcon();
    });
  });
  updateToggleIcon();

  var burger = document.querySelector('[data-burger]');
  var nav = document.querySelector('[data-main-nav]');
  if (burger && nav) {
    burger.addEventListener('click', function() {
      nav.classList.toggle('open');
    });
  }

  document.querySelectorAll('.faq-item').forEach(function(item) {
    var q = item.querySelector('.faq-q');
    var a = item.querySelector('.faq-a');
    q.addEventListener('click', function() {
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(function(other) {
        other.classList.remove('open');
        other.querySelector('.faq-a').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });

  document.querySelectorAll('.read-more-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var target = document.querySelector(btn.getAttribute('data-target'));
      var open = target.classList.toggle('open');
      btn.textContent = open ? 'Réduire —' : 'Lire la suite →';
    });
  });

  var dots = document.querySelectorAll('.t-dot');
  var slides = document.querySelectorAll('.testimonial');
  if (dots.length) {
    dots.forEach(function(dot, i) {
      dot.addEventListener('click', function() {
        slides.forEach(function(s) { s.classList.remove('active'); });
        dots.forEach(function(d) { d.classList.remove('active'); });
        slides[i].classList.add('active');
        dot.classList.add('active');
      });
    });
    var current = 0;
    setInterval(function() {
      current = (current + 1) % slides.length;
      slides.forEach(function(s) { s.classList.remove('active'); });
      dots.forEach(function(d) { d.classList.remove('active'); });
      slides[current].classList.add('active');
      dots[current].classList.add('active');
    }, 7000);
  }

  var consoleBody = document.querySelector('[data-console]');
  if (consoleBody) {
    var lines = [
      { text: '[BOOT] initialisation du module de surveillance…', cls: 'console-line-dim' },
      { text: '[OK] pare-feu périmétrique — actif', cls: '' },
      { text: '[SCAN] 14 328 points de contrôle vérifiés', cls: '' },
      { text: '[OK] chiffrement des flux — TLS 1.3', cls: '' },
      { text: '[ALERTE] tentative de connexion suspecte — 91.2xx.xx.xx', cls: 'console-line-warn' },
      { text: '[ACTION] adresse mise en quarantaine automatiquement', cls: '' },
      { text: '[OK] 0 vulnérabilité critique en attente', cls: '' },
      { text: '[SCAN] analyse comportementale en cours…', cls: 'console-line-dim' },
      { text: '[CRITIQUE] signature de rançongiciel détectée — isolée', cls: 'console-line-crit' },
      { text: '[OK] incident contenu en 4 minutes 12 secondes', cls: '' }
    ];
    var idx = 0;
    function renderLine() {
      if (idx >= lines.length) {
        setTimeout(function() {
          consoleBody.innerHTML = '';
          idx = 0;
          renderLine();
        }, 3000);
        return;
      }
      var el = document.createElement('div');
      el.className = 'ln ' + lines[idx].cls;
      el.textContent = lines[idx].text;
      consoleBody.appendChild(el);
      idx++;
      setTimeout(renderLine, 900);
    }
    renderLine();
  }

  var quoteForm = document.querySelector('[data-quote-form]');
  if (quoteForm) {
    quoteForm.addEventListener('submit', function(e) {
      e.preventDefault();
      var success = document.querySelector('[data-quote-success]');
      success.classList.add('show');
      quoteForm.reset();
      success.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  var launcher = document.querySelector('[data-chat-launcher]');
  var panel = document.querySelector('[data-chat-panel]');
  if (launcher && panel) {
    launcher.addEventListener('click', function() {
      panel.classList.toggle('open');
    });
    var body = panel.querySelector('.chat-body');
    var input = panel.querySelector('input');
    var sendBtn = panel.querySelector('[data-chat-send]');

    function addMsg(text, who) {
      var m = document.createElement('div');
      m.className = 'msg ' + who;
      m.textContent = text;
      body.appendChild(m);
      body.scrollTop = body.scrollHeight;
    }

    function reply(text) {
      var t = text.toLowerCase();
      if (t.indexOf('prix') !== -1 || t.indexOf('tarif') !== -1 || t.indexOf('devis') !== -1 || t.indexOf('coût') !== -1) {
        return "Nos tarifs dépendent de la taille de votre infrastructure et des services choisis. Le plus simple est de remplir le formulaire de devis sur la page Contact — un expert vous répond sous 24h.";
      }
      if (t.indexOf('pentest') !== -1 || t.indexOf('intrusion') !== -1 || t.indexOf('test') !== -1) {
        return "Nos tests d'intrusion couvrent le réseau, le web et le mobile. Vous trouverez le détail sur la page Services, section « Test d'intrusion ».";
      }
      if (t.indexOf('urgence') !== -1 || t.indexOf('incident') !== -1 || t.indexOf('attaque') !== -1 || t.indexOf('piraté') !== -1) {
        return "En cas d'incident en cours, contactez notre ligne d'urgence listée en pied de page — disponible 24h/24. Notre équipe de réponse à incident peut intervenir immédiatement.";
      }
      if (t.indexOf('emploi') !== -1 || t.indexOf('recrut') !== -1 || t.indexOf('carrière') !== -1 || t.indexOf('poste') !== -1) {
        return "Toutes nos offres sont sur la page Carrières. Vous pouvez postuler directement depuis chaque annonce.";
      }
      if (t.indexOf('bonjour') !== -1 || t.indexOf('salut') !== -1 || t.indexOf('bonsoir') !== -1) {
        return "Bonjour ! Je suis l'assistant virtuel de Cerbère. Posez-moi une question sur nos services, nos tarifs ou nos délais d'intervention.";
      }
      if (t.indexOf('merci') !== -1) {
        return "Avec plaisir. N'hésitez pas si vous avez d'autres questions.";
      }
      return "Merci pour votre message. Un membre de notre équipe peut vous répondre plus en détail via le formulaire de contact — voulez-vous que je vous y dirige ?";
    }

    function send() {
      var val = input.value.trim();
      if (!val) return;
      addMsg(val, 'user');
      input.value = '';
      setTimeout(function() {
        addMsg(reply(val), 'bot');
      }, 550);
    }
    sendBtn.addEventListener('click', send);
    input.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') send();
    });
  }
})();

(function() {
  var header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', function() {
      header.classList.toggle('scrolled', window.scrollY > 30);
    }, { passive: true });
  }

  var revealTargets = document.querySelectorAll('.card, .stat, .job-item, form.form-card, .testimonial-wrap');
  revealTargets.forEach(function(el) { el.classList.add('reveal'); });
  var seenParents = new Map();
  revealTargets.forEach(function(el) {
    var p = el.parentElement;
    var n = seenParents.get(p) || 0;
    el.style.transitionDelay = Math.min(n * 70, 420) + 'ms';
    seenParents.set(p, n + 1);
  });

  function animateCount(el) {
    var raw = el.textContent;
    var match = raw.match(/[\d]+/);
    if (!match) return;
    var target = parseInt(match[0], 10);
    var prefix = raw.slice(0, match.index);
    var suffix = raw.slice(match.index + match[0].length);
    var start = 0;
    var duration = 900;
    var startTime = null;
    function step(ts) {
      if (!startTime) startTime = ts;
      var progress = Math.min((ts - startTime) / duration, 1);
      var value = Math.floor(progress * target);
      el.textContent = prefix + value + suffix;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = prefix + target + suffix;
    }
    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          if (entry.target.classList.contains('stat')) {
            var b = entry.target.querySelector('b');
            if (b && !b.dataset.counted) {
              b.dataset.counted = '1';
              animateCount(b);
            }
          }
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealTargets.forEach(function(el) { obs.observe(el); });
  } else {
    revealTargets.forEach(function(el) { el.classList.add('in-view'); });
  }

  var canTilt = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (canTilt) {
    document.querySelectorAll('.card').forEach(function(card) {
      card.addEventListener('mousemove', function(e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = 'perspective(700px) rotateX(' + (y * -6) + 'deg) rotateY(' + (x * 6) + 'deg) translateY(-3px)';
      });
      card.addEventListener('mouseleave', function() {
        card.style.transform = '';
      });
    });
  }

  document.querySelectorAll('.btn').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      var r = btn.getBoundingClientRect();
      var span = document.createElement('span');
      span.className = 'ripple-el';
      var size = Math.max(r.width, r.height);
      span.style.width = span.style.height = size + 'px';
      span.style.left = (e.clientX - r.left - size / 2) + 'px';
      span.style.top = (e.clientY - r.top - size / 2) + 'px';
      btn.appendChild(span);
      setTimeout(function() { span.remove(); }, 650);
    });
  });
})();
