import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowDown } from 'lucide-react';
import profilePhoto from '@/assets/profile-photo.png';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-hero relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white animate-slide-in-left">
                Hi, I'm{' '}
                <span className="text-white block mt-2 animate-bounce-in stagger-2">
                  Iswariya Kirubananthan
                </span>
              </h1>
              <p className="text-xl md:text-2xl mb-4 text-primary-foreground/90 animate-fade-up stagger-3">
                Intern Software Engineer
              </p>
              <p className="text-lg mb-8 text-primary-foreground/80 max-w-lg animate-fade-up stagger-4">
                Second-year BSc Computer Science student at SLIIT Northern Uni, passionate about technology and problem-solving. Ready to contribute to innovative projects.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-up stagger-5">
                <Button variant="accent" size="lg" className="btn-hover" asChild>
                  <a href="#projects" className="inline-flex">
                    View My Work
                    <ArrowDown className="ml-2 h-4 w-4 animate-bounce" />
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Profile Image */}
          <div className="order-1 lg:order-2">
            <div className="relative mx-auto w-80 h-80 lg:w-96 lg:h-96 animate-slide-in-right stagger-2">
              <div className="absolute inset-0 bg-gradient-secondary rounded-full opacity-20 animate-float"></div>
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-accent/30 shadow-strong hover:shadow-glow transition-all duration-500 card-hover">
                <img 
                  src={profilePhoto} 
                  alt="Iswariya Kirubananthan - Software Engineering Student"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
