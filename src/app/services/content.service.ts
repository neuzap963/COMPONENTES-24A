import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class ContentService {
    private contentSource = new BehaviorSubject({
        home: 'Welcome to the site',
        contact: 'Contact us',
        login: 'Login area',
        register: 'Create your account'
    });

    content$ = this.contentSource.asObservable();

    updateContent(data: any) {
        this.contentSource.next(data);
    }
}