# Page snapshot

```yaml
- main:
  - img "Bloomerang Volunteer"
  - heading "Log in to your Manager account" [level=1]
  - textbox "Email"
  - text: Email
  - textbox "Password"
  - text: Password
  - button "Toggle password visibility": visibility_off
  - link "Forgot password?":
    - /url: "#"
  - text: "|"
  - link "Switch to Volunteer view":
    - /url: https://app-qa1.initlive.com/volunteer/#/login?ui_locales=en-US
  - button "Log in" [disabled]
  - link "System Status":
    - /url: http://status.bloomerang.co/
  - link "Refer a Friend":
    - /url: https://bloomerang.co/company/referral/
  - link "iOS":
    - /url: https://apps.apple.com/us/app/bloomerang-volunteer/id930982722
  - link "Android":
    - /url: https://play.google.com/store/apps/details?id=com.initlive&hl=en&pli=1
  - button "EN"
- img
```