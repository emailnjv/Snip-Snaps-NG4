import {Component} from '@angular/core';


@Component({
  selector: 'app-snip-chip',
  styleUrls: ['./snipChip.component.sass'],
  templateUrl: './snipChip.component.html'
})

export class SnipChipComponent {
  public tags = ['Car', 'Bus', 'Train'];
  public autocompleteTags = [];
  public autocompleteItems = [
    'Banana',
    'Orange',
    'Apple',
    'Pear',
    'Grape',
    'Potato',
    'Peach'
  ];
}
