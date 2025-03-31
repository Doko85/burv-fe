import { Component, inject } from '@angular/core'; 
import { MenuComponent } from '../menu/menu.component';
import { ProfileComponent } from '../profile/profile.component';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable, tap } from 'rxjs';
import { MenuItem } from '../menu/models/menu-items.type';
import { selectUserMenu } from '@store/selectors/account.selectors';
import { AccountActions } from '@store/actions/account.actions';

@Component({
  selector: 'app-toolbar',
  templateUrl: './toolbar.component.html',
  styleUrl: './toolbar.component.scss',
  imports: [CommonModule, MenuComponent]
})
export class ToolbarComponent {
  readonly store = inject(Store);
  menu$: Observable<MenuItem[]>;

  constructor(){
    this.store.dispatch(AccountActions.getMenu()); 
    this.menu$ = this.store.select(selectUserMenu).pipe(
      tap(menu => console.log(menu))
    );
  }
}
