import { Component } from '@angular/core';
import { HomeComponentComponent } from "./home-component/home-component.component";
import { HttpClient } from '@angular/common/http';
import { OnInit } from '@angular/core';
import { NgIf, JsonPipe } from '@angular/common';
import { NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-root',
    imports: [HomeComponentComponent, NgIf, NgFor, JsonPipe, FormsModule],
    templateUrl: './app.component.html',
    styleUrl: './app.component.scss'
  })
export class AppComponent implements OnInit {
          saveUserEdit() {
            if (!this.editingUser || !this.editingUser._id) return;
            this.http.put(`http://localhost:3000/api/users/${this.editingUser._id}`, this.editingUser).subscribe(
              () => {
                this.getAllUsers();
                this.editingUser = null;
              },
              (error) => {
                this.apiResult = error;
              }
            );
          }

          closeEditModal() {
            this.editingUser = null;
          }
        editingUser: any = null;
        deleteUser(id: string) {
          this.http.delete(`http://localhost:3000/api/users/${id}`).subscribe(
            () => {
              this.getAllUsers();
            },
            (error) => {
              this.apiResult = error;
            }
          );
        }

        editUser(user: any) {
          this.editingUser = { ...user };
        }
      getAllUsers() {
        this.http.get('http://localhost:3000/api/users').subscribe(
          (data) => {
            this.apiResult = data;
          },
          (error) => {
            this.apiResult = error;
          }
        );
      }
    newUser = { name: '', email: '' };
    createUser() {
      if (!this.newUser.name || !this.newUser.email) return;
      this.http.post('http://localhost:3000/api/users', this.newUser).subscribe(
        (data) => {
          this.apiResult = data;
          this.newUser = { name: '', email: '' };
        },
        (error) => {
          this.apiResult = error;
        }
      );
    }
  title = 'web-app';
  apiResult: any = null;

  constructor(private http: HttpClient) {}

  ngOnInit() {}

  testStatusApi() {
    this.http.get('http://localhost:3000/api/status').subscribe(
      (data) => {
        this.apiResult = data;
      },
      (error) => {
        this.apiResult = error;
      }
    );
  }
}
