import React from 'react';
import { Button } from '@/components/ui/button';
import { Github, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Header = () => {
  return (
    <header className="fixed top-0 w-full bg-gradient-header/95 backdrop-blur-md border-b border-accent/20 z-50 shadow-medium">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="font-bold text-xl">
            <span className="text-black animate-scale-in">Iswariya Kirubananthan</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#about" className="nav-link text-black stagger-1">About</a>
            <a href="#skills" className="nav-link text-black stagger-2">Skills</a>
            <a href="#projects" className="nav-link text-black stagger-3">Projects</a>
            <a href="#education" className="nav-link text-black stagger-4">Education</a>
            <a href="#contact" className="nav-link text-black stagger-5">Contact</a>
          </div>

          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="icon-hover text-black" asChild>
              <a href="https://github.com/iswariyakirubananthan" target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4" />
              </a>
            </Button>
            <Button variant="ghost" size="sm" className="icon-hover text-black" asChild>
              <a href="https://www.linkedin.com/in/iswariya-kirubananthan-b51964376" target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-4 w-4" />
              </a>
            </Button>
            <Button variant="accent" size="sm" className="btn-hover animate-bounce-in stagger-6" asChild>
              <a href="#contact">
                <Mail className="h-4 w-4 mr-2" />
                Contact
              </a>
            </Button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
