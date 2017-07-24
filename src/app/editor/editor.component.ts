import {Component} from '@angular/core';


@Component({
  selector: 'app-editor',
  styleUrls: ['./editor.component.sass'],
  templateUrl: './editor.component.html'
})

export class EditorComponent {
  text = '';
  options = {maxLines: 1000, printMargin: false};

  onChange(code) {
    console.log('new code', code);
  }
}
