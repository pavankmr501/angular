import { Component, signal } from '@angular/core';
import { HeaderComponent } from "./components/header/header";
import { UserComponent } from "./components/user/user";
import { FooterComponent } from "./components/footer/footer";

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, UserComponent, FooterComponent, UserComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('first-angular-app');
}
