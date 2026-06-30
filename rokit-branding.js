(function () {
  function injectPoweredByRokit() {
    var footer = document.getElementById('footer') || document.querySelector('footer');
    if (!footer || footer.querySelector('.rokit-powered-by')) {
      return;
    }

    var wrapper = document.createElement('div');
    wrapper.className = 'rokit-powered-by';
    wrapper.setAttribute('aria-label', 'Powered by Rokit');

    var label = document.createElement('span');
    label.className = 'rokit-powered-by-text';
    label.textContent = 'Powered by';

    var logoLight = document.createElement('img');
    logoLight.className = 'rokit-powered-by-logo rokit-powered-by-logo--light';
    logoLight.src = '/logo/logo-rokit-dark.svg';
    logoLight.alt = 'Rokit';
    logoLight.width = 79;
    logoLight.height = 30;

    var logoDark = document.createElement('img');
    logoDark.className = 'rokit-powered-by-logo rokit-powered-by-logo--dark';
    logoDark.src = '/logo/logo-rokit.svg';
    logoDark.alt = 'Rokit';
    logoDark.width = 79;
    logoDark.height = 30;

    wrapper.appendChild(label);
    wrapper.appendChild(logoLight);
    wrapper.appendChild(logoDark);
    footer.appendChild(wrapper);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectPoweredByRokit);
  } else {
    injectPoweredByRokit();
  }

  var observer = new MutationObserver(injectPoweredByRokit);
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();
