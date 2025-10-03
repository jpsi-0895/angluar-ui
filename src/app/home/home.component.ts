import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  features = [
    {
      icon: 'speed',
      title: 'Blazing Fast',
      description: 'Optimized for speed and performance.'
    },
    {
      icon: 'security',
      title: 'Secure',
      description: 'Enterprise-level security and data privacy.'
    },
    {
      icon: 'insights',
      title: 'Insightful',
      description: 'Powerful analytics and reporting tools.'
    }
  ];

  stats = [
    { label: 'Projects Completed', value: 120 },
    { label: 'Satisfied Clients', value: 75 },
    { label: 'Years Experience', value: 5 }
  ];

  testimonials = [
    {
      quote: "This portfolio blew me away with its design and clarity.",
      author: "Jane Doe, CTO at FinTech Co."
    },
    {
      quote: "Professional and clean — exactly what I wanted.",
      author: "John Smith, CEO at Startup X"
    }
  ];
}
