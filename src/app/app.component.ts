import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { UserComponent } from './components/user/user.component';
import { DUMMY_USERS } from './dumy-users';
import { TasksComponent } from './components/tasks/tasks.component';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, UserComponent, TasksComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  users = DUMMY_USERS
  title = 'essentials'
  isSelected = 'u1'

  get seletedUser() {
    return this.users.find((user) => user.id === this.isSelected)!
  }

  onSelectUser(id: string) {
    this.isSelected = id
  }
}
