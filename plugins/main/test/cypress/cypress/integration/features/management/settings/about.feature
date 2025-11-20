Feature: Som version information

  As a som user
  I want to check the about information
  in order to see information about the system

  @about @actions
  Scenario: Check Som version information
    Given The som admin user is logged
    When The user navigates to About settings
    Then The Som information is displayed
