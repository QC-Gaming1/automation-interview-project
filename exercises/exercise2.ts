import { describe, expect, test } from 'vitest';

// This first exercise will focus on implementing some function to display information based on the company.json file
// which can be found in the folder "content". Each test represent a task to implement (each one will have its
// own description). The tests can be ran using the command "yarn ex2".
// Before adding any code, please read the "README.md" file in the root of the project.

describe('Exercise 2', () => {
  // Task 4: Create a type to save employee information:
  // This type should contain all the employee information with instead of "isManager", a "role" property which can
  // either be "manager" or "employee". If the value is manager, the the type should also have a "subordinateIds"
  // property containing an array of of managed employee id but not if the value is employee.

  test('Create a type to save employee information', () => {
    type EmployeeInformation = object;
    const manager: EmployeeInformation = {};

    const employee: EmployeeInformation = {};

    expect(Object.keys(manager)).toContain('subordinateIds');
    expect(Object.keys(employee)).not.toContain('subordinateIds');
  });

  // Task 5: Create a function which will take an employee id as parameter and return the amount of subordinates
  // under them. The returned value should take direct and indirect subordinates into account.
  // The employee list should be loaded from company.json file.
  // Tip: You can modify the function signature

  test('Create a function to display amount of subordinates', () => {
    const employees = [];

    const getSubordinatesAmount = (id: number): number => -1;

    expect(getSubordinatesAmount(67)).toEqual(0);
    expect(getSubordinatesAmount(4)).toEqual(10);
    expect(getSubordinatesAmount(2)).toEqual(11);
    expect(getSubordinatesAmount(1)).toEqual(23);
  });
});

test('Display job description based on employee job title', () => {
  // Task 6: Create a function which will take an employee job title as parameter and return the job description
  // based on the following table:
  //    - cto: "Manages the company"
  //    - architect: "Designs the architecture of the software"
  //    - tech lead: "Leads the dev team"
  //    - software engineer: "Develops the software"
  //    - main analyst: "Leads the analysis team"
  //    - analyst: "Analyzes the software needs

  const employees = [];

  const getJobDescription = (jobTitle: string): string => '';
  const getEmployeeJobDescription = (id: number): string => '';

  expect(getJobDescription('CTO')).toEqual('Manages the company');
  expect(getJobDescription('Architect')).toEqual(
    'Designs the architecture of the software',
  );
  expect(getJobDescription('Tech lead')).toEqual('Leads the dev team');
  expect(getJobDescription('Software engineer')).toEqual(
    'Develops the software',
  );
  expect(getJobDescription('Main analyst')).toEqual('Leads the analysis team');
  expect(getJobDescription('Analyst')).toEqual('Analyzes the software needs');

  expect(getEmployeeJobDescription(1)).toEqual('Manages the company');
  expect(getEmployeeJobDescription(2)).toEqual(
    'Designs the architecture of the software',
  );
  expect(getEmployeeJobDescription(3)).toEqual('Leads the dev team');
  expect(getEmployeeJobDescription(4)).toEqual('Leads the analysis team');
  expect(getEmployeeJobDescription(89)).toEqual('Analyzes the software needs');
  expect(getEmployeeJobDescription(32)).toEqual('Develops the software');
});
