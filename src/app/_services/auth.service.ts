import {Injectable, EventEmitter} from '@angular/core';
import {WindowService} from './window.service';
import {Http, Headers} from '@angular/http';
import 'rxjs/add/operator/map';


@Injectable()
export class AuthService {
    private oAuthCallbackUrl: string;
    private oAuthTokenUrl: string;
    private oAuthUserUrl: string;
    private oAuthUserNameField: string;
    private authenticated = false;
    private token: string;
    private expires: any = 0;
    private userInfo: any = {};
    private windowHandle: any = null;
    private intervalId: any = null;
    private expiresTimerId: any = null;
    private loopCount = 600;
    private intervalLength = 100;

    private locationWatcher = new EventEmitter();  // @TODO: switch to RxJS Subject instead of EventEmitter

    constructor(private windows: WindowService, private http: Http) {
        //noinspection TypeScriptUnresolvedFunction
        this.oAuthCallbackUrl = 'http://localhost:4200/auth/callback';
        this.oAuthTokenUrl = 'https://accounts.google.com/o/oauth2/auth?redirect_uri=__callbackUrl__&response_type=token&client_id=__clientId__&scope=__scopes__';
        this.oAuthTokenUrl = this.oAuthTokenUrl
            .replace('__callbackUrl__', this.oAuthCallbackUrl)
            .replace('__clientId__', '1072391076431-9mdujo36v8p8plfk387df3u65qngshan.apps.googleusercontent.com')
            .replace('__scopes__', 'https://www.googleapis.com/auth/userinfo.email+https://www.googleapis.com/auth/userinfo.profile');
        this.oAuthUserUrl = 'https://www.googleapis.com/plus/v1/people/me';
        this.oAuthUserNameField = 'displayName';
    }

    public doLogin() {
        let loopCount = this.loopCount;
        this.windowHandle = this.windows.createWindow(this.oAuthTokenUrl, 'OAuth2 Login');

        this.intervalId = setInterval(() => {
            if (loopCount-- < 0) {
                clearInterval(this.intervalId);
                this.emitAuthStatus(false);
                this.windowHandle.close();
            } else {
                let href: string;
                try {
                    href = this.windowHandle.location.href;
                } catch (e) {
                    console.log('Error:', e);
                }
                if (href != null) {
                    let re = /access_token=(.*)/;
                    let found = href.match(re);
                    if (found) {
                        console.log('Callback URL:', href);
                        clearInterval(this.intervalId);
                        let parsed = this.parse(href.substr(this.oAuthCallbackUrl.length + 1));
                        // noinspection TypeScriptUnresolvedVariable
                      let expiresSeconds = Number(parsed.expires_in) || 1800;

                      // noinspection TypeScriptUnresolvedVariable
                      this.token = parsed.access_token;
                        if (this.token) {
                            this.authenticated = true;
                            this.startExpiresTimer(expiresSeconds);
                            this.expires = new Date();
                            this.expires = this.expires.setSeconds(this.expires.getSeconds() + expiresSeconds);

                            this.windowHandle.close();
                            this.emitAuthStatus(true);
                            this.fetchUserInfo();
                        } else {
                            this.authenticated = false; // we got the login callback just fine, but there was no token
                            this.emitAuthStatus(false); // so we are still going to fail the login
                        }

                    } else {
                        // http://localhost:3000/auth/callback#error=access_denied
                        if (href.indexOf(this.oAuthCallbackUrl) === 0) {
                            clearInterval(this.intervalId);
                            let parsed = this.parse(href.substr(this.oAuthCallbackUrl.length + 1));
                            this.windowHandle.close();
                            this.emitAuthStatusError(false, parsed);
                        }
                    }
                }
            }
        }, this.intervalLength);
    }

    public doLogout() {
        this.authenticated = false;
        this.expiresTimerId = null;
        this.expires = 0;
        this.token = null;
        this.emitAuthStatus(true);
        console.log('Session has been cleared');
    }

    private emitAuthStatus(success: boolean) {
        this.emitAuthStatusError(success, null);
    }

    private emitAuthStatusError(success: boolean, error: any) {
        this.locationWatcher.emit(
            {
                success: success,
                authenticated: this.authenticated,
                token: this.token,
                expires: this.expires,
                error: error
            }
        );
    }

    public getSession() {
        return {authenticated: this.authenticated, token: this.token, expires: this.expires};
    }

    private fetchUserInfo() {
        if (this.token != null) {
            let headers = new Headers();
            headers.append('Authorization', `Bearer ${this.token}`);
            //noinspection TypeScriptUnresolvedFunction
            this.http.get(this.oAuthUserUrl, {headers: headers})
                .map(res => res.json())
                .subscribe(info => {
                    this.userInfo = info;
                    console.log(info);
                }, err => {
                    console.error('Failed to fetch user info:', err);
                });
        }
    }

    public getUserInfo() {
        return this.userInfo;
    }

    public getUserName() {
        return this.userInfo ? this.userInfo[this.oAuthUserNameField] : null;
    }

    private startExpiresTimer(seconds: number) {
        if (this.expiresTimerId != null) {
            clearTimeout(this.expiresTimerId);
        }
        this.expiresTimerId = setTimeout(() => {
            console.log('Session has expired');
            this.doLogout();
        }, seconds * 1000); // seconds * 1000
        console.log('Token expiration timer set for', seconds, 'seconds');
    }

    public subscribe(onNext: (value: any) => void, onThrow?: (exception: any) => void, onReturn?: () => void) {
        return this.locationWatcher.subscribe(onNext, onThrow, onReturn);
    }

    public isAuthenticated() {
        return this.authenticated;
    }

    private parse(str) { // from https://github.com/sindresorhus/query-string
        if (typeof str !== 'string') {
            return {};
        }

        str = str.trim().replace(/^(\?|#|&)/, '');

        if (!str) {
            return {};
        }

        return str.split('&').reduce(function (ret, param) {
            let parts = param.replace(/\+/g, ' ').split('=');
            let key = parts.shift();
            let val = parts.length > 0 ? parts.join('=') : undefined;

            key = decodeURIComponent(key);


            val = val === undefined ? null : decodeURIComponent(val);

            if (!ret.hasOwnProperty(key)) {
                ret[key] = val;
            } else if (Array.isArray(ret[key])) {
                ret[key].push(val);
            } else {
                ret[key] = [ret[key], val];
            }

            return ret;
        }, {});
    }

}
