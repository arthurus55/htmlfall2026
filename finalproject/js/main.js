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

/* global footer */

class GlobalFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
      <footer class="gfooter">
        <a href="/index.html" class="flogo">Fidelity Electronics© All rights reserved.</a>
       <div class="fContact">
                <p class="fcontactPhone">Phone: 1-555-555-5555</p>
                <p class="fcontactEmail">Email: customerservice@fidelityelectronics.com</p>
                <p class="fcontactAddress">Mailing address: 1 Georgian Dr., Barrie, ON, Canada L4M 3X9</p>
                <p class="fcontactHours">Hours: Monday to Friday 9:30AM-5:00PM</p>
            </div>
      </footer>
    `;
    }
}

customElements.define('global-footer', GlobalFooter);
