import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  template: `
    <h1>Hello from {{ name }}!</h1>
    <a target="_blank" href="https://angular.dev/overview">
      Learn more about Angular
    </a>
  `,
})
export class App {
  name = 'Angular';

  greet(name: any) {
    console.log(`Hello, ${name}! My name is ${this.name}.`);
  }
  
  person = {
    name: 'Alice'
  };

  ngOnInit(){
    this.greet.call(this.person, 'Bob');
    this.greet.apply(this.person, ['Mark']);
    const a = this.greet.bind(this.person)
    a('Maria');
  }
}

bootstrapApplication(App);
