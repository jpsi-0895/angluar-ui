import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss']
})
export class SkillsComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  skills = [
    { name: 'Angular', category: 'Frontend', proficiency: 90 },
    { name: 'RxJS', category: 'Frontend', proficiency: 80 },
    { name: 'Node.js', category: 'Backend', proficiency: 70 },
    { name: 'TypeScript', category: 'Language', proficiency: 85 },
  ];

  selectedCategory = '';
  searchTerm = '';

  get categories(): string[] {
    return [...new Set(this.skills.map(s => s.category))];
  }

  filteredSkills() {
    return this.skills.filter(skill =>
      (this.selectedCategory === '' || skill.category === this.selectedCategory) &&
      (this.searchTerm === '' || skill.name.toLowerCase().includes(this.searchTerm.toLowerCase()))
    );
  }
}
