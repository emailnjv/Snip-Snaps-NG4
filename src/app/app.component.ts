import {Component} from '@angular/core';
import {User} from './_models/index';
import {UserService} from './_services/index';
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


  constructor(router: Router) {
    this.router = router;
    this.router.events.subscribe((event) => {
      if (localStorage.getItem('currentUser')) {
        // logged in so return true
        console.log('true trigger');
        this.loginCond = 'Logout';
      } else {
        console.log('false trigger');
        this.loginCond = 'Login';
      }
    });

  }
}
