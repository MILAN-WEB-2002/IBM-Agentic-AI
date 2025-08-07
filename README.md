# 🎓 EduBot - AI Educational Assistant

An interactive AI-powered chatbot focused on promoting Quality Education (UN Sustainable Development Goal 4), built with modern web technologies and designed to integrate with Google's Gemini API and LangGraph for intelligent conversation management.

## 🌟 Features

### Current Features
- **Modern Chat Interface**: Clean, responsive design with smooth animations
- **Quick Action Buttons**: Pre-defined topics for easy navigation
- **Real-time Typing Indicators**: Visual feedback during bot responses
- **Message Persistence**: Conversations saved in localStorage
- **Accessibility**: Keyboard navigation, screen reader support, and high contrast mode
- **Mobile Responsive**: Optimized for all device sizes
- **Help System**: Built-in guidance and tips

### Educational Topics Covered
- 📚 **Student Resources**: Study materials, tools, and academic support
- 🎯 **Career Guidance**: Career paths, assessment, and planning
- 💰 **Scholarships**: Financial aid opportunities and application tips
- 💻 **Learning Platforms**: Online courses and educational tools
- 🏛️ **Educational Policies**: Government initiatives and programs

## 🛠️ Tech Stack

### Frontend
- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Modern styling with CSS Grid, Flexbox, and custom properties
- **JavaScript (ES6+)**: Vanilla JS with modular class-based architecture
- **Font Awesome**: Icons for enhanced UI
- **Google Fonts**: Inter font family for modern typography

### Planned Backend Integration
- **Gemini API**: Google's advanced generative AI for dynamic responses
- **LangGraph**: Multi-step conversation management and branching logic
- **Flask/Node.js**: Backend server for API management
- **WebSocket**: Real-time communication (optional)

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies required for frontend

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd edubot-frontend
   ```

2. **Open the application**
   ```bash
   # Using Python's built-in server
   python -m http.server 8000
   
   # Or using Node.js
   npx serve .
   
   # Or simply open index.html in your browser
   ```

3. **Access the application**
   - Open your browser and navigate to `http://localhost:8000`
   - The chat interface will load immediately

### Development Setup

1. **File Structure**
   ```
   edubot-frontend/
   ├── index.html          # Main HTML file
   ├── styles.css          # CSS styles and responsive design
   ├── script.js           # JavaScript functionality
   └── README.md           # Project documentation
   ```

2. **Customization**
   - Modify `styles.css` to change colors, fonts, or layout
   - Update `script.js` to add new response patterns
   - Edit `index.html` to modify the UI structure

## 🎯 Usage

### Basic Interaction
1. **Start a conversation**: Type your message and press Enter or click Send
2. **Use quick actions**: Click on topic buttons for instant responses
3. **Navigate with keyboard**: Use Tab, Enter, and Escape keys
4. **Get help**: Click the Help button for guidance

### Sample Conversations
```
User: "I need help finding study resources"
Bot: Provides comprehensive list of academic resources and study tools

User: "What career options are available in STEM?"
Bot: Explains different STEM career paths and guidance

User: "How do I find scholarships?"
Bot: Lists scholarship types, sources, and application tips
```

## 🔧 Configuration

### Customizing Responses
Edit the `generateResponse()` method in `script.js` to add new response patterns:

```javascript
generateResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    if (message.includes('your-topic')) {
        return `Your custom response here...`;
    }
    
    // Default response
    return `Default response...`;
}
```

### Styling Customization
Modify CSS custom properties in `styles.css`:

```css
:root {
    --primary-color: #your-color;
    --accent-color: #your-accent;
    /* Add more custom properties */
}
```

## 🚧 Future Development

### Phase 1: Backend Integration
- [ ] Set up Flask/Node.js server
- [ ] Integrate Gemini API for dynamic responses
- [ ] Implement LangGraph conversation flows
- [ ] Add user session management

### Phase 2: Advanced Features
- [ ] Voice input and speech synthesis
- [ ] File upload and document analysis
- [ ] Multi-language support
- [ ] User authentication and profiles

### Phase 3: Enhanced AI Capabilities
- [ ] Personalized learning paths
- [ ] Progress tracking and recommendations
- [ ] Integration with educational databases
- [ ] Advanced conversation memory

### Phase 4: Scalability
- [ ] Database integration for persistent storage
- [ ] Multi-user support
- [ ] Analytics and insights
- [ ] Mobile app development

## 🎨 Design System

### Color Palette
- **Primary**: Blue (#2563eb) - Trust and education
- **Accent**: Orange (#f59e0b) - Energy and creativity
- **Success**: Green (#10b981) - Achievement
- **Error**: Red (#ef4444) - Alerts and warnings

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700
- **Responsive**: Scales appropriately on all devices

### Components
- **Buttons**: Consistent styling with hover effects
- **Messages**: Distinct user and bot message styles
- **Modals**: Accessible overlay dialogs
- **Forms**: Clean input fields with validation

## 🔒 Accessibility

### Features Implemented
- **Keyboard Navigation**: Full keyboard support
- **Screen Reader**: Semantic HTML and ARIA labels
- **High Contrast**: Support for high contrast mode
- **Reduced Motion**: Respects user motion preferences
- **Focus Management**: Clear focus indicators

### WCAG Compliance
- **Level AA**: Meets WCAG 2.1 AA standards
- **Color Contrast**: Sufficient contrast ratios
- **Text Scaling**: Supports up to 200% zoom
- **Alternative Text**: Icons have appropriate labels

## 🤝 Contributing

### Development Guidelines
1. **Code Style**: Follow existing patterns and conventions
2. **Accessibility**: Ensure all features are accessible
3. **Testing**: Test on multiple browsers and devices
4. **Documentation**: Update README for new features

### Pull Request Process
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **UN Sustainable Development Goals**: For the educational mission
- **Google Gemini API**: For AI capabilities
- **LangGraph**: For conversation management
- **Font Awesome**: For beautiful icons
- **Google Fonts**: For typography

## 📞 Support

For questions, issues, or contributions:
- **Issues**: Create an issue on GitHub
- **Discussions**: Use GitHub Discussions
- **Email**: [Your Email]

---

**Made with ❤️ for Quality Education**

*Empowering learners worldwide through AI-driven educational assistance.* 

---

## 🐍 Backend Setup (Flask)

### 1. Install dependencies
```bash
cd backend
pip install -r requirements.txt
```

### 2. Set your Gemini API key (securely)
Create a `.env` file or set the environment variable in your shell:
```bash
export GEMINI_API_KEY=your-gemini-api-key-here
```

### 3. Run the Flask server
```bash
python app.py
```

The backend will be available at `http://localhost:5000`.

--- 