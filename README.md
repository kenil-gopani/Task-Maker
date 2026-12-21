# Task

Welcome to the **Task-Maker** project! This repository is a demonstration of a simple web page, showcasing foundational web development skills using HTML. It's designed as a starting point for beginners and a refresher for seasoned developers.

## 🌐 Live Demo

Explore the live version of the project here:
🔗 [kenil-gopani.github.io/Task-Maker](https://kenil-gopani.github.io/Task-Maker/)

## 🛠️ Features

* **Responsive Design**: Ensures compatibility across various devices.
* **Clean Layout**: Simple and intuitive user interface.
* **Semantic HTML**: Uses meaningful HTML5 elements for better accessibility and SEO.
* **Automatic task summaries**: Formatting tasks uses Gemini cloud AI when you provide an API key, otherwise on-device browser AI when available, with a transparent local fallback.

To use cloud AI, add a Gemini API key in the form. The key and task text are sent directly from your browser to Google and are kept only in the current page session; they are not saved by this app. Without a key, the app tries on-device browser AI, then shows a quick summary based on the number and names of your tasks if browser AI is unavailable.

## 📁 Project Structure

```
Task/
│
├── LICENSE
├── README.md
└── index.html

```

* `index.html`: The main HTML file rendering the web page.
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
