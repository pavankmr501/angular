import { Component } from '@angular/core';
import { HeaderComponent } from "./components/header/header";
import { UserComponent } from "./components/user/user";
import { FooterComponent } from "./components/footer/footer";
import { DUMMY_USERS } from './dummy-users';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, UserComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  users = DUMMY_USERS;
}
