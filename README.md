Assignment For React Developer Intern

Submission Guidelines
Candidates are required to submit their assignment within 3 days from the date the
task is shared.
Submission Format
● A GitHub repository link.
README Requirements
The submission must include a clear README.md with the following details:
● Steps to run the project locally
○ Node version (if applicable)
○ Installation steps
○ Start command
● Assumptions made
○ Any design or implementation decisions
○ Any limitations or trade-offs

Code Quality Expectations
The codebase will be evaluated on:
● Modularity
○ Reusable and well-structured components
● Readability
○ Clean formatting and consistent style
● Proper naming
○ Meaningful variable, function, and component names

Important Notes
● Incomplete submissions or missing README files may not be evaluated
● Late submissions may be disqualified
● Copy-pasted or auto-generated solutions without understanding will be penalized

1. Task 1
Create a "todo" (add Tasks) app with the following criteria.
1. Core Features (Day 1):

Add Tasks: Use a form with an input field to add new tasks.
Display Tasks: Render a list of tasks using component mapping.
Delete Tasks: Implement a button for each task to remove it from the
list.
Mark as Complete: Add a way to toggle task completion status (e.g.,
a checkbox or a "Done" button), visually updating the UI.
2. Advanced Features (Day 2):

Persist Data: Use localStorage to save and retrieve tasks, so they
don't disappear on page refresh.
Filter Tasks: Add buttons to filter tasks (e.g., "All", "Active",
"Completed").
Prioritize Tasks: Allow users to set a priority level for each task.
Styling: Make it visually appealing using CSS modules, styled
components, or a UI library like Tailwind CSS.

2. Task 2
Form Handling & Password Toggle
1. Create a form with the following fields:
○ Name
○ Email
○ ID
○ Password
2. On form submission:
○ Prevent page reload
○ Capture and display submitted form data below the form
3. Add a Show / Hide Password button:
○ Toggles between password and text
4. Basic validation:
○ All fields are required
○ Email must be valid
● Clear form after submission
● Display validation errors inline

3. Task 3
Create a Progress Bar that should fill based on the input percentage value.
1. Create multiple input field that accepts a int value (0–100)
2. Display a single progress bar that:
○ Fills according to the entered int value for all the inputs
○ Show sub bars for all the input below the main bar
○ Updates dynamically
3. Prevent invalid values:
○ Less than 0 → set to 0
○ Greater than 100 → set to 100
● Numeric input handling
● Inline styles based on state
● UI synchronization
● Animate progress bar fill
● Change color based on percentage (e.g., red < 40%, green > 70%)

4. Task 4
Advanced Countdown Timer System
1. Timer Configuration
○ Provide an input field to set the starting time (in seconds)
○ Default value should be 10 seconds
○ Input should:
■ Accept only positive integers
■ Disable while timer is running
2. Timer Controls
Implement the following buttons:
Button Behavior
Start Starts countdown from configured value
Pause Pauses timer without resetting
Resume Continues from paused value
Reset Stops timer and resets to initial value
Buttons must:
● Enable/disable dynamically based on timer state
● Never allow multiple timers to run simultaneously

3. Visual Timer State
○ Display remaining time until millisecond
○ Show timer status text:
■ Running, Paused & Completed
4. When timer reaches 0:
● Automatically stop countdown
● Disable Start / Pause / Resume
● Show “Time’s up!” message
● Hide the Start button permanently
5. Persistent Timer State
If the page refreshes while the timer is running:
■ Timer should resume from the correct remaining time
■ Display Remaining duration
■ Timer status

5. Task 5
Title: Build a Live Search Component with Highlighting
Description:
You are required to build a React component called SearchList that allows

users to search through a predefined list of names. The component should:
1. Contain a text input field for entering the search query.
2. Display the list of names filtered by the search query (case-insensitive).
3. Highlight the part of each name that matches the search query in bold.
4. Display "No matches found" if no names match the query or Count of
matching results.
5. Show the count of matching results above the list.
6. Highlight multiple occurrences
