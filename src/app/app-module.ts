import { NgModule, provideBrowserGlobalErrorListeners, Pipe, Directive } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { DynamicList } from './components/dynamic-list/dynamic-list';
import { DynamicFilterPipe } from './pipes/dynamic-filter-pipe';
import { ColorHoverDirective } from './directives/color-hover-directive';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

const components=[
  App,
  DynamicList,
];

const Pipes=[
  DynamicFilterPipe
];

const Directives=[
  ColorHoverDirective
]
@NgModule({
  declarations: [
    ...components,
    ...Pipes,
    ...Directives
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
