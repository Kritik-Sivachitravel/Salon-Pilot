import React from 'react';
import { Link } from './Link';

interface TeamMemberProps {
  name: string;
  role: string;
  image: string;
  bio: string;
}

const TeamMember: React.FC<TeamMemberProps> = ({ name, role, image, bio }) => {
  return (
    <div className="group hover-lift">
      <div className="overflow-hidden rounded-lg mb-4">
        <img 
          src={image}
          alt={name}
          className="w-full aspect-[3/4] object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <h3 className="text-xl font-medium mb-1">{name}</h3>
      <p className="text-primary-600 font-medium mb-3">{role}</p>
      <p className="text-gray-600 mb-4">{bio}</p>
      <Link href={`/team/${name.toLowerCase().replace(/\s+/g, '-')}`} className="text-primary-600 font-medium hover:text-primary-700 inline-flex items-center">
        View Profile
        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </Link>
    </div>
  );
};

export const TeamShowcase: React.FC = () => {
  const teamMembers = [
    {
      name: "Sophia Richardson",
      role: "Master Stylist & Founder",
      image: "https://images.pexels.com/photos/3785991/pexels-photo-3785991.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      bio: "With over 15 years of experience, Sophia specializes in precision cutting and color transformations."
    },
    {
      name: "Marcus Chen",
      role: "Color Specialist",
      image: "https://images.pexels.com/photos/7990918/pexels-photo-7990918.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      bio: "Marcus is renowned for his innovative color techniques and ability to create perfect, natural-looking results."
    },
    {
      name: "Olivia Bennett",
      role: "Skincare Expert",
      image: "https://images.pexels.com/photos/7148384/pexels-photo-7148384.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      bio: "Olivia's holistic approach to skincare has helped countless clients achieve their best skin ever."
    },
    {
      name: "James Wilson",
      role: "Style Director",
      image: "https://images.pexels.com/photos/8127000/pexels-photo-8127000.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      bio: "James brings his international experience to create cutting-edge styles that are both trendy and wearable."
    }
  ];

  return (
    <section className="section bg-gray-50">
      <div className="container">
        <h2 className="section-title">Meet Our Team</h2>
        <p className="section-subtitle">
          Our talented team of professionals is passionate about helping you look and feel your best.
          Each stylist brings their unique expertise and creativity to deliver exceptional results.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {teamMembers.map((member, index) => (
            <TeamMember 
              key={index}
              name={member.name}
              role={member.role}
              image={member.image}
              bio={member.bio}
            />
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <Link href="/team" className="btn btn-primary">
            Meet Our Full Team
          </Link>
        </div>
      </div>
    </section>
  );
};