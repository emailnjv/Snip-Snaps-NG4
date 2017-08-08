import {Component, Input} from '@angular/core';


@Component({
  selector: 'app-editor',
  inputs: ['selLang'],
  styleUrls: ['./editor.component.sass'],
  templateUrl: './editor.component.html'
})

export class EditorComponent {
  public selLang: string;
  text = '';
  // selectedValue: string;
  options = {maxLines: 1000, printMargin: false};
  onChange(code) {
    console.log('new code', code);
  }
}
