Feature: Search by parameters

    As a Som user
    I want to pin a filter
    in order to aplly it across the modules
    Background:
        Given The som admin user is logged
        And The sample data is loaded

    Scenario Outline: Search by parameters with AND
        When The user goes to <Module Name>
        And The user types a particular search <key> on the search bar
        Then The query is accepted and the results should be displayed
        Examples:
            | Module Name          | key                                              |
            | Security Events      | cluster.name : "som" and rule.level : "3"      |
            | Integrity Monitoring | cluster.name : "som" and agent.id : "001"      |
            | NIST                 | cluster.name : "som" and agent.name : "Ubuntu" |
            | TSC                  | cluster.name : "som" and agent.name : "Ubuntu" |
            | PCIDSS               | cluster.name : "som" and agent.name : "Ubuntu" |

    Scenario Outline: Search by parameters with OR
        When The user goes to <Module Name>
        And The user types a particular search <key> on the search bar
        Then The query is accepted and the results should be displayed
        Examples:
            | Module Name          | key                                             |
            | Security Events      | cluster.name : "som" or rule.level : "3"      |
            | Integrity Monitoring | cluster.name : "som" or agent.id : "001"      |
            | NIST                 | cluster.name : "som" or agent.name : "Ubuntu" |
            | TSC                  | cluster.name : "som" or agent.name : "Ubuntu" |
            | PCIDSS               | cluster.name : "som" or agent.name : "Ubuntu" |