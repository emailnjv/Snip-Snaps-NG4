import {NgModule} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';
import {FormsModule} from '@angular/forms';
import {HttpModule} from '@angular/http';

import {AppComponent} from './app.component';
import {routing} from './app.routing';

import {AlertComponent} from './_directives/index';
import {AlertService, AuthService, CookieService, WindowService} from './_services/index';
import {HomeComponent} from './home/index';
import {LoginComponent} from './login/index';
import {RegisterComponent} from './register/index';
import {CsnipComponent} from './csnip/index';
import {HashLocationStrategy, LocationStrategy} from "@angular/common";


// Ace Editor
import {AceEditorDirective} from 'ng2-ace-editor';
import {EditorComponent} from './editor/index';

// ng-Chip
import {RlTagInputModule} from 'angular2-tag-input';
import {SnipChipComponent} from './snipChip/index';

// Sub-Components
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {MdSelectModule, MdInputModule, MdButtonModule} from '@angular/material';
import {AuthGuard} from "./_guards/auth.guard";


@NgModule({
  imports: [
    BrowserModule,
    FormsModule,
    HttpModule,
    routing,
    RlTagInputModule,
    BrowserAnimationsModule,
    MdSelectModule,
    MdInputModule,
    MdButtonModule
  ],
  declarations: [
    AppComponent,
    SnipChipComponent,
    AlertComponent,
    HomeComponent,
    LoginComponent,
    RegisterComponent,
    CsnipComponent,
    AceEditorDirective,
    EditorComponent,
  ],
  providers: [
    AuthGuard,
    AlertService,
    AuthService,
    CookieService,
    WindowService,
    {provide: LocationStrategy, useClass: HashLocationStrategy}

  ],
  bootstrap: [AppComponent]
})

export class AppModule {
}
