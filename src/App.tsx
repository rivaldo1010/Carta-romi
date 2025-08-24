import React, { useState } from 'react';
import { Heart, X } from 'lucide-react';

function App() {
  const [showModal, setShowModal] = useState(false);

  const loveMessages = [
    "Te amo mucho",
    "I love you so much",
    "Je t'aime beaucoup",
    "Ti amo tanto",
    "Ich liebe dich sehr",
    "Eu te amo muito",
    "Я тебя очень люблю",
    "とても愛してる",
    "너무 사랑해",
    "我非常爱你",
    "أحبك كثيرًا",
    "Main tumse bahut pyaar karta hoon",
    "Ani ohev otach meod",
    "Seni çok seviyorum",
    "Σ' αγαπώ πολύ",
    "Jag älskar dig så mycket",
    "Bardzo cię kocham",
    "Ik hou heel veel van jou",
    "Mahal na mahal kita",
    "Anh yêu em rất nhiều",
    "ฉันรักคุณมาก",
    "Aku sangat mencintaimu",
    "Miluji tě moc",
    "Te iubesc foarte mult",
    "Nagyon szeretlek"
  ];

  const RainingText = ({ text, delay }: { text: string; delay: number }) => (
    <div 
      className="absolute text-pink-400/70 text-base font-medium animate-rain whitespace-nowrap"
      style={{
        left: `${Math.random() * 100}%`,
        animationDelay: `${delay}s`,
        animationDuration: `${6 + Math.random() * 3}s`
      }}
    >
      {text}
    </div>
  );

  const FloatingHeart = ({ delay }: { delay: number }) => (
    <div 
      className="absolute text-pink-400/30 animate-float-heart"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDelay: `${delay}s`,
        animationDuration: `${6 + Math.random() * 3}s`
      }}
    >
      <Heart className="w-3 h-3 fill-current" />
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-purple-200 to-pink-300 relative">
      {/* Raining love messages */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 100 }).map((_, index) => (
          <RainingText 
            key={index} 
            text={loveMessages[index % loveMessages.length]} 
            delay={index * 0.2} 
          />
        ))}
      </div>

      {/* Few floating hearts as decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 8 }).map((_, index) => (
          <FloatingHeart key={index} delay={index * 1.2} />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4">
        <div className="text-center space-y-6">
          {/* Small floating hearts around title */}
          <div className="relative">
            <div className="absolute -top-4 -left-8 text-yellow-400 animate-bounce">
              <Heart className="w-6 h-6 fill-current" />
            </div>
            <div className="absolute -top-2 -right-6 text-pink-400 animate-bounce" style={{ animationDelay: '0.5s' }}>
              <Heart className="w-4 h-4 fill-current" />
            </div>
            <div className="absolute -bottom-2 -left-4 text-purple-400 animate-bounce" style={{ animationDelay: '1s' }}>
              <Heart className="w-5 h-5 fill-current" />
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold text-pink-500 mb-4 animate-pulse">
              Te amo, Romi
            </h1>
          </div>

          <p className="text-2xl text-pink-400 font-light italic mb-8">
            Mi princesita hermosa
          </p>

          <div className="flex items-center justify-center mb-8">
            <Heart className="w-6 h-6 text-yellow-400 fill-current mr-2 animate-pulse" />
            <span className="text-pink-500 text-lg">✨</span>
          </div>

          <button 
            onClick={() => setShowModal(true)}
            className="bg-pink-400 hover:bg-pink-500 text-white px-8 py-4 rounded-full text-xl font-medium transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Abre esto, mi amor 💕
          </button>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-8 max-w-2xl w-full relative animate-scale-in">
            <button 
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="text-center space-y-6">
              <h2 className="text-3xl font-bold text-pink-500 mb-4">
                Para Romi, la mujer de mis sueños
                <Heart className="w-6 h-6 text-red-500 fill-current inline ml-2" />
              </h2>

              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  <Heart className="w-4 h-4 text-red-500 fill-current inline mr-1" />
                </p>
                
                <p>
                  Romi, eres el regalo más hermoso que la vida me dio. Cada 
                  momento contigo es mágico, y por eso quería darte este 
                  pequeño rincón en internet solo para ti. Tu sonrisa ilumina 
                  mis días más oscuros, tu risa es la melodía más dulce que 
                  mis oídos han escuchado. Contigo he descubierto lo que 
                  significa amar de verdad, sin límites, sin condiciones.
                </p>

                <p>
                  <Heart className="w-4 h-4 text-red-500 fill-current inline mr-1" />
                </p>

                <p>
                  Gracias por hacer de mi mundo un lugar mejor, por ser mi 
                  compañera, mi cómplice, mi mejor amiga y mi gran amor. 
                  Cada día a tu lado es una nueva aventura, una nueva razón 
                  para sonreír.
                </p>

                <p>
                  <Heart className="w-4 h-4 text-red-500 fill-current inline mr-1" />
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;