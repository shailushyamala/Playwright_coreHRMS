Feature: OrangeHRM Login

@Smoke
	Scenario: Verify OrangeHRM Login
		
		Given navigate app url
		When enter the username "selenium"
		And enter the password "selenium"
		And click on login
		Then verify welcomePage


@Regression

	Scenario Outline: Retest on OrangeHRM Login

		
		And navigate app url
		When enter the username "<username>"
		And enter the password "<password>"
		But click on login
		Then verify welcomePage
		

Examples:

|username|password|
|selenium|selenium|
|username|selenium|
|selenium|password|
|selenium123|password123|

