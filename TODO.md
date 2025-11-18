# TODO: Make Login and Sign Up buttons functional

- [x] Edit index.html to add Login and Sign Up list items in nav-links ul
- [x] Remove the standalone "Get Started" button from the navbar
- [x] Change Login link to href="LOGIN.html"
- [x] Change Sign Up link to href=".vscode/register.html"
- [x] Add JavaScript to .vscode/register.html for registration handling
- [x] Update links in .vscode/register.html to point to correct files
- [x] Fix user data storage to use object with email as key for consistency
- [x] Ensure login and signup redirect to dashboard after successful authentication

# TODO: Add Paystack Payment Button to Dashboard

- [x] Add Paystack script to dashboard.html head
- [x] Insert payment section after hero in dashboard.html
- [x] Add payment button with onclick handler
- [x] Implement payWithPaystack function using user email from localStorage
- [x] Set amount to 500000 kobo (₦5000), currency NGN
- [x] Include callback and onClose functions
