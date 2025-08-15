# Skeuomorphic Interactive Keys in Framer

This is a React recreation of the interactive keys Rive demo originally created by Voicu Apostol, featured on Framer University. The project demonstrates how to build skeuomorphic interactive elements with realistic depth and animations using React and Framer Motion.

## Features

- **Skeuomorphic Design**: Realistic 3D button effects with gradients and shadows
- **Interactive Animations**: Smooth hover and click animations using Framer Motion
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Modern UI**: Dark theme with glassmorphism effects

## Technologies Used

- React 18
- Framer Motion (for animations)
- Lucide React (for icons)
- CSS3 (for skeuomorphic styling)

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd framer-project
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## How It Works

The skeuomorphic effect is achieved through:

1. **Gradients**: Multiple gradient layers create depth
2. **Box Shadows**: Outer and inner shadows simulate 3D appearance
3. **Transform Effects**: Subtle translations on press create realistic feedback
4. **Framer Motion**: Smooth animations between states

## Key Components

- `KeyButton`: Interactive skeuomorphic button component
- `motion.div`: Animated containers with entrance animations
- CSS gradients and shadows for realistic depth

## Animations

- **Entrance Animations**: Staggered fade-in effects for page elements
- **Hover Effects**: Scale and shadow changes on hover
- **Press Animations**: Realistic button press with shadow changes
- **State Transitions**: Smooth transitions between default and pressed states

## Credits

- Original concept by Voicu Apostol
- Recreated by Nandi Muzsik for Framer University
- React implementation with modern animations

## License

This project is open source and available under the [MIT License](LICENSE).
