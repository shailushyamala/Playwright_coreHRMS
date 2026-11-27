Feature: OrangeHRM Login

@Smoke
	Scenario: Verify OrangeHRM Login
		
		Given navigate app url
		When enter the username "selenium"
		And enter the password "selenium"
		And click on login
		Then verify welcomePage