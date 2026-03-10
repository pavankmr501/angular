import { Component } from '@angular/core';

@Component({
    selector: 'app-header',
    standalone: true, //this is a standalone component, it can be used without being declared in any component modulefrom angular 20
    templateUrl: './header.html',
    styleUrls: ['./header.css']
})

export class HeaderComponent {

}