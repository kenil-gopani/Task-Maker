# Task

Welcome to the **Task-Maker** project! This repository is a demonstration of a simple web page, showcasing foundational web development skills using HTML. It's designed as a starting point for beginners and a refresher for seasoned developers.

## 🌐 Live Demo

Explore the live version of the project here:
🔗 [kenil-gopani.github.io/Task-Maker](https://kenil-gopani.github.io/Task-Maker/)

## 🛠️ Features

* **Responsive Design**: Ensures compatibility across various devices.
* **Clean Layout**: Simple and intuitive user interface.
* **Semantic HTML**: Uses meaningful HTML5 elements for better accessibility and SEO.
* **Automatic task summaries**: Formatting tasks uses Gemini cloud AI through a Firebase Cloud Function, otherwise on-device browser AI when available, with a transparent local fallback.

The Gemini API key is stored in Firebase Secret Manager and never sent to the browser. Cloud summaries send task text to Google; avoid entering sensitive information. The cloud function requires Firebase Authentication and App Check. If cloud AI is unavailable or not configured, the app tries on-device browser AI, then shows a quick task-count summary.

## 📁 Project Structure

```
Task/
│
├── LICENSE
├── firebase.json
├── functions/
│   ├── index.js
│   ├── gemini.js
│   └── package.json
├── README.md
└── index.html

```

* `index.html`: The main HTML file rendering the web page.
* `functions/`: Firebase Cloud Function that securely calls Gemini.
* `firebase.json`: Firebase deployment configuration.
* `README.md`: Documentation providing an overview of the project.

## 🚀 Getting Started

To view or modify the project locally:

1. **Clone the repository**:

   ```bash
   git clone https://github.com/kenil-gopani/Task-Maker.git
   ```

2. **Navigate to the project directory**:

   ```bash
   cd Task-Maker
   ```

3. **Open `index.html` in your preferred web browser**. Enter tasks and select **Format** to generate the summary and preview.

## ☁️ Configure cloud AI

Cloud AI needs a Firebase project with billing enabled, Anonymous Authentication enabled, and Firebase App Check configured for reCAPTCHA v3. Register `kenil-gopani.github.io` as an allowed App Check domain, then set the resulting **public** site key in the `appCheckSiteKey` constant in `index.html`. The site key is safe to publish; the Gemini API key is not.

Install and authenticate the Firebase CLI, then set the Gemini key through its interactive Secret Manager prompt and deploy the function:

```bash
firebase login
firebase functions:secrets:set GEMINI_API_KEY --project taskformatterapp
firebase deploy --only functions:summarizeTasks --project taskformatterapp
```

Do not put the Gemini key in `index.html`, source control, or a command-line argument. Install function dependencies and run the focused tests with:

```bash
npm --prefix functions ci
npm --prefix functions test
```

## 📌 Future Enhancements

* Incorporate CSS for enhanced styling.
* Add JavaScript for interactive features.
* Expand the project to include multiple pages or components.

## 🤝 Contributing

Contributions are welcome! If you'd like to improve this project:

1. Fork the repository.
2. Create a new branch: `git checkout -b feature/YourFeature`.
3. Commit your changes: `git commit -m 'Add your feature'`.
4. Push to the branch: `git push origin feature/YourFeature`.
5. Open a pull request detailing your changes.

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).

---

Feel free to customize this `README.md` further to align with any additional features or information you'd like to highlight. If you need assistance with integrating CSS, JavaScript, or deploying the project using GitHub Pages, don't hesitate to ask!
