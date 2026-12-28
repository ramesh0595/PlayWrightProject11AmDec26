@register @E2E
Feature: To validate the login functionallity of facebook application

Background:
Given The user should be in facebook page

@regression
Scenario: Register-Invalid To validate the Registration functionallity

When The user has to click the create new account link
And The user has to fill firstName,lastName and other details
And The user has to click the submit button
Then The user should be get successfully registered message

@retest @regression
Scenario: Register-Valid To validate the Registration functionallity

When The user has to click the create new account link
And The user has to fill firstName,lastName and other details
And The user has to click the submit button
Then The user should be get successfully registered message