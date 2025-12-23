# ThinkQuest - Quiz App

A modern, interactive trivia quiz application built with vanilla HTML, CSS, and JavaScript. Test your knowledge across multiple categories with customizable difficulty levels and question types.

![ThinkQuest Quiz App](img/screenshot.png)

## Features

- 🎯 **Customizable Quizzes**: Choose the number of questions (1-20), difficulty level, and question type
- 📚 **Multiple Categories**: 
  - General Knowledge
  - Science & Technology
  - History & Politics
  - Anime & Entertainment
  - Coding & Web Development
- 🌓 **Dark/Light Mode**: Toggle between themes with persistent preference storage
- 📊 **Progress Tracking**: Visual progress bar and question counter during the quiz
- ✅ **Instant Feedback**: Immediate correct/incorrect feedback for each answer
- 📈 **Score Display**: Detailed score breakdown with performance feedback
- 📝 **Quiz History**: Review your previous quiz attempts with detailed question analysis
- 📱 **Responsive Design**: Fully responsive layout that works on all devices
- 🎨 **Modern UI**: Beautiful gradient designs and smooth animations

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Custom styling with CSS variables for theming
- **JavaScript (ES6+)**: Vanilla JavaScript with async/await
- **Bootstrap 5.3.7**: For responsive grid and components
- **Font Awesome 6.4.0**: For icons
- **Google Fonts (Poppins)**: For typography
- **Open Trivia Database API**: For quiz questions

## Getting Started

### Prerequisites

No build tools or dependencies required! Just a modern web browser.

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd "Open Trivia Quiz"
```

2. Open `index.html` in your web browser:
   - Simply double-click the file, or
   - Use a local server (recommended):
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Node.js (if you have http-server installed)
     npx http-server
     
     # Using PHP
     php -S localhost:8000
     ```

3. Navigate to `http://localhost:8000` in your browser

## Usage

1. **Setup Your Quiz**:
   - Enter the number of questions (1-20)
   - Select difficulty level (Easy, Medium, Hard)
   - Choose question type (MCQ or True/False)
   - Select a category

2. **Take the Quiz**:
   - Read each question carefully
   - Click on your answer choice
   - Click "Check" to verify your answer
   - View instant feedback (Correct/Wrong)
   - Click "Next Question" to continue

3. **View Results**:
   - See your final score and percentage
   - Get performance feedback
   - Review your quiz history
   - Start a new quiz anytime

## Project Structure

```
Open Trivia Quiz/
│
├── index.html          # Main HTML file
├── css/
│   └── index.css      # All styling and theme variables
├── js/
│   └── index.js       # Application logic and API integration
├── img/
│   ├── icon.png       # Favicon
│   ├── logo.png       # Application logo
│   ├── question.png   # Question illustration
│   ├── result.png     # Result illustration
│   ├── screenshot.png # Project screenshot
│   └── wave.svg       # Background wave pattern
└── README.md          # This file
```

## Key Features Explained

### Theme Management
- Persistent theme storage using localStorage
- Smooth transitions between light and dark modes
- Theme toggle button in the navigation

### Quiz Logic
- Fetches questions from Open Trivia Database API
- Shuffles answer options randomly
- Tracks user answers and calculates scores
- Stores quiz history in localStorage

### Quiz History
- Saves complete quiz data including:
  - Questions and answers
  - User selections
  - Score and performance metrics
  - Date and time
- Detailed review modal showing:
  - Quiz summary
  - Question-by-question breakdown
  - Correct/incorrect indicators

## API Integration

The app uses the [Open Trivia Database API](https://opentdb.com/):
- **Endpoint**: `https://opentdb.com/api.php`
- **Parameters**:
  - `amount`: Number of questions (1-20)
  - `category`: Category ID
  - `difficulty`: easy, medium, or hard
  - `type`: multiple (MCQ) or boolean (True/False)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Any modern browser with ES6+ support

## Customization

### Changing Colors
Edit CSS variables in `css/index.css`:
```css
:root {
  --red: #E63946;
  --yellow: #F9C852;
  --blue: #495787;
  --green: #43AA8B;
  --purple: #9068BA;
}
```

### Adding Categories
1. Add a new category card in `index.html`
2. Update the category data attribute with the Open Trivia DB category ID
3. Add corresponding CSS styling in `css/index.css`

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available for educational purposes.

## Credits

- **Developer**: Sam Elkane A. Maneclang
- **Quiz Data**: Powered by [Open Trivia Database](https://opentdb.com/)
- **Icons**: Font Awesome
- **Fonts**: Google Fonts (Poppins)

## Acknowledgments

Special thanks to the Open Trivia Database for providing free quiz questions through their public API.

---

**Enjoy testing your knowledge with ThinkQuest!** 🎓✨

