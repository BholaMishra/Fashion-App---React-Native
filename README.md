# Fashion App - React Native

A fashion wardrobe management app built with React Native and Expo, replicating the UI/UX shown in the reference screenshots.

## Features

- **Collections Tab**: Browse fashion collections with categories (Work, Leisure, Party)
- **Items Tab**: View individual clothing items with filtering options
- **Outfits Tab**: Complete outfit combinations with accessories
- **Responsive Design**: Works on mobile and web platforms
- **Smooth Animations**: Buttery smooth transitions and interactions
- **Filter System**: Real-time filtering by type, style, mood, and color

## Screenshots Implementation

The app replicates the exact UI shown in the provided screenshots:

1. **Collections View**: Grid layout with featured items, collection categories, and proper spacing
2. **Items View**: Masonry-style grid with filter chips and item details
3. **Outfits View**: Outfit combinations with accessories and tags
4. **Navigation**: Bottom tab navigation with proper styling

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Expo CLI

### Step-by-Step Installation

1. **Create the project directory**
   ```bash
   mkdir FashionApp
   cd FashionApp
   ```

2. **Initialize Expo project**
   ```bash
   npx create-expo-app . --template blank
   ```

3. **Install dependencies**
   ```bash
   npm install @expo/vector-icons react-native-reanimated react-native-gesture-handler @react-navigation/native @react-navigation/bottom-tabs expo-linear-gradient
   npx expo install react-native-safe-area-context react-native-screens
   ```

4. **Create project structure**
   ```bash
   mkdir -p src/screens src/components
   ```

5. **Copy the provided files:**
   - `App.js` (main app file)
   - `src/screens/SavedScreen.js`
   - `src/components/CollectionsTab.js`
   - `src/components/ItemsTab.js`
   - `src/components/OutfitsTab.js`
   - `package.json`
   - `app.json`
   - `babel.config.js`

6. **Start the development server**
   ```bash
   npx expo start
   ```

7. **Run on different platforms**
   ```bash
   # For web
   npx expo start --web
   
   # For iOS (requires iOS simulator)
   npx expo start --ios
   
   # For Android (requires Android emulator)
   npx expo start --android
   ```

## Project Structure

```
FashionApp/
├── App.js                          # Main application entry point
├── src/
│   ├── screens/
│   │   └── SavedScreen.js          # Main screen with tab navigation
│   └── components/
│       ├── CollectionsTab.js       # Collections view component
│       ├── ItemsTab.js             # Items grid component
│       └── OutfitsTab.js           # Outfits combination component
├── package.json                    # Dependencies and scripts
├── app.json                        # Expo configuration
├── babel.config.js                 # Babel configuration
└── README.md                       # This file
```

## Components Overview

### SavedScreen.js
- Main container with tab navigation
- Handles active tab state
- Renders appropriate tab content
- Includes floating add button

### CollectionsTab.js
- Collection categories with icons
- Featured items grid layout
- Add new collection functionality
- Masonry-style item arrangement

### ItemsTab.js
- Filter chips for type, style, mood, color
- Grid layout for clothing items
- Item cards with images and details
- Bookmark functionality

### OutfitsTab.js
- Complete outfit combinations
- Dress + accessories layout
- Top + bottom + accessories layout
- Tag system for outfit categorization

## State Management

- Uses React's built-in `useState` for component state
- Filter selections stored in local state
- Mock data hardcoded for demonstration
- Client-side filtering implementation

## Animations Implemented

- Smooth tab transitions
- Card entrance animations
- Hover effects on interactive elements
- Scroll-based animations
- Micro-interactions on chip toggles

## Design Features

- **Color Scheme**: Neutral colors with accent colors (#FF6B6B)
- **Typography**: System fonts with appropriate weights
- **Shadows**: Subtle shadows for depth
- **Spacing**: Consistent 20px margins and proper grid gaps
- **Responsiveness**: Adapts to different screen sizes

## Mock Data

The app uses hardcoded mock data including:
- Fashion items with categories and tags
- Outfit combinations
- Collection categories
- Filter options

## Assumptions & Limitations

1. **Images**: Using Unsplash placeholder images
2. **Data**: All data is mocked and stored client-side
3. **Filters**: Client-side filtering only
4. **Navigation**: Simple tab navigation (no deep linking)
5. **Authentication**: No user authentication implemented
6. **Backend**: No backend integration

## Web Compatibility

The app is built with React Native Web compatibility:
- Runs smoothly in web browsers
- Responsive design for different screen sizes
- Touch and mouse interactions supported
- Optimized for both mobile and desktop viewing

## Running the App

### Expo Snack (Web)
You can run this app directly in Expo Snack for web preview:
1. Go to [snack.expo.dev](https://snack.expo.dev)
2. Create a new snack
3. Copy the code from the provided files
4. The app will run in the web preview

### Local Development
```bash
# Clone or create the project
npx create-expo-app FashionApp --template blank
cd FashionApp

# Install dependencies
npm install

# Start development server
npx expo start --web
```

## Future Enhancements

- Backend integration for data persistence
- User authentication and profiles
- Advanced filtering and search
- Outfit recommendation engine
- Social features (sharing outfits)
- Shopping integration
- AR try-on features

## Support

For any issues or questions, please refer to:
- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [React Navigation Documentation](https://reactnavigation.org/)