import { Component } from '@angular/core';
import { User } from './_models/index';
import { UserService } from './_services/index';
import {Observable} from 'rxjs/Observable';
import { Router } from '@angular/router';


@Component({
    moduleId: module.id,
    selector: 'app-root',
    styleUrls: ['./app.component.sass'],
    templateUrl: 'app.component.html'
})

export class AppComponent {
}

@Component({
  selector: 'app-navbar',
  template: `
    <nav class="navbar navbar-default">
      <div class="container-fluid">
        <!-- Brand and toggle get grouped for better mobile display -->
        <div class="navbar-header">
          <button type="button" class="navbar-toggle collapsed" data-toggle="collapse" data-target="#bs-example-navbar-collapse-1" aria-expanded="false">
            <span class="sr-only">Toggle navigation</span>
            <span class="icon-bar"></span>
            <span class="icon-bar"></span>
            <span class="icon-bar"></span>
          </button>
          <a [routerLink]="['/']" class="navbar-brand" href="#">Home</a>
        </div>

        <!-- Collect the nav links, forms, and other content for toggling -->
        <div class="collapse navbar-collapse" id="bs-example-navbar-collapse-1">
          <ul class="nav navbar-nav">

            <!-- First Dropdown Menu -->
            <li class="dropdown">
              <a href="#" class="dropdown-toggle" data-toggle="dropdown" role="button" aria-haspopup="true" aria-expanded="false">Snippets<span class="caret"></span></a>
              <ul class="dropdown-menu">
                <li><a [routerLink]="['/csnip']">New Snippet!</a></li>
                <li role="separator" class="divider"></li>
                <li><a href="#">My Snippets</a></li>
                <li role="separator" class="divider"></li>
                <li><a href="#">HTML</a></li>
                <li><a href="#">CSS</a></li>
                <li><a href="#">JavaScript</a></li>
                <li><a href="#">Python</a></li>
                <li><a href="#">Node</a></li>
              </ul>
            </li>

            <!-- Second Drop Down Menu -->
            <li class="dropdown">
              <a href="#" class="dropdown-toggle" data-toggle="dropdown" role="button" aria-haspopup="true" aria-expanded="false">Boilerplates<span class="caret"></span></a>
              <ul class="dropdown-menu">
                <li><a href="#">HTML</a></li>
                <li><a href="#">CSS</a></li>
                <li><a href="#">JavaScript</a></li>
                <li><a href="#">Python</a></li>
                <li><a href="#">Node</a></li>
              </ul>
            </li>

            <!-- Social Dropdown -->
            <li class="dropdown">
              <a href="#" class="dropdown-toggle" data-toggle="dropdown" role="button" aria-haspopup="true" aria-expanded="false">Social<span class="caret"></span></a>
              <ul class="dropdown-menu">
                <li><a href="#">Users</a></li>
                <li role="separator" class="divider"></li>
                <li><a href="#">Groups</a></li>
                <li role="separator" class="divider"></li>
                <li><a href="#">Forum</a></li>

              </ul>
            </li>

          </ul>


          <ul class="nav navbar-nav navbar-right">
            <li>
              <form class="navbar-form navbar-left">
                <div class="form-group">
                  <input type="text" class="form-control" placeholder="Search"/>
                </div>
                <button type="submit" class="btn btn-default">Submit</button>
              </form>
            </li>




      <li><a [routerLink]="['/login']" href="#">{{this.loginCond}}</a></li>


    </ul>
    </div>
    </div>
    </nav>
  `,
})
export class NavbarComponent {
  currentUser: Boolean;
  router: Router;
  loginCond: String;

  constructor(router: Router) {
    let loginCond;
    this.router = router;
    this.router.events.subscribe((event) => {
      if (localStorage.getItem('currentUser')) {
        // logged in so return true
        this.currentUser = true;
        this.loginCond = "Logout";
        console.log("true trigger");
      }else {
        this.currentUser = false;
        this.loginCond = "Login";
        console.log("false trigger");
      }
    });

  }

}
