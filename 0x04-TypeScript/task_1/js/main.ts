// task_1/js/main.ts

interface Teacher {
  readonly firstName: string;  // can only be set when initialized
  readonly lastName: string;   // can only be set when initialized
  fullTimeEmployee: boolean;   // must always be defined
  yearsOfExperience?: number;  // optional property
  location: string;            // must always be defined
  [key: string]: any;          // allows adding extra properties dynamically
}

// Example object
const teacher3: Teacher = {
  firstName: 'John',
  fullTimeEmployee: false,
  lastName: 'Doe',
  location: 'London',
  contract: false,
};

console.log(teacher3);
