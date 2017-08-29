import {Component} from '@angular/core';
import {AuthService} from '../_services/index';

@Component({
  moduleId: module.id,
  templateUrl: 'home.component.html',
})

export class HomeComponent {
  constructor(private authService: AuthService) {
  }

  get authenticated() {
      return this.authService.isAuthenticated();
  }

  doLogin() {
      this.authService.doLogin();
  }

  doLogout() {
      this.authService.doLogout();
  }

  get userName() {
      return this.authService.getUserName();
  }
}
