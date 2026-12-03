# AI Log
<!--
This file is your record of how you worked with AI (Gemini, ChatGPT, or Claude).
Using AI is allowed. Hiding it is not. This log shows your instructor that YOU
reviewed, understood, and made decisions about your code.

WHEN to add an entry:
- Every time you use AI to plan, write, explain, or debug a part of your app.
- Add the entry right after that step works, BEFORE you commit. Don't write it all at the end.

HOW to write an entry:
- Copy the template below and fill it in. Newest entry at the bottom.
- Write in your own words. Short is fine, but be specific.
- "What I changed or rejected" is the most important part. Even small changes count:
  renaming a class, fixing a bug the AI made, simplifying code, or saying no to a suggestion.
- If you used the AI's code exactly as given, write why it was okay and what you checked.

TEMPLATE (copy from here):

## Entry [#]: [Date]
- **User story:** [US# and short title]
- **What I asked:** [Your prompt, or a short summary of it]
- **What the AI suggested:** [1–2 sentences summarizing the AI's answer]
- **What I changed or rejected, and why:** [Your decisions in your own words]
- **How I tested it:** [Which acceptance criteria you checked, and whether each passed]
- **What I learned:** [One new thing you now understand]

EXAMPLE:

## Entry 3: Nov 20, 2026
- **User story:** US1: View today's menu
- **What I asked:** "Show me how to display my menu array as cards on app.html."
- **What the AI suggested:** A forEach loop that builds the cards with innerHTML.
- **What I changed or rejected, and why:** Renamed `.item-card` to `.menu-card` to match
  my CSS. The AI forgot the empty menu case, so I asked for a hint and added a
  "No dishes today yet" message myself.
- **How I tested it:** AC1.1 passed (cards show name, photo, price). AC1.3 passed
  after my fix (empty message shows).
- **What I learned:** forEach runs the same code once for every item in an array.

Minimum of 5 meaningful AI logs.
-->

## Entry 1: December 3, 2026
- **User story:** As a student, I want to write and save important notes, thoughts, ideas, and reminders in one place.
- **What I asked:** I asked the AI to help improve the design and functionality of the MindSet website, particularly the Notes feature.
- **What the AI suggested:** The AI suggested improving the layout, adjusting card sizes and spacing, and making the Save, Edit, and Delete buttons work properly.
- **What I changed or rejected, and why:** I changed the CSS styling and JavaScript functionality to match the website's yellow, orange, black, and white theme. I rejected designs that made the note cards too large.
- **How I tested it:** I tested the Notes page by creating, saving, editing, and deleting notes. I also refreshed the page to check if saved notes remained.
- **What I learned:** I learned how to use AI suggestions to improve my code, adjust CSS properties, and make website features more user-friendly.

## Entry 2: December 3, 2026
- **User story:** As a student, I want to create and save custom questions with their corresponding answers, so that I can build personalized review materials.
- **What I asked:** I asked the AI to help create and improve the Create Question page and its functionality.
- **What the AI suggested:** The AI suggested adding Multiple Choice and Identification question types, input fields for questions and answers, and a Save button.
- **What I changed or rejected, and why:** I adjusted the page layout and styling to match the MindSet theme. I also changed the question selection design to make the selected option more visible.
- **How I tested it:** created different types of questions, entered their answers, saved them, and checked if they appeared correctly in the saved questions list.
- **What I learned:** I learned how to use JavaScript to handle different question types, save question details, and manage user input.

## Entry 3: December 3, 2026
- **User story:** As a student, I want to view and edit my saved questions, so that I can review my question bank and fix any errors.
- **What I asked:** I asked the AI to help implement the View and Edit functions for saved questions
- **What the AI suggested:** The AI suggested displaying saved questions in a list and adding an Edit button to update question details.
- **What I changed or rejected, and why:** sted the layout and button designs to match the existing website and make the question list easier to understand.
- **How I tested it:** I saved questions, opened the question list, edited existing questions, and checked if the updated details appeared correctly.
- **What I learned:** I learned how to retrieve saved data, update existing records, and display changes using JavaScript.

## Entry 4: December 3, 2026
- **User story:** As a student, I want to delete saved questions, so that I can remove items I no longer need to study.
- **What I asked:** I asked the AI to help add a Delete function for saved questions.
- **What the AI suggested:** The AI suggested adding a Delete button and a confirmation popup before removing a question.
- **What I changed or rejected, and why:** I customized the confirmation popup to match the MindSet website's colors and rounded design.
- **How I tested it:** I deleted unnecessary questions and checked if they were immediately removed from the saved questions list.
- **What I learned:** I learned how to delete stored data using JavaScript and create confirmation messages to prevent accidental deletion.

## Entry 5: December 3, 2026
- **User story:** As a student, I want to start a randomized quiz using my saved questions, so that I can actively test my knowledge on my own materials.
- **What I asked:** I asked the AI to help implement the Start Quiz function using the questions I created and saved.
- **What the AI suggested:** The AI suggested retrieving saved questions, randomizing their order, displaying them one at a time, and allowing students to select or enter answers.
- **What I changed or rejected, and why:** I adjusted the quiz interface and button designs to match the MindSet theme and make the quiz easier to navigate
- **How I tested it:** I started a quiz and checked if saved questions appeared in random order and if I could answer them correctly.
- **What I learned:** I learned how to use JavaScript to randomize questions, display quiz content, and handle user answers.