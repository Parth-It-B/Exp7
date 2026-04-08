import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';

import { AppComponent } from './app.component';

/**
 * AppModule - Root module for the Angular application
 * 
 * ReactiveFormsModule: Imported to enable Reactive Forms functionality.
 * This allows us to use FormBuilder, FormGroup, and FormControl for 
 * building forms programmatically with validation.
 */
@NgModule({
  declarations: [
    AppComponent // Declare the root component
  ],
  imports: [
    BrowserModule,        // Required for browser platform
    ReactiveFormsModule   // Enables Reactive Forms API
  ],
  providers: [],
  bootstrap: [AppComponent] // Bootstrap AppComponent when app starts
})
export class AppModule { }
