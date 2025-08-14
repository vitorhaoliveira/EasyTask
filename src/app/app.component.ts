import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { UserComponent } from './components/user/user.component';
import { DUMMY_USERS } from './dumy-users';
import { TasksComponent } from './components/tasks/tasks.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, UserComponent, TasksComponent, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  users = DUMMY_USERS
  isSelectedId!: string

  get selectedUser() {
    return this.users.find((user) => user.id === this.isSelectedId)
  }

  onSelectUser(id: string) {
    this.isSelectedId = id
  }
}
