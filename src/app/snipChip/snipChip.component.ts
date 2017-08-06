import {Component} from '@angular/core';


@Component({
  selector: 'app-snip-chip',
  styleUrls: ['./snipChip.component.sass'],
  templateUrl: './snipChip.component.html'
})

export class SnipChipComponent {
  public autocompleteTags = [];
  public autocompleteItems = [
    'ASP.NET',
    'AngularJS',
    'Ruby on Rails',
    'ASP.NET MVC',
    'React',
    'Django',
    'Laravel',
    'Angular',
    'Spring',
    'Express',
    'Meteor',
    'Vue.js'
  ];
}
