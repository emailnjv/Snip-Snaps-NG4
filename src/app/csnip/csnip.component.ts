import {Component, OnInit} from '@angular/core';

import {User} from '../_models/index';
import {UserService} from '../_services/index';

@Component({
  moduleId: module.id,
  templateUrl: 'csnip.component.html'
})


export class CsnipComponent implements OnInit {
  public currentUser: User;
  users: User[] = [];
  foods = [
    {'display': 'Abap', 'name': 'abap'},
    {'display': 'Abc', 'name': 'abc'},
    {'display': 'Actionscript', 'name': 'actionscript'},
    {'display': 'Ada', 'name': 'ada'},
    {'display': 'Apache Conf', 'name': 'apache_conf'},
    {'display': 'Applescript', 'name': 'applescript'},
    {'display': 'Asciidoc', 'name': 'asciidoc'},
    {'display': 'Assembly X86', 'name': 'assembly_x86'},
    {'display': 'Autohotkey', 'name': 'autohotkey'},
    {'display': 'Batchfile', 'name': 'batchfile'},
    {'display': 'Bro', 'name': 'bro'},
    {'display': 'C9Search', 'name': 'c9search'},
    {'display': 'C Cpp', 'name': 'c_cpp'},
    {'display': 'Cirru', 'name': 'cirru'},
    {'display': 'Clojure', 'name': 'clojure'},
    {'display': 'Cobol', 'name': 'cobol'},
    {'display': 'Coffee', 'name': 'coffee'},
    {'display': 'Coldfusion', 'name': 'coldfusion'},
    {'display': 'Csharp', 'name': 'csharp'},
    {'display': 'Css', 'name': 'css'},
    {'display': 'Curly', 'name': 'curly'},
    {'display': 'Dart', 'name': 'dart'},
    {'display': 'Diff', 'name': 'diff'},
    {'display': 'Django', 'name': 'django'},
    {'display': 'D', 'name': 'd'},
    {'display': 'Dockerfile', 'name': 'dockerfile'},
    {'display': 'Dot', 'name': 'dot'},
    {'display': 'Drools', 'name': 'drools'},
    {'display': 'Eiffel', 'name': 'eiffel'},
    {'display': 'Ejs', 'name': 'ejs'},
    {'display': 'Elixir', 'name': 'elixir'},
    {'display': 'Elm', 'name': 'elm'},
    {'display': 'Erlang', 'name': 'erlang'},
    {'display': 'Forth', 'name': 'forth'},
    {'display': 'Fortran', 'name': 'fortran'},
    {'display': 'Ftl', 'name': 'ftl'},
    {'display': 'Gcode', 'name': 'gcode'},
    {'display': 'Gherkin', 'name': 'gherkin'},
    {'display': 'Gitignore', 'name': 'gitignore'},
    {'display': 'Glsl', 'name': 'glsl'},
    {'display': 'Gobstones', 'name': 'gobstones'},
    {'display': 'Golang', 'name': 'golang'},
    {'display': 'Graphqlschema', 'name': 'graphqlschema'},
    {'display': 'Groovy', 'name': 'groovy'},
    {'display': 'Haml', 'name': 'haml'},
    {'display': 'Handlebars', 'name': 'handlebars'},
    {'display': 'Haskell Cabal', 'name': 'haskell_cabal'},
    {'display': 'Haskell', 'name': 'haskell'},
    {'display': 'Haxe', 'name': 'haxe'},
    {'display': 'Hjson', 'name': 'hjson'},
    {'display': 'Html Elixir', 'name': 'html_elixir'},
    {'display': 'Html', 'name': 'html'},
    {'display': 'Html Ruby', 'name': 'html_ruby'},
    {'display': 'Ini', 'name': 'ini'},
    {'display': 'Io', 'name': 'io'},
    {'display': 'Jack', 'name': 'jack'},
    {'display': 'Jade', 'name': 'jade'},
    {'display': 'Java', 'name': 'java'},
    {'display': 'Javascript', 'name': 'javascript'},
    {'display': 'Jsoniq', 'name': 'jsoniq'},
    {'display': 'Json', 'name': 'json'},
    {'display': 'Jsp', 'name': 'jsp'},
    {'display': 'Jsx', 'name': 'jsx'},
    {'display': 'Julia', 'name': 'julia'},
    {'display': 'Kotlin', 'name': 'kotlin'},
    {'display': 'Latex', 'name': 'latex'},
    {'display': 'Lean', 'name': 'lean'},
    {'display': 'Less', 'name': 'less'},
    {'display': 'Liquid', 'name': 'liquid'},
    {'display': 'Lisp', 'name': 'lisp'},
    {'display': 'Live Script', 'name': 'live_script'},
    {'display': 'Livescript', 'name': 'livescript'},
    {'display': 'Logiql', 'name': 'logiql'},
    {'display': 'Lsl', 'name': 'lsl'},
    {'display': 'Lua', 'name': 'lua'},
    {'display': 'Luapage', 'name': 'luapage'},
    {'display': 'Lucene', 'name': 'lucene'},
    {'display': 'Makefile', 'name': 'makefile'},
    {'display': 'Markdown', 'name': 'markdown'},
    {'display': 'Mask', 'name': 'mask'},
    {'display': 'Matlab', 'name': 'matlab'},
    {'display': 'Maze', 'name': 'maze'},
    {'display': 'Mel', 'name': 'mel'},
    {'display': 'Mips Assembler', 'name': 'mips_assembler'},
    {'display': 'Mipsassembler', 'name': 'mipsassembler'},
    {'display': 'Mushcode', 'name': 'mushcode'},
    {'display': 'Mysql', 'name': 'mysql'},
    {'display': 'Nix', 'name': 'nix'},
    {'display': 'Nsis', 'name': 'nsis'},
    {'display': 'Objectivec', 'name': 'objectivec'},
    {'display': 'Ocaml', 'name': 'ocaml'},
    {'display': 'Pascal', 'name': 'pascal'},
    {'display': 'Perl', 'name': 'perl'},
    {'display': 'Pgsql', 'name': 'pgsql'},
    {'display': 'Php', 'name': 'php'},
    {'display': 'Pig', 'name': 'pig'},
    {'display': 'Plain Text', 'name': 'plain_text'},
    {'display': 'Powershell', 'name': 'powershell'},
    {'display': 'Praat', 'name': 'praat'},
    {'display': 'Prolog', 'name': 'prolog'},
    {'display': 'Properties', 'name': 'properties'},
    {'display': 'Protobuf', 'name': 'protobuf'},
    {'display': 'Python', 'name': 'python'},
    {'display': 'Razor', 'name': 'razor'},
    {'display': 'Rdoc', 'name': 'rdoc'},
    {'display': 'Rhtml', 'name': 'rhtml'},
    {'display': 'R', 'name': 'r'},
    {'display': 'Rst', 'name': 'rst'},
    {'display': 'Ruby', 'name': 'ruby'},
    {'display': 'Rust', 'name': 'rust'},
    {'display': 'Sass', 'name': 'sass'},
    {'display': 'Scad', 'name': 'scad'},
    {'display': 'Scala', 'name': 'scala'},
    {'display': 'Scheme', 'name': 'scheme'},
    {'display': 'Scss', 'name': 'scss'},
    {'display': 'Sh', 'name': 'sh'},
    {'display': 'Sjs', 'name': 'sjs'},
    {'display': 'Smarty', 'name': 'smarty'},
    {'display': 'Snippets', 'name': 'snippets'},
    {'display': 'Soy Template', 'name': 'soy_template'},
    {'display': 'Space', 'name': 'space'},
    {'display': 'Sparql', 'name': 'sparql'},
    {'display': 'Sql', 'name': 'sql'},
    {'display': 'Sqlserver', 'name': 'sqlserver'},
    {'display': 'Stylus', 'name': 'stylus'},
    {'display': 'Svg', 'name': 'svg'},
    {'display': 'Swift', 'name': 'swift'},
    {'display': 'Swig', 'name': 'swig'},
    {'display': 'Tcl', 'name': 'tcl'},
    {'display': 'Tex', 'name': 'tex'},
    {'display': 'Textile', 'name': 'textile'},
    {'display': 'Text', 'name': 'text'},
    {'display': 'Toml', 'name': 'toml'},
    {'display': 'Tsx', 'name': 'tsx'},
    {'display': 'Turtle', 'name': 'turtle'},
    {'display': 'Twig', 'name': 'twig'},
    {'display': 'Typescript', 'name': 'typescript'},
    {'display': 'Vala', 'name': 'vala'},
    {'display': 'Vbscript', 'name': 'vbscript'},
    {'display': 'Velocity', 'name': 'velocity'},
    {'display': 'Verilog', 'name': 'verilog'},
    {'display': 'Vhdl', 'name': 'vhdl'},
    {'display': 'Wollok', 'name': 'wollok'},
    {'display': 'Xml', 'name': 'xml'},
    {'display': 'Xquery', 'name': 'xquery'},
    {'display': 'Yaml', 'name': 'yaml'}
  ];

  constructor(private userService: UserService) {
    this.currentUser = JSON.parse(localStorage.getItem('currentUser'));
  }

  ngOnInit() {
    this.loadAllUsers();
  }

  deleteUser(id: number) {
    this.userService.delete(id).subscribe(() => {
      this.loadAllUsers();
    });
  }

  private loadAllUsers() {
    this.userService.getAll().subscribe(users => {
      this.users = users;
    });
  }
}
