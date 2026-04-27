// import { motion, AnimatePresence } from "framer-motion";
// import { useState, useEffect } from "react";

// const themes = [
//   {
//     id: 'spacey',
//     name: 'Spacey',
//     icon: '🌌',
//     colors: {
//       primary: '#667eea',
//       secondary: '#764ba2',
//       accent: '#f093fb',
//       background: '#000000',
//       surface: 'rgba(255, 255, 255, 0.1)',
//       text: '#ffffff',
//       particles: ['#ffffff', '#667eea', '#764ba2', '#f093fb']
//     }
//   },
//   {
//     id: 'dark',
//     name: 'Dark',
//     icon: '🌙',
//     colors: {
//       primary: '#3b82f6',
//       secondary: '#1e40af',
//       accent: '#06b6d4',
//       background: '#0f172a',
//       surface: 'rgba(255, 255, 255, 0.05)',
//       text: '#f1f5f9',
//       particles: ['#ffffff', '#3b82f6', '#06b6d4', '#8b5cf6']
//     }
//   },
//   {
//     id: 'light',
//     name: 'Light',
//     icon: '☀️',
//     colors: {
//       primary: '#6366f1',
//       secondary: '#8b5cf6',
//       accent: '#ec4899',
//       background: '#ffffff',
//       surface: 'rgba(0, 0, 0, 0.05)',
//       text: '#1f2937',
//       particles: ['#6366f1', '#8b5cf6', '#ec4899', '#06b6d4']
//     }
//   }
// ];

// const ThemeToggle = ({ onThemeChange }) => {
//   const [currentTheme, setCurrentTheme] = useState(0);
//   const [isOpen, setIsOpen] = useState(false);

//   useEffect(() => {
//     // Apply theme to document
//     const theme = themes[currentTheme];
//     document.documentElement.style.setProperty('--theme-primary', theme.colors.primary);
//     document.documentElement.style.setProperty('--theme-secondary', theme.colors.secondary);
//     document.documentElement.style.setProperty('--theme-accent', theme.colors.accent);
//     document.documentElement.style.setProperty('--theme-background', theme.colors.background);
//     document.documentElement.style.setProperty('--theme-surface', theme.colors.surface);
//     document.documentElement.style.setProperty('--theme-text', theme.colors.text);
    
//     // Update body background
//     document.body.style.backgroundColor = theme.colors.background;
//     document.body.style.color = theme.colors.text;
    
//     // Notify parent component
//     if (onThemeChange) {
//       onThemeChange(theme);
//     }
//   }, [currentTheme, onThemeChange]);

//   const handleThemeChange = (index) => {
//     setCurrentTheme(index);
//     setIsOpen(false);
//   };

//   return (
//     <div className="fixed top-20 right-6 z-50">
//       <motion.div
//         className="relative"
//         initial={{ opacity: 0, scale: 0.8 }}
//         animate={{ opacity: 1, scale: 1 }}
//         transition={{ delay: 1, duration: 0.5 }}
//       >
//         {/* Main Toggle Button */}
//         <motion.button
//           className="w-14 h-14 rounded-full backdrop-blur-md border border-white/20 flex items-center justify-center text-2xl cursor-pointer relative overflow-hidden"
//           style={{
//             background: themes[currentTheme].id === 'light' 
//               ? 'rgba(0, 0, 0, 0.1)' 
//               : 'rgba(255, 255, 255, 0.1)',
//           }}
//           onClick={() => setIsOpen(!isOpen)}
//           whileHover={{ scale: 1.1 }}
//           whileTap={{ scale: 0.95 }}
//         >
//           {/* Animated background */}
//           <motion.div
//             className="absolute inset-0 rounded-full opacity-20"
//             style={{
//               background: `linear-gradient(45deg, ${themes[currentTheme].colors.primary}, ${themes[currentTheme].colors.secondary})`,
//             }}
//             animate={{
//               rotate: 360,
//             }}
//             transition={{
//               duration: 8,
//               repeat: Infinity,
//               ease: "linear"
//             }}
//           />
          
//           {/* Icon */}
//           <motion.span
//             key={currentTheme}
//             initial={{ rotate: -180, opacity: 0 }}
//             animate={{ rotate: 0, opacity: 1 }}
//             exit={{ rotate: 180, opacity: 0 }}
//             transition={{ duration: 0.3 }}
//             className="relative z-10"
//           >
//             {themes[currentTheme].icon}
//           </motion.span>

//           {/* Glow effect */}
//           <motion.div
//             className="absolute inset-0 rounded-full opacity-0"
//             style={{
//               boxShadow: `0 0 20px ${themes[currentTheme].colors.primary}60`,
//             }}
//             animate={{
//               opacity: isOpen ? 1 : 0,
//             }}
//             transition={{ duration: 0.3 }}
//           />
//         </motion.button>

//         {/* Theme Options */}
//         <AnimatePresence>
//           {isOpen && (
//             <motion.div
//               className="absolute top-16 right-0 flex flex-col gap-2"
//               initial={{ opacity: 0, y: -10, scale: 0.8 }}
//               animate={{ opacity: 1, y: 0, scale: 1 }}
//               exit={{ opacity: 0, y: -10, scale: 0.8 }}
//               transition={{ duration: 0.2 }}
//             >
//               {themes.map((theme, index) => (
//                 <motion.button
//                   key={theme.id}
//                   className="w-12 h-12 rounded-full backdrop-blur-md border border-white/20 flex items-center justify-center text-lg cursor-pointer relative overflow-hidden"
//                   style={{
//                     background: theme.id === 'light' 
//                       ? 'rgba(0, 0, 0, 0.1)' 
//                       : 'rgba(255, 255, 255, 0.1)',
//                     opacity: index === currentTheme ? 0.5 : 1,
//                   }}
//                   onClick={() => handleThemeChange(index)}
//                   whileHover={{ scale: 1.1 }}
//                   whileTap={{ scale: 0.95 }}
//                   initial={{ opacity: 0, x: 20 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   transition={{ delay: index * 0.1 }}
//                   disabled={index === currentTheme}
//                 >
//                   {/* Theme preview background */}
//                   <motion.div
//                     className="absolute inset-0 rounded-full opacity-30"
//                     style={{
//                       background: `linear-gradient(45deg, ${theme.colors.primary}, ${theme.colors.secondary})`,
//                     }}
//                   />
                  
//                   {/* Icon */}
//                   <span className="relative z-10">{theme.icon}</span>

//                   {/* Hover glow */}
//                   <motion.div
//                     className="absolute inset-0 rounded-full opacity-0"
//                     style={{
//                       boxShadow: `0 0 15px ${theme.colors.primary}60`,
//                     }}
//                     whileHover={{ opacity: 1 }}
//                     transition={{ duration: 0.2 }}
//                   />
//                 </motion.button>
//               ))}
//             </motion.div>
//           )}
//         </AnimatePresence>

//         {/* Theme name tooltip */}
//         <AnimatePresence>
//           {isOpen && (
//             <motion.div
//               className="absolute top-2 right-16 px-3 py-1 rounded-lg backdrop-blur-md border border-white/20 text-sm whitespace-nowrap"
//               style={{
//                 background: themes[currentTheme].id === 'light' 
//                   ? 'rgba(0, 0, 0, 0.8)' 
//                   : 'rgba(255, 255, 255, 0.1)',
//                 color: themes[currentTheme].colors.text,
//               }}
//               initial={{ opacity: 0, x: 10 }}
//               animate={{ opacity: 1, x: 0 }}
//               exit={{ opacity: 0, x: 10 }}
//               transition={{ duration: 0.2 }}
//             >
//               {themes[currentTheme].name} Mode
              
//               {/* Arrow */}
//               <div 
//                 className="absolute top-1/2 -right-1 w-2 h-2 rotate-45 -translate-y-1/2"
//                 style={{
//                   background: themes[currentTheme].id === 'light' 
//                     ? 'rgba(0, 0, 0, 0.8)' 
//                     : 'rgba(255, 255, 255, 0.1)',
//                 }}
//               />
//             </motion.div>
//           )}
//         </AnimatePresence>

//         {/* Floating particles around toggle */}
//         {[...Array(4)].map((_, i) => (
//           <motion.div
//             key={i}
//             className="absolute w-1 h-1 rounded-full opacity-60 pointer-events-none"
//             style={{
//               backgroundColor: themes[currentTheme].colors.primary,
//               left: `${-10 + i * 8}px`,
//               top: `${-5 + (i % 2) * 20}px`,
//             }}
//             animate={{
//               y: [-5, 5, -5],
//               x: [-3, 3, -3],
//               opacity: [0.3, 0.8, 0.3],
//               scale: [0.5, 1, 0.5],
//             }}
//             transition={{
//               duration: 3 + i * 0.5,
//               repeat: Infinity,
//               delay: i * 0.2,
//               ease: "easeInOut"
//             }}
//           />
//         ))}
//       </motion.div>
//     </div>
//   );
// };

// export default ThemeToggle;