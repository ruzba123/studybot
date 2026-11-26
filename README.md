# Study Bot

A responsive, browser-based study toolkit built with HTML5, CSS3 and vanilla JavaScript. It does not use AI, an API, a backend or a database.

## Run locally
1. Extract the `study-bot` folder.
2. Open `index.html` in a modern browser (Chrome recommended).
3. No installation, build step or API key is required.

## Files
- `index.html` — page structure and accessible controls.
- `style.css` — layout, visual design and responsive styling.
- `script.js` — chatbot response matching, quiz banks, flashcards, notes processing and local storage.

## Edit chatbot responses
Open `script.js` and find `const botResponses`. Each entry has:
- `keys`: words or phrases that trigger the response.
- `reply`: the predefined message shown to the user.

Add a new object to the array, for example:
`{ keys: ["homework", "assignment"], reply: "Break the task into smaller steps..." }`

The chatbot checks whether a message contains any listed keyword. It is not an AI chatbot and does not understand context.

## Add quiz questions
Find `const quizBank` in `script.js`. Add a question object to the relevant subject array.

Multiple choice:
`{ q: "Question?", type: "multiple", difficulty: "Easy", options: ["A", "B", "C"], answer: "B", explanation: "Why B is correct." }`

True/false:
`{ q: "Statement.", type: "boolean", difficulty: "Easy", answer: "True", explanation: "Explanation." }`

Short answer:
`{ q: "Question?", type: "short", difficulty: "Medium", answer: "photosynthesis", explanation: "Explanation." }`

For short answers, keep the expected answer concise. Matching ignores capitalisation and basic punctuation but does not accept every possible equivalent wording.

## Add flashcards
Find `const flashBank`. Add a pair to the relevant subject:
`["Question on the front?", "Answer on the back."]`

## Local data
Saved notes, quiz results, flashcard progress and recent tools are stored in this browser's `localStorage`. Data stays in the current browser profile and is not synced to another device. Clearing browser site data may remove it.

## Notes summariser limitation
The summariser ranks sentences using simple word-frequency and sentence-length rules. It does not understand meaning or context. Review its output against the original notes.
