import React from 'react';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Brand */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold mb-2">Iswariya Kirubananthan</h3>
            <p className="text-primary-foreground/80 text-sm">
              Software Engineering Student
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <a href="#about" className="hover:text-accent transition-colors">About</a>
              <a href="#skills" className="hover:text-accent transition-colors">Skills</a>
              <a href="#projects" className="hover:text-accent transition-colors">Projects</a>
              <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
            </div>
          </div>

          {/* Social Links */}
          <div className="text-center md:text-right">
            <div className="flex justify-center md:justify-end space-x-3">
              <Button variant="ghost" size="sm" className="text-primary-foreground hover:text-accent" asChild>
                <a href="https://github.com/iswariyakirubananthan" target="_blank" rel="noopener noreferrer">
                  <Github className="h-4 w-4" />
                </a>
              </Button>
              <Button variant="ghost" size="sm" className="text-primary-foreground hover:text-accent" asChild>
                <a href="https://www.linkedin.com/in/iswariya-kirubananthan-b51964376" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-4 w-4" />
                </a>
              </Button>
              <Button variant="ghost" size="sm" className="text-primary-foreground hover:text-accent" asChild>
                <a href="mailto:iswariyakirubananthan@gmail.com">
                  <Mail className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-primary-foreground/20 text-center">
          <p className="text-primary-foreground/80 text-sm flex items-center justify-center">
            © {currentYear} Iswariya Kirubananthan. Made with{' '}
            <Heart className="h-3 w-3 mx-1 text-red-400" fill="currentColor" />
            for my Employability Skills Module
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;