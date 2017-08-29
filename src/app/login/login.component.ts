import {Component, OnInit} from '@angular/core';
import {Router, ActivatedRoute} from '@angular/router';

import {AlertService, AuthService} from '../_services/index';

@Component({
  moduleId: module.id,
  templateUrl: 'login.component.html'
})

export class LoginComponent implements OnInit {
  model: any = {};
  loading = false;
  returnUrl: string;

  constructor(private route: ActivatedRoute,
              private router: Router,
              private authService: AuthService,
              private alertService: AlertService) {
  }

  ngOnInit() {
    // reset login status
    this.authService.doLogout();

    // get return url from route parameters or default to '/'
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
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
