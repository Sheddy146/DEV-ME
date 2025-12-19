// src/components/MiniPortfolio.tsx
import { useState } from 'react';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

export default function MiniPortfolio() {
  const [profile] = useState({
    name: 'Sheddy De Coder',
    title: 'Full Stack Developer',
    // Add an image property (replace the path with your image)
    image: '/images/profile.jpg',
    initials: 'SDC',
    skills: ['JavaScript', 'React', 'Node.js', 'TypeScript', 'UI/UX Design', 'Supabase'],
    bio: "Passionate developer with 2+ years of experience building elegant web applications. I love turning complex problems into simple, beautiful, and intuitive solutions. When I'm not coding, you'll find me exploring new technologies or contributing to open-source projects.",
    social: {
      github: 'https://github.com/sheddy146',
      linkedin: 'https://linkedin.com/in/shedracknliam',
      twitter: 'https://twitter.com/ShedrackNliam',
      email: 'mailto:shedracknliam@gmail.com'
    }
  });

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-600 to-purple-900 flex items-center justify-center p-5">
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden animate-fadeIn">
        {/* Profile Header */}
        <div className="bg-linear-to-br from-purple-600 to-purple-900 p-10 text-center relative">
          <div className="w-32 h-32 rounded-full border-4 border-white mx-auto mb-5 bg-linear-to-br from-pink-400 to-red-500 flex items-center justify-center text-5xl text-white font-bold shadow-xl">
            {profile.initials}
          </div>
          <h1 className="text-white text-3xl font-bold mb-2">{profile.name}</h1>
          <p className="text-white/90 text-lg font-light">{profile.title}</p>
        </div>

        {/* Content Section */}
        <div className="p-8">
          {/* Skills */}
          <h2 className="text-sm uppercase text-purple-600 font-semibold mb-3 tracking-wider">
            Skills
          </h2>
          <div className="flex flex-wrap gap-2 mb-8">
            {profile.skills.map((skill, index) => (
              <span
                key={index}
                className="bg-linear-to-r from-purple-600 to-purple-900 text-white px-4 py-2 rounded-full text-sm transition-transform hover:-translate-y-1 hover:shadow-lg cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>

          {/* Bio */}
          <h2 className="text-sm uppercase text-purple-600 font-semibold mb-3 tracking-wider">
            About Me
          </h2>
          <p className="text-gray-600 leading-relaxed text-base mb-6">
            {profile.bio}
          </p>

          {/* Social Links */}
          <div className="flex justify-center gap-4 pt-6 border-t border-gray-200">
            <a
              href={profile.social.github}
              className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-purple-600 transition-all hover:bg-linear-to-br hover:from-purple-600 hover:to-purple-900 hover:text-white hover:-translate-y-1"
              title="GitHub"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={20} />
            </a>
            <a
              href={profile.social.linkedin}
              className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-purple-600 transition-all hover:bg-linear-to-br hover:from-purple-600 hover:to-purple-900 hover:text-white hover:-translate-y-1"
              title="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={profile.social.twitter}
              className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-purple-600 transition-all hover:bg-linear-to-br hover:from-purple-600 hover:to-purple-900 hover:text-white hover:-translate-y-1"
              title="Twitter"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Twitter size={20} />
            </a>
            <a
              href={profile.social.email}
              className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-purple-600 transition-all hover:bg-linear-to-br hover:from-purple-600 hover:to-purple-900 hover:text-white hover:-translate-y-1"
              title="Email"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>

      
    </div>
  );
}