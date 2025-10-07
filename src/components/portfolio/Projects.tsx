import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Isu Dress World',
      period: '2024 - 1st Year 2nd Semester',
      description: 'Developed a fully functional individual full-stack isu dress world website using HTML, CSS, JavaScript, and PHP',
      technologies: ['HTML', 'CSS', 'JavaScript', 'PHP'],
      type: 'Individual Project',
      category: 'Web Development'
    },
    {
      title: 'Learners OOP Java Application',
      period: '2024 - 1st Year 2nd Semester', 
      description: 'Developed a group project, LEARNERS, using Java Swing and SQL for desktop application development',
      technologies: ['Java', 'Java Swing', 'SQL'],
      type: 'Group Project',
      category: 'Desktop Application'
    },
    {
      title: 'Mobile Application Android Studio',
      period: '2025 - 2nd Year 1st Semester',
      description: 'Developed a group project Android app using Java, Firebase, and REST API, featuring AI-powered features with real-time data synchronization and seamless user interaction',
      technologies: ['Java', 'Android Studio', 'Firebase', 'REST API', 'AI Integration'],
      type: 'Group Project',
      category: 'Mobile Development'
    }
  ];

  return (
    <section id="projects" className="section-padding bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A showcase of academic and personal projects demonstrating my technical skills
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className={`card-hover h-full animate-bounce-in stagger-${index + 1}`}>
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary">{project.category}</Badge>
                  <Badge variant="outline">{project.type}</Badge>
                </div>
                <CardTitle className="text-xl mb-2">{project.title}</CardTitle>
                <CardDescription className="flex items-center text-sm">
                  <Calendar className="h-4 w-4 mr-1" />
                  {project.period}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="mb-6">
                  <h4 className="font-semibold mb-2 text-sm">Technologies Used:</h4>
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;