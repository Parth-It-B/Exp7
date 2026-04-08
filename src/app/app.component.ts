import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

/**
 * Interface representing an Item added to the list
 */
interface Item {
  title: string;
  description: string;
}

/**
 * AppComponent - Main component demonstrating Reactive Forms
 * 
 * This component creates a reactive form using FormBuilder and manages
 * form validation, submission, and item list display.
 */
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  
  /**
   * itemForm: FormGroup that manages the form state
   * - title: Required text field for item title
   * - description: Required textarea field for item description
   */
  itemForm!: FormGroup;
  
  /**
   * items: Array to store all added items
   * Type: Item[] where Item has title and description properties
   */
  items: Item[] = [];
  
  /**
   * successMessage: Flag to show success feedback after item addition
   * Automatically hidden after 3 seconds
   */
  successMessage: boolean = false;
  
  /**
   * Constructor injecting FormBuilder
   * FormBuilder: Service provided by ReactiveFormsModule that helps 
   * create FormGroup and FormControl instances programmatically
   */
  constructor(private fb: FormBuilder) { }
  
  /**
   * Angular lifecycle hook: Runs after component initialization
   * Used to initialize the form group with validators
   */
  ngOnInit(): void {
    this.initializeForm();
  }
  
  /**
   * Initializes the reactive form using FormBuilder
   * 
   * FormGroup: Groups multiple form controls into a single object
   * Validators.required: Ensures field is not empty
   * 
   * Form Structure:
   * - title: Empty initial value, required validator
   * - description: Empty initial value, required validator
   */
  private initializeForm(): void {
    this.itemForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required]
    });
  }
  
  /**
   * Adds an item to the list after validation
   * 
   * Steps:
   * 1. Validate that the form is valid
   * 2. Get form values and trim whitespace
   * 3. Prevent adding items with only whitespace
   * 4. Push the item to the items array
   * 5. Reset the form to empty state
   * 6. Show success message for 3 seconds
   */
  addItem(): void {
    // Step 1: Check if form is valid before processing
    if (this.itemForm.invalid) {
      console.warn('Form is invalid. Cannot add item.');
      return;
    }
    
    // Step 2: Get form values
    const formValue = this.itemForm.value;
    
    // Step 3: Trim whitespace and validate that fields are not empty after trimming
    const title = (formValue.title as string).trim();
    const description = (formValue.description as string).trim();
    
    // Step 4: Prevent adding items with only whitespace
    if (!title || !description) {
      console.warn('Title and description cannot be empty or contain only whitespace.');
      return;
    }
    
    // Step 5: Create item object and add to items array
    const newItem: Item = {
      title: title,
      description: description
    };
    
    this.items.push(newItem);
    
    // Step 6: Reset the form to clear input fields
    this.itemForm.reset();
    
    // Step 7: Show success message
    this.showSuccessMessage();
  }
  
  /**
   * Displays success message and hides it after 3 seconds
   * Provides user feedback when item is successfully added
   */
  private showSuccessMessage(): void {
    this.successMessage = true;
    
    // Auto-hide success message after 3 seconds (3000 milliseconds)
    setTimeout(() => {
      this.successMessage = false;
    }, 3000);
  }
  
  /**
   * Returns true if a specific form field is invalid and has been touched
   * Used for displaying validation error messages
   * 
   * @param fieldName - Name of the form field to check
   * @returns boolean - true if field should show error
   */
  isFieldInvalidAndTouched(fieldName: string): boolean {
    const field = this.itemForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }
}
