import { Component } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";

@Component({
  selector: "app-root",
  standalone: true,
  template: `
    <main class="angular-shell">
      <section>
        <p>Madrassa+</p>
        <h1>Angular service is ready</h1>
        <span>React contains the screenshot-style login screen. Laravel is available for API work.</span>
      </section>
    </main>
  `
})
class AppComponent {}

bootstrapApplication(AppComponent).catch((error) => console.error(error));
