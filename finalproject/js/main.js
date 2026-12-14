// JavaScript source code
/* global hedaer */
class GlobalHeader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
      <header class="gheader">
        <a href="/index.html" class="logo">Fidelity Electronics</a>
        <nav aria-label="Main navigation">
          <a href="/index.html">Home</a>
          <a href="/shop.html">Shop</a>
          <a href="/about.html">About</a>
          <a href="/contact.html">Contact</a>
        </nav>
      </header>
    `;
    }
}

customElements.define('global-header', GlobalHeader);
