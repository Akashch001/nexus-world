"use client";

import Script from 'next/script';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare } from 'lucide-react';

interface TawkAPI {
  onLoad?: () => void;
  onChatMaximized?: () => void;
  onChatMinimized?: () => void;
  hideWidget: () => void;
  showWidget: () => void;
  maximize: () => void;
}

declare global {
  interface Window {
    Tawk_API?: TawkAPI;
  }
}

export function TawkChat() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // We hook into Tawk.to API to hide their default green bubble
    // and only show the window when our custom animated button is clicked
    window.Tawk_API = window.Tawk_API || {
      hideWidget: () => {},
      showWidget: () => {},
      maximize: () => {},
    };
    const tawk = window.Tawk_API;
    
    tawk.onLoad = function() {
      tawk.hideWidget();
      setIsReady(true);
    };
    
    tawk.onChatMaximized = function() {
      tawk.showWidget();
    };
    
    tawk.onChatMinimized = function() {
      tawk.hideWidget();
    };
  }, []);

  const openChat = () => {
    const tawk = window.Tawk_API;
    if (tawk && tawk.maximize) {
      tawk.showWidget();
      tawk.maximize();
    }
  };

  return (
    <>
      <Script 
        id="tawk-to"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
            (function(){
            var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
            s1.async=true;
            s1.src='https://embed.tawk.to/6a7a02d5780a121d4aa5aaec/1jvm9m57h';
            s1.charset='UTF-8';
            s1.setAttribute('crossorigin','*');
            s0.parentNode.insertBefore(s1,s0);
            })();
          `
        }}
      />

      {/* Our Custom Cinematic Animated Button */}
      {isReady && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={openChat}
          className="fixed bottom-6 right-6 z-[100] w-14 h-14 bg-white text-black rounded-full shadow-[0_0_30px_rgba(255,255,255,0.2)] flex items-center justify-center transition-all hover:shadow-[0_0_50px_rgba(255,255,255,0.4)] group"
        >
          {/* Animated pulse rings */}
          <span className="absolute inset-0 rounded-full border border-white animate-ping opacity-20 duration-1000"></span>
          <MessageSquare className="w-6 h-6 relative z-10 group-hover:scale-110 transition-transform" />
        </motion.button>
      )}
    </>
  );
}
