# AI-Powered Travel Planning Platform for India

A comprehensive AI-driven travel planning platform designed specifically for exploring India's rich cultural heritage. Built with React, TypeScript, Tailwind CSS, and powered by Lovable Cloud backend services.

## 🚀 Features

### Core Functionality
- **AI-Powered Itinerary Generation**: Uses Lovable AI (Gemini 2.5 Flash) to create personalized travel plans
- **Interactive Onboarding**: Smart preference collection with visual selection
- **Beautiful Itinerary Viewer**: Detailed day-by-day plans with maps and activities
- **Real-time Re-planning**: AI-powered modifications based on user feedback
- **Budget Optimization**: Intelligent cost estimation and breakdown
- **Cultural Insights**: Deep local knowledge and heritage information

### Technical Features
- **Responsive Design**: Mobile-first approach with elegant animations
- **Real-time Updates**: Supabase realtime for collaborative planning
- **SEO Optimized**: Comprehensive meta tags and semantic HTML
- **Performance Optimized**: Lazy loading and efficient rendering
- **Accessibility**: WCAG compliant with keyboard navigation

## 🛠 Technology Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for lightning-fast development
- **Tailwind CSS** with custom design system
- **Shadcn/ui** components with custom variants
- **Lucide React** for icons
- **React Router** for navigation

### Backend (Lovable Cloud)
- **Supabase** for database and authentication
- **Edge Functions** for serverless API endpoints
- **Lovable AI Gateway** for AI-powered features
- **Real-time subscriptions** for live updates

## 🎨 Design System

### Color Palette
- **Primary**: Saffron orange (`hsl(25 88% 55%)`) - India's iconic color
- **Heritage**: Terracotta (`hsl(15 65% 45%)`) - Ancient architecture
- **Accent**: Deep indigo (`hsl(220 60% 25%)`) - Royal heritage
- **Nature**: Forest green (`hsl(140 50% 35%)`) - Natural beauty

### Animations
- Smooth entrance animations with `slide-up` and `fade-in`
- Hover effects with `glow` shadows
- Interactive state transitions
- Loading states with proper feedback

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Lovable account (for backend services)

### Installation

1. **Clone the repository**
```bash
git clone <YOUR_GIT_URL>
cd <YOUR_PROJECT_NAME>
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Open your browser**
Navigate to `http://localhost:8080`

## 📱 Usage Examples

### Basic Itinerary Generation

**Input Example:**
```json
{
  "user": {
    "name": "Priya Sharma",
    "travellers": 4,
    "kids_ages": [8, 11],
    "language": "en",
    "preferences": ["culture", "heritage", "moderate_pace"]
  },
  "constraints": {
    "budget": 50000,
    "currency": "INR",
    "start_date": "2026-01-10",
    "end_date": "2026-01-20",
    "region": "Rajasthan",
    "max_daily_travel_minutes": 240
  }
}
```

**Expected Output:**
- Detailed 10-day Rajasthan itinerary
- Budget breakdown with cost optimization
- Cultural insights and local recommendations
- Safety guidelines and emergency contacts
- Weather considerations and packing tips

### API Endpoints

#### Generate Itinerary
```bash
POST /functions/v1/generate-itinerary
Content-Type: application/json

{
  "userPreferences": {
    "name": "Test User",
    "travelers": 4,
    "preferences": ["culture", "heritage"]
  },
  "constraints": {
    "budget": 50000,
    "region": "Rajasthan",
    "start_date": "2026-01-10",
    "end_date": "2026-01-20"
  }
}
```

**Response:**
```json
{
  "success": true,
  "itinerary": {
    "id": "trip_1234567890",
    "title": "Rajasthan Cultural Journey",
    "duration": 10,
    "budget": 50000,
    "summary": "A 10-day exploration...",
    "days": [...],
    "budget_breakdown": {...},
    "travel_tips": [...],
    "emergency_info": {...}
  }
}
```

## 🗺 Supported Destinations

### Currently Available
- **Rajasthan**: Jaipur, Jodhpur, Udaipur
  - Royal palaces and forts
  - Desert experiences
  - Cultural performances
  - Traditional cuisine

### Coming Soon
- **Kerala**: Backwaters and spice routes
- **Himachal Pradesh**: Mountain adventures
- **Goa**: Beach and heritage combination
- **Karnataka**: Technology and tradition blend

## 🎯 Sample Test Cases

### Test Case 1: Family Rajasthan Trip
```bash
curl -X POST "https://[project-ref].supabase.co/functions/v1/generate-itinerary" \
  -H "Content-Type: application/json" \
  -d '{
    "userPreferences": {
      "name": "Kumar Family",
      "travelers": 4,
      "kids_ages": [8, 12],
      "language": "en",
      "preferences": ["culture", "family", "moderate_pace"]
    },
    "constraints": {
      "budget": 50000,
      "currency": "INR",
      "start_date": "2026-01-10",
      "end_date": "2026-01-20",
      "region": "Rajasthan",
      "max_daily_travel_minutes": 240
    }
  }'
```

### Test Case 2: Budget Constraint Scenario
- Input: ₹25,000 for 7 days
- Expected: Alternative suggestions with budget optimization
- Output: Shorter trip or increased budget recommendations

### Test Case 3: Luxury Experience
- Input: ₹150,000 for 14 days
- Expected: Premium accommodations and exclusive experiences
- Output: Heritage hotels and private tours

## 🔧 Configuration

### Environment Variables
```bash
# Automatically configured by Lovable Cloud
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_key
VITE_SUPABASE_PROJECT_ID=your_project_id

# AI Gateway (auto-configured)
LOVABLE_API_KEY=auto_generated_key
```

### Database Schema
The platform uses several optimized tables:
- `itineraries`: Store generated travel plans
- `user_preferences`: Save user travel preferences
- `destinations`: Regional data and attractions
- `reviews`: User feedback and ratings

## 🌐 Multilingual Support

### Current Languages
- **English**: Primary interface language
- **Hindi**: Regional language support

### Implementation
```typescript
// i18n placeholders implemented
const messages = {
  en: {
    welcome: "Discover India with AI-Powered Magic",
    generate: "Plan Your Journey"
  },
  hi: {
    welcome: "AI-संचालित जादू के साथ भारत की खोज करें",
    generate: "अपनी यात्रा की योजना बनाएं"
  }
};
```

## 🔒 Safety & Security

### Built-in Safety Features
- **Emergency Contacts**: Tourist helpline (1363), Police (100), Medical (108)
- **Cultural Guidelines**: Respectful travel recommendations
- **Health Considerations**: Regional health and safety tips
- **Travel Advisories**: Weather and seasonal considerations

### Data Security
- Secure API endpoints with CORS protection
- Input validation and sanitization
- Rate limiting for AI API calls
- No sensitive data logged

## 📈 Performance Metrics

### Target Performance
- **Itinerary Generation**: ≤ 120 seconds for 7-day trips
- **Real-time Updates**: < 60 seconds sync time
- **Page Load**: < 3 seconds first contentful paint
- **Mobile Performance**: 90+ Lighthouse score

### Monitoring
- AI API rate limit handling
- Error tracking and recovery
- User engagement analytics
- Performance optimization

## 🤝 Contributing

### Development Workflow
1. Create feature branch from main
2. Implement changes with tests
3. Run linting and type checks
4. Submit pull request with description
5. Code review and merge

### Code Standards
- TypeScript strict mode
- ESLint + Prettier formatting
- Component-based architecture
- Responsive design principles

## 📄 License

This project is built on Lovable platform with proprietary AI integration.

## 🆘 Support

### Getting Help
- **Lovable Community**: Discord support channel
- **Documentation**: [docs.lovable.dev](https://docs.lovable.dev)
- **Bug Reports**: GitHub issues
- **Feature Requests**: Lovable feedback system

### Common Issues
- **Build Errors**: Check Node.js version compatibility
- **AI Timeouts**: Verify Lovable AI credits and rate limits
- **Styling Issues**: Ensure Tailwind CSS compilation

---

**Built with ❤️ for exploring Incredible India**

*Experience the magic of AI-powered travel planning and discover India's hidden gems with confidence and cultural authenticity.*