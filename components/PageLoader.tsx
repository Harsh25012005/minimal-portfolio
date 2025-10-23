"use client";

import { useState, useEffect } from "react";

interface PageLoaderProps {
  onLoadComplete: () => void;
}

export default function PageLoader({ onLoadComplete }: PageLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [currentMessage, setCurrentMessage] = useState(0);
  const [showContent, setShowContent] = useState(false);

  const loadingMessages = [
    "Initializing...",
    "Loading assets...",
    "Preparing experience...",
    "Almost ready...",
  ];

  useEffect(() => {
    // Show content after initial delay
    const contentTimer = setTimeout(() => {
      setShowContent(true);
    }, 300);

    // Simulate loading progress
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 200);

    // Change loading messages
    const messageInterval = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % loadingMessages.length);
    }, 600);

    // Complete loading after progress reaches 100%
    const completionTimer = setTimeout(() => {
      clearInterval(progressInterval);
      clearInterval(messageInterval);
      setTimeout(() => {
        onLoadComplete();
      }, 500);
    }, 2500);

    return () => {
      clearTimeout(contentTimer);
      clearTimeout(completionTimer);
      clearInterval(progressInterval);
      clearInterval(messageInterval);
    };
  }, [onLoadComplete]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
      <div
        className={`text-center space-y-8 transition-all duration-700 ${
          showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        {/* Logo/Name */}
        <div className="space-y-2">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight animate-fadeInScale">
            Harsh Vaghela
          </h1>
          <p className="text-lg text-muted-foreground animate-fadeInUp">
            UI/UX Designer
          </p>
        </div>

        {/* Loading Spinner */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-border rounded-full"></div>
            <div className="absolute top-0 left-0 w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <div className="absolute top-2 left-2 w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin-reverse"></div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-64 mx-auto space-y-3">
          <div className="w-full bg-border rounded-full h-2 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-300 ease-out relative animate-shimmer"
              style={{ width: `${Math.min(progress, 100)}%` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
            </div>
          </div>
          
          {/* Loading Message */}
          <div className="flex items-center justify-center space-x-2">
            <span className="text-sm text-muted-foreground">
              {loadingMessages[currentMessage]}
            </span>
            <div className="flex space-x-1">
              <div className="w-1 h-1 bg-primary rounded-full animate-bounce"></div>
              <div className="w-1 h-1 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
              <div className="w-1 h-1 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
            </div>
          </div>
        </div>

        {/* Progress Percentage */}
        <div className="text-xs text-muted-foreground font-mono">
          {Math.round(Math.min(progress, 100))}%
        </div>
      </div>
    </div>
  );
}
