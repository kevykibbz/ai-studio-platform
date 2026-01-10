import React from 'react';
import Image from 'next/image';

const Discover: React.FC = () => {
  return (
    <section id="discover" className="py-24 bg-[#050510]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Discover what creators are building
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Join thousands of artists, designers, and creators using AI Studio to bring their visions to life.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[
            { id: 1, seed: 1 },
            { id: 2, seed: 10 },
            { id: 3, seed: 20 },
            { id: 4, seed: 30 },
            { id: 5, seed: 40 },
            { id: 6, seed: 50 },
            { id: 7, seed: 60 },
            { id: 8, seed: 70 },
          ].map((item) => (
            <div 
              key={item.id}
              className="aspect-square rounded-2xl overflow-hidden bg-white/5 hover:ring-2 hover:ring-indigo-500/50 transition-all group cursor-pointer relative"
            >
              <Image 
                src={`https://picsum.photos/seed/${item.seed}/400/400`}
                alt={`Community Creation ${item.id}`}
                width={400}
                height={400}
                className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white text-sm font-semibold">AI Generated Art</p>
                  <p className="text-slate-300 text-xs">by Creator {item.id}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-white/5 hover:bg-white/10 text-white px-8 py-4 rounded-xl font-semibold transition-all border border-white/10">
            Explore more creations
          </button>
        </div>
      </div>
    </section>
  );
};

export default Discover;
