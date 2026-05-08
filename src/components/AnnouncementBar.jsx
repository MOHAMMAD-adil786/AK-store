import React from 'react';

const AnnouncementBar = () => {
  const messages = [
    "Complimentary Standard Delivery for Silhouette Members",
    "New Autumn Archive Now Live",
    "Handcrafted in Pakistan"
  ];

  return (
    <div className="bg-black text-white py-2 overflow-hidden border-b border-gray-800">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="flex shrink-0">
            {messages.map((msg, index) => (
              <span key={index} className="mx-8 text-[10px] uppercase tracking-[0.2em] font-light">
                {msg}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnnouncementBar;
