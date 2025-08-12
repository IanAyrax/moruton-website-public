'use client';

import { useEffect, useState } from 'react';

export default function LoadingScreen({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState(0);
  const [showDog, setShowDog] = useState(false);
  const [loadingFinished, setLoadingFinished] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setShowDog(true);
          setTimeout(() => setLoadingFinished(true), 2000); // show dog for 2s
          return 100;
        }
        return p + 1;
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  if (loadingFinished) return <>{children}</>;

  return (
    <div
      style={{
        backgroundColor: '#ffccf0',
        width: '100vw',
        height: '100vh',
        color: '#fff',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        fontFamily: '"Press Start 2P", cursive',
        fontSize: 16,
        overflow: 'hidden',
      }}
    >
      {!showDog ? (
        <>
          <div style={{ marginBottom: 20 }}>Loading...</div>
          <div
            style={{
              width: 200,
              height: 20,
              border: '2px solid white',
              backgroundColor: '#fff1fc',
              position: 'relative',
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${progress}%`,
                backgroundColor: '#ffffff',
              }}
            />
          </div>
        </>
      ) : (
        <div className="dog-container zoom-in">
          <img
            src="/assets/dog.png"
            alt="moruton"
            style={{
              width: 120,
              height: 120,
              imageRendering: 'pixelated',
            }}
          />
          <div className="tongue" />
        </div>
      )}

      {/* Pixel font */}
      <link
        href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap"
        rel="stylesheet"
      />

      {/* Animations */}
      <style jsx>{`
        .dog-container {
          position: relative;
          animation: zoom 1s ease-in-out forwards;
        }

        .zoom-in {
          animation: zoom 1s ease-in-out forwards;
        }

        .tongue {
          position: absolute;
          bottom: 23.5%;
          left: 50%;
          transform: translateX(-50%);
          width: 12px;
          height: 17px;
          background-color: #ff66cc;
          animation: bounce 0.5s infinite;
          image-rendering: pixelated;
        }

        @keyframes zoom {
          0% {
            transform: scale(0.5);
          }
          100% {
            transform: scale(1.2);
          }
        }

        @keyframes bounce {
          0%,
          100% {
            transform: translateX(-50%) translateY(0);
          }
          50% {
            transform: translateX(-50%) translateY(-5px);
          }
        }
      `}</style>
    </div>
  );
}
