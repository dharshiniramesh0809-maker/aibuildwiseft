# Aibuildwiseft

Project Title: BuildWise AI – AI-Based Building Material Cost Analyser



Develop a modern, professional, user-friendly, responsive website named BuildWise AI – AI-Based Building Material Cost Analyser.



The main purpose of this website is to help users understand construction material prices, estimate house construction budgets, compare material costs, identify building materials through images, and get construction-related guidance using AI.



The website should be designed for ordinary users, homeowners, and people planning to construct houses.



1. Welcome Page (Landing Page)



Create an attractive welcome page for BuildWise AI.



Include:



- BuildWise AI logo and website name.

- Main heading: "Build Your Dream Home with Smart AI Assistance."

- Subtitle explaining the purpose of the website.

- Attractive construction-related background images.

- A short introduction about AI-powered construction cost analysis.

- Get Started button.

- Login / Sign In button.



The design should look professional with construction-themed colours, such as dark blue, white, grey, and orange.



2. User Login / Sign-In Page



Create a simple login system for users.



Requirements:



- Email address input.

- Six-digit password input.

- Login button.

- No OTP verification.

- No email verification.

- No database connection.

- No actual password authentication.

- Users can enter any valid email address and any six-digit numerical password.

- After entering these details, users should be redirected to the website dashboard.



Important: This is a demonstration website. Login details should not be stored permanently or shared with external services. Use temporary frontend session-based login.



3. Website Overview Page (Dashboard)



After login, display an overview dashboard explaining the purpose and features of BuildWise AI.



Main heading:

"Welcome to BuildWise AI"



Include an introduction explaining how the website helps users make better construction decisions.



Display four main feature cards:



1. Construction Cost Estimator

2. Building Material Cost Analyser

3. AI Chatbot

4. AI Image Recognition



Each card should contain:



- Relevant image or icon.

- Feature name.

- Short description.

- Explore Now button.



Also include a dedicated section called:



Building Materials Available



Display six building materials using the six images uploaded with this prompt.



The six materials are:



1. Cement



- Display the uploaded cement image.

- Explain its purpose in construction.

- Show cement types and brands.

- Display the price per 50 kg bag.



2. Steel



- Display the uploaded steel image.

- Explain its use in building structures.

- Display available steel grades and brands.

- Show the price per kg.



3. Bricks



- Display the uploaded brick image.

- Explain their use in walls and construction.

- Display different brick types.

- Show the price per brick.



4. Sand



- Display the uploaded sand image.

- Explain its use in concrete and plastering.

- Include M-Sand and river sand.

- Show the price per unit.



5. Blue Metal (Coarse Aggregate)



- Display the uploaded stone/aggregate image.

- Explain its importance in concrete construction.

- Include different aggregate sizes.

- Show the price per unit.



6. Tiles



- Display the uploaded tiles image.

- Explain their use in flooring and wall decoration.

- Include different tile types and brands.

- Show the price per square foot.



IMPORTANT:

Use the actual six uploaded JPEG images in the website. Do not replace them with random images or generic icons.



Display each material in an attractive image card with its name, image, description, and View Details button.



4. Construction Cost Estimator



Develop a working construction cost estimation feature.



Allow users to select their house type:



- 1 BHK

- 2 BHK

- 3 BHK

- 4 BHK

- 5 BHK



Allow users to enter:



- Location / City.

- Total built-up area in square feet.

- Number of floors.

- Construction quality.

- Budget preference.



Construction quality options:



1. Low Budget / Basic Standard.

2. Medium Budget / Standard.

3. High Budget / Premium Standard.



After entering the details, calculate and display an estimated construction budget.



Show:



- Estimated total construction cost.

- Material cost.

- Labour cost.

- Cement requirement.

- Steel requirement.

- Sand requirement.

- Brick requirement.

- Blue metal requirement.

- Tiles requirement.



Display the results in a clear table and graphical format.



Include a Download Estimate button and Print Estimate button.



The calculations should be based on configurable construction rates and material requirements. Clearly mention that the results are approximate estimates and not final contractor quotations.



5. Building Material Cost Analyser



Create a separate page for analysing the prices of all six building materials.



Materials:



1. Cement

2. Steel

3. Bricks

4. Sand

5. Blue Metal

6. Tiles



When a user selects a material, display:



- Material image.

- Material name.

- Material description.

- Available brands.

- Current price.

- Price unit.

- Previous price.

- Price comparison.

- Last updated date.



Three-Level Price Comparison



Allow users to compare materials under three categories:



Low Standard



- Budget-friendly products.

- Economical brands.

- Basic quality options.



Medium Standard



- Standard quality products.

- Moderate pricing.

- Popular brands.



High Standard



- Premium-quality products.

- Premium brands.

- Higher pricing.



Display the results in a comparison table.



Example:



Quality| Brand| Price| Unit

Low| Brand A| ₹350| Bag

Medium| Brand B| ₹400| Bag

High| Brand C| ₹450| Bag



These are illustrative values only. Do not present sample prices as verified current market prices.



Price Tracking and Notes



Allow users to:



- View material prices by date.

- Select a material and check its price.

- Compare different brands.

- Write personal notes about materials.

- Save notes temporarily during their session.

- View the date on which prices were last updated.



For genuine current market prices, integrate a reliable price data source or configurable price database. Allow prices to be updated according to the selected city or location.



Do not generate fake live prices.



6. AI Chatbot



Create an interactive AI chatbot for construction-related questions.



Chatbot name: BuildWise AI Assistant.



Users should be able to ask questions such as:



- What is M-Sand?

- What is the difference between river sand and M-Sand?

- Which cement is suitable for house construction?

- How much steel is required for a 2 BHK house?

- What is the difference between AAC blocks and red bricks?

- How can I reduce construction costs?

- What is the current price of cement?

- How much will it cost to construct a 3 BHK house?



Chatbot functionalities:



- Answer construction-related questions.

- Explain building materials.

- Explain material prices.

- Help users understand construction budgets.

- Provide basic construction guidance.

- Explain differences between material types.

- Give simple answers that beginners can understand.



Create an attractive chat interface with:



- Message input box.

- Send button.

- Chat history during the session.

- Suggested questions.

- Clear conversation button.



Connect an AI API to make the chatbot genuinely functional. Do not use hardcoded answers as the only chatbot functionality.



7. AI Image Recognition



Develop an AI-powered building material image recognition feature.



This feature should allow users to upload or capture an image of a building material.



Supported materials:



- Cement

- Steel

- Bricks

- Sand

- Blue Metal

- Tiles



How It Works



1. User opens the AI Image Recognition page.

2. User uploads a building material image.

3. AI analyses the uploaded image.

4. AI identifies the material.

5. Website displays the identified material name.

6. Website displays its description.

7. Website displays its available types and brands.

8. Website displays the corresponding material price information.



Example:



If a user uploads an image of sand:



AI Recognition Result:



Material: Sand



Type: M-Sand / River Sand (where visually identifiable).



Details:



- Used for concrete and plastering.

- Available in different grades.

- Suitable applications.



Price Information:



- Estimated/current available price.

- Price per unit.

- Available quality categories.

- Last updated date.



Include:



- Upload Image button.

- Camera Capture option.

- Analyse Image button.

- Recognition Result section.



IMPORTANT:

Image recognition must use an actual image classification or multimodal AI service. Do not simply identify materials based on the uploaded filename.



If the material cannot be identified confidently, display an appropriate message instead of providing incorrect information.



8. User-Friendly Navigation



Create a navigation bar containing:



- Home

- Overview

- Cost Estimator

- Material Analyser

- AI Chatbot

- Image Recognition

- About Us

- Logout



Make navigation simple and accessible.



9. About Us Page



Include:



Project Name: BuildWise AI.



Project Description:



BuildWise AI is an AI-powered construction assistance platform designed to simplify building material price analysis and house construction budget estimation.



Our website helps users understand construction material costs, compare product quality, estimate house construction budgets, and identify building materials through AI-based image recognition.



Our main objective is to make construction planning easier, smarter, and more accessible.



10. Website Design Requirements



- Modern and professional UI.

- Responsive design for mobile, tablet, and desktop.

- Attractive construction-related images.

- Easy-to-understand content.

- Proper alignment and spacing.

- Interactive buttons.

- Smooth navigation.

- Professional dashboard.

- Material images should be clearly visible.

- Use cards, tables, charts, and graphical representations.

- Consistent colour combinations.

- No broken images or empty pages.



11. Important Functional Requirements



Make sure all the following features actually work:



1. Welcome page navigation.

2. Simple six-digit demo login.

3. Dashboard navigation.

4. Six building material image cards.

5. Material details and price comparison.

6. Three-level quality comparison.

7. Construction cost estimation for 1–5 BHK.

8. User material notes.

9. AI chatbot.

10. AI image recognition.

11. Price update date display.

12. Download and print estimate.



Do not create only a static UI or demonstration screenshots. Implement working functionality wherever possible.



For external AI services and live market prices, use properly configured API integrations. If an API key or reliable price source is unavailable, clearly show that the feature requires configuration rather than displaying fabricated results.



Final Objective



Build a complete, attractive, functional website called BuildWise AI – AI-Based Building Material Cost Analyser.



The website should help users estimate their house construction budget, analyse building material prices, compare quality levels, ask construction-related questions, and identify building materials using uploaded images.



Make the website simple enough for ordinary users to understand and operate without technical knowledge.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://aibuildwiseft.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/d6b2b3f3-0cfe-5d9e-961a-fdf64c8c7a33).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
