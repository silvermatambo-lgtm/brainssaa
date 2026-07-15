@tailwind base;
@tailwind components;
@tailwind utilities;

/* Definition of the design system. All colors, gradients, fonts, etc should be defined here. 
All colors MUST be HSL.
*/

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 210 25% 13%;

    --card: 0 0% 100%;
    --card-foreground: 210 25% 13%;

    --popover: 0 0% 100%;
    --popover-foreground: 210 25% 13%;

    --primary: 174 62% 47%;
    --primary-foreground: 0 0% 100%;

    --secondary: 210 50% 40%;
    --secondary-foreground: 0 0% 100%;

    --muted: 210 20% 96%;
    --muted-foreground: 210 15% 50%;

    --accent: 180 65% 55%;
    --accent-foreground: 0 0% 100%;

    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 0 0% 100%;

    --border: 210 20% 90%;
    --input: 210 20% 90%;
    --ring: 174 62% 47%;

    --radius: 0.75rem;
    
    --medical-teal: 174 62% 47%;
    --medical-navy: 210 50% 30%;
    --medical-cyan: 180 65% 55%;
    --medical-light: 174 40% 96%;
    
    --gradient-hero: linear-gradient(135deg, hsl(174 62% 47% / 0.95), hsl(210 50% 40% / 0.95));
    --gradient-card: linear-gradient(145deg, hsl(0 0% 100%), hsl(174 40% 98%));
    --shadow-medical: 0 10px 40px -10px hsl(174 62% 47% / 0.2);
    --shadow-hover: 0 20px 60px -15px hsl(174 62% 47% / 0.3);
    
    --transition-smooth: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

    --sidebar-background: 0 0% 98%;

    --sidebar-foreground: 240 5.3% 26.1%;

    --sidebar-primary: 240 5.9% 10%;

    --sidebar-primary-foreground: 0 0% 98%;

    --sidebar-accent: 240 4.8% 95.9%;

    --sidebar-accent-foreground: 240 5.9% 10%;

    --sidebar-border: 220 13% 91%;

    --sidebar-ring: 217.2 91.2% 59.8%;
  }

  .dark {
    --background: 210 30% 8%;
    --foreground: 0 0% 98%;

    --card: 210 25% 12%;
    --card-foreground: 0 0% 98%;

    --popover: 210 25% 12%;
    --popover-foreground: 0 0% 98%;

    --primary: 174 62% 47%;
    --primary-foreground: 0 0% 100%;

    --secondary: 210 50% 40%;
    --secondary-foreground: 0 0% 100%;

    --muted: 210 25% 16%;
    --muted-foreground: 210 15% 60%;

    --accent: 180 65% 55%;
    --accent-foreground: 0 0% 100%;

    --destructive: 0 62.8% 50%;
    --destructive-foreground: 0 0% 100%;

    --border: 210 25% 20%;
    --input: 210 25% 20%;
    --ring: 174 62% 47%;
    
    --medical-teal: 174 62% 47%;
    --medical-navy: 210 50% 40%;
    --medical-cyan: 180 65% 55%;
    --medical-light: 210 25% 12%;
    
    --gradient-hero: linear-gradient(135deg, hsl(174 62% 47% / 0.9), hsl(210 50% 40% / 0.9));
    --gradient-card: linear-gradient(145deg, hsl(210 25% 12%), hsl(210 25% 16%));
    --shadow-medical: 0 10px 40px -10px hsl(174 62% 47% / 0.3);
    --shadow-hover: 0 20px 60px -15px hsl(174 62% 47% / 0.4);
    --sidebar-background: 240 5.9% 10%;
    --sidebar-foreground: 240 4.8% 95.9%;
    --sidebar-primary: 224.3 76.3% 48%;
    --sidebar-primary-foreground: 0 0% 100%;
    --sidebar-accent: 240 3.7% 15.9%;
    --sidebar-accent-foreground: 240 4.8% 95.9%;
    --sidebar-border: 240 3.7% 15.9%;
    --sidebar-ring: 217.2 91.2% 59.8%;
  }
}

@layer base {
  * {
    @apply border-border;
  }

  body {
    @apply bg-background text-foreground;
  }
}

@layer utilities {
  @keyframes scale-in {
    0% {
      opacity: 0;
      transform: scale(0.9);
    }
    100% {
      opacity: 1;
      transform: scale(1);
    }
  }

  @keyframes slide-in-left {
    0% {
      opacity: 0;
      transform: translateX(-30px);
    }
    100% {
      opacity: 1;
      transform: translateX(0);
    }
  }

  @keyframes slide-in-right {
    0% {
      opacity: 0;
      transform: translateX(30px);
    }
    100% {
      opacity: 1;
      transform: translateX(0);
    }
  }

  .animate-scale-in {
    animation: scale-in 0.5s ease-out;
  }

  .animate-slide-in-left {
    animation: slide-in-left 0.6s ease-out;
  }

  .animate-slide-in-right {
    animation: slide-in-right 0.6s ease-out;
  }

  .stagger-1 {
    animation-delay: 0.1s;
  }

  .stagger-2 {
    animation-delay: 0.2s;
  }

  .stagger-3 {
    animation-delay: 0.3s;
  }

  .stagger-4 {
    animation-delay: 0.4s;
  }
}
