import React from 'react';

const teamMembers = [
  {
    name: "Sophia Richardson",
    role: "Master Stylist & Founder",
    image: "https://images.pexels.com/photos/3785991/pexels-photo-3785991.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    bio: "With over 15 years of experience, Sophia specializes in precision cutting and color transformations.",
    specialties: ["Precision Cutting", "Color Transformation", "Wedding Styling"],
    certifications: ["Master Colorist", "Advanced Cutting Techniques", "Hair Extension Specialist"]
  },
  {
    name: "Marcus Chen",
    role: "Color Specialist",
    image: "https://images.pexels.com/photos/7990918/pexels-photo-7990918.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    bio: "Marcus is renowned for his innovative color techniques and ability to create perfect, natural-looking results.",
    specialties: ["Balayage", "Color Correction", "Fashion Colors"],
    certifications: ["Advanced Color Specialist", "Balayage Expert"]
  },
  {
    name: "Olivia Bennett",
    role: "Skincare Expert",
    image: "https://images.pexels.com/photos/7148384/pexels-photo-7148384.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    bio: "Olivia's holistic approach to skincare has helped countless clients achieve their best skin ever.",
    specialties: ["Custom Facials", "Chemical Peels", "Anti-Aging Treatments"],
    certifications: ["Licensed Esthetician", "Medical Grade Skincare"]
  },
  {
    name: "James Wilson",
    role: "Style Director",
    image: "https://images.pexels.com/photos/8127000/pexels-photo-8127000.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    bio: "James brings his international experience to create cutting-edge styles that are both trendy and wearable.",
    specialties: ["Avant-garde Styling", "Men's Grooming", "Textured Hair"],
    certifications: ["Advanced Styling", "Texture Expert"]
  }
];

export const TeamPage: React.FC = () => {
  return (
    <main className="pt-24">
      <section className="section">
        <div className="container">
          <h1 className="text-4xl font-serif mb-8">Our Team</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {teamMembers.map((member) => (
              <div key={member.name} className="bg-white rounded-lg shadow-soft p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="w-full md:w-1/3">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-full aspect-square object-cover rounded-lg"
                    />
                  </div>
                  
                  <div className="flex-1">
                    <h2 className="text-2xl font-medium mb-2">{member.name}</h2>
                    <p className="text-primary-600 font-medium mb-4">{member.role}</p>
                    <p className="text-gray-600 mb-4">{member.bio}</p>
                    
                    <div className="mb-4">
                      <h3 className="font-medium mb-2">Specialties</h3>
                      <ul className="list-disc list-inside text-gray-600">
                        {member.specialties.map((specialty) => (
                          <li key={specialty}>{specialty}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="font-medium mb-2">Certifications</h3>
                      <ul className="list-disc list-inside text-gray-600">
                        {member.certifications.map((certification) => (
                          <li key={certification}>{certification}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};