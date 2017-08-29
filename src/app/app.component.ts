import {Component} from '@angular/core';
import {User} from './_models/index';
import {AuthService} from './_services/index';
import {Observable} from 'rxjs/Observable';
import {Router} from '@angular/router';


@Component({
  moduleId: module.id,
  selector: 'app-root',
  styleUrls: ['./app.component.sass'],
  templateUrl: 'app.component.html'
})

export class AppComponent {
  router: Router;
  loginCond: string;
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
