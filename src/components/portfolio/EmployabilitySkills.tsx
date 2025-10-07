import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import {
  Users,
  Calendar,
  User,
  Target,
  CheckCircle,
  ArrowRight,
  Building2,
  UserCheck,
  Palette,
  BarChart3,
  Heart,
} from 'lucide-react';

// Image imports from your assets
import esdSession1Image from '@/assets/esd-session1.jpg';
import unicomSession1Image from '@/assets/unicom-session1.jpg';
import unicomSession2Image from '@/assets/unicom-session2.jpg';
import unicomGroupImage from '@/assets/unicom-group.jpg';
import hrSession1Image from '@/assets/hr-session1.jpg';
import hrSession2Image from '@/assets/hr-session2.jpg';
import hrSession3Image from '@/assets/hr-session3.jpg';
import boharSession1Image from '@/assets/bohar-session1.jpg';
import boharSession2Image from '@/assets/bohar-session2.jpg';
import boharSession3Image from '@/assets/bohar-session3.jpg';
import lawSession1Image from '@/assets/law-session1.jpg';
import lawSession2Image from '@/assets/law-session2.jpg';
import lawSession3Image from '@/assets/law-session3.jpg';
import careerSession1Image from '@/assets/career-session1.jpg';
import careerSession2Image from '@/assets/career-session2.jpg';
import uiuxSession1Image from '@/assets/uiux-session1.jpg';
import uiuxSession2Image from '@/assets/uiux-session2.jpg';
import datascienceSession1Image from '@/assets/datascience-session1.jpg';
import stressSession1Image from '@/assets/stress-session1.jpg';
import stressSession2Image from '@/assets/stress-session2.jpg';
import stressSession3Image from '@/assets/stress-session3.jpg';

// Map string icon names to lucide-react components for dynamic use
const iconMap = {
  Users,
  Calendar,
  User,
  Target,
  CheckCircle,
  ArrowRight,
  Building2,
  UserCheck,
  Palette,
  BarChart3,
  Heart,
};

// Map image source strings to imported image variables
const imageMap = {
  esdSession1Image,
  unicomSession1Image,
  unicomSession2Image,
  unicomGroupImage,
  hrSession1Image,
  hrSession2Image,
  hrSession3Image,
  boharSession1Image,
  boharSession2Image,
  boharSession3Image,
  lawSession1Image,
  lawSession2Image,
  lawSession3Image,
  careerSession1Image,
  careerSession2Image,
  uiuxSession1Image,
  uiuxSession2Image,
  datascienceSession1Image,
  stressSession1Image,
  stressSession2Image,
  stressSession3Image,
};

// Provided session data as JS array
const sessionData = [
  {
    week: 1,
    title: "Introduction to Employability Skills Development",
    speaker: { name: "Ms. Vishaliney Pirathap", title: "Lecturer, Northern Uni" },
    icon: "Users",
    images: [{ src: "esdSession1Image", alt: "ESD Session 1 - Group photo with Ms. Vishaliney Pirathap and students" }],
    summary: "Ms. Vishaliney Pirathap introduced the Employability Skills Development (ESD) module, outlining its objectives and structure. She highlighted the critical role of employability skills in standing out in today's competitive job market, emphasizing their importance for career success.",
    taught: [
      "Employability skills, such as effective communication, teamwork, time management, and problem-solving, are essential for professional growth.",
      "These skills complement technical expertise and are highly valued by employers.",
      "The session included an overview of the module's weekly structure and expectations, encouraging students to engage in self-assessments and group activities."
    ],
    learned: [
      "Gained a deeper understanding of how employability skills can enhance career prospects.",
      "Clarified the importance of proactively developing soft skills early in academic journey to prepare for professional environments.",
      "Learned the value of self-reflection in identifying areas for improvement."
    ],
    futureImplementation: [
      "Actively participate in group discussions and collaborative projects to strengthen teamwork and communication skills.",
      "Use self-assessment tools to track progress and identify gaps in employability skills, aiming to build a strong foundation for career."
    ],
  },
  {
    week: 2,
    title: "Industrial Visit - Unicom SD",
    speaker: { name: null, title: "Software Development Company" },
    icon: "Building2",
    images: [
      { src: "unicomSession1Image", alt: "Unicom SD presentation session" },
      { src: "unicomSession2Image", alt: "Students observing workplace environment at Unicom SD" },
      { src: "unicomGroupImage", alt: "Group photo outside Unicom SD Software Development Company" }
    ],
    summary: "The visit to Unicom SD Software Company provided valuable insights into the operations of a professional IT workplace. The session highlighted the company's services, workplace culture, and the practical application of software engineering concepts in real-world scenarios.",
    taught: [
      "Company representatives explained the different departments, their roles, and how they collaborate to deliver software solutions.",
      "Emphasized the importance of aligning academic learning with industry expectations, particularly in areas like project management, software development methodologies, and client communication.",
      "Students were introduced to ongoing projects, tools, and technologies used in the company, showcasing how theory translates into practice."
    ],
    learned: [
      "Understood how teamwork, communication, and problem-solving play a central role in the success of software projects.",
      "The visit provided a clearer picture of workplace professionalism, client interactions, and the need for continuous learning to keep up with evolving technologies.",
      "Learned how important adaptability and collaboration are in a fast-paced IT environment."
    ],
    futureImplementation: [
      "Focus on improving technical knowledge while also strengthening soft skills, such as teamwork and communication, to prepare for industry expectations.",
      "Explore and practice industry-standard tools and methodologies introduced during the visit to gain hands-on familiarity.",
      "Develop a professional mindset by engaging in projects that simulate real-world challenges."
    ],
  },
  {
    week: 3,
    title: "HR Industry Session – Industry Attitude & Expectation",
    speaker: { name: "Mr. Mahinthan Subenthiran", title: "Group Manager - Human Resources" },
    icon: "UserCheck",
    images: [
      { src: "hrSession1Image", alt: "LinkedIn job search demonstration during HR session" },
      { src: "hrSession2Image", alt: "Mr. Mahinthan Subenthiran presenting HR industry insights" },
      { src: "hrSession3Image", alt: "Students attending HR industry attitude and expectations session" }
    ],
    summary: "The session focused on the role of Human Resources (HR) in organizations, industry expectations from employees...",
    taught: [
      "The core responsibilities of HR, including recruitment, onboarding, performance management, employee engagement, and compliance.",
      "What HR professionals look for in interviews—such as technical skills, cultural fit, communication ability, and professional attitude.",
      "Essential workplace knowledge, including employment contracts, labour laws, company policies, and employee rights.",
      "The importance of professional etiquette, language proficiency (especially English), presentation skills, and public speaking for career growth."
    ],
    learned: [
      "Gained a clear understanding of how HR evaluates both technical and soft skills to assess long-term growth potential in candidates.",
      "Realized the importance of developing a professional attitude, punctuality, and discipline to meet industry expectations.",
      "Learned how adaptability, continuous learning, and stepping out of comfort zone are necessary for career growth.",
      "Understood that diversity, inclusion, and equity are central to modern workplace culture."
    ],
    futureImplementation: [
      "Improve communication skills, especially in English, to prepare for interviews and professional interactions.",
      "Practice professional etiquette—such as proper self-introduction, interview confidence, and follow-up communication.",
      "Work on both technical expertise and soft skills like teamwork, leadership, and adaptability to align with HR expectations.",
      "Consciously step out of comfort zone, engaging in activities that strengthen presentation and public speaking abilities for future career success."
    ],
  },
  {
    week: 4,
    title: "Alumni Inspirational Story – From SLIIT to Bohar Solutions",
    speaker: { name: "Mr. Gajarthan Thevarajah", title: "Co-Founder & CEO, Bohar Solutions (Pvt) Ltd" },
    icon: "User",
    images: [
      { src: "boharSession1Image", alt: "Mr. Gajarthan Thevarajah presenting about Projects > GPA and Building Real Skills" },
      { src: "boharSession2Image", alt: "Group photo with Mr. Gajarthan Thevarajah and students" },
      { src: "boharSession3Image", alt: "Students attending the inspiring session about career transition" }
    ],
    summary: "The session was an inspiring story of a former SLIIT student who transitioned from uncertainty about career choices...",
    taught: [
      "Growth happens when you move from learning to doing.",
      "Grades are less important than building and showcasing real projects...",
      "Key technical skills (Git, GitHub, HTML, CSS, JavaScript, React, problem-solving, UI/UX with Figma) and soft skills (communication, consistency, curiosity) needed for success.",
      "Common mistakes students make, such as focusing too much on theory, delaying projects, and being afraid to ask for help or share progress."
    ],
    learned: [
      "Realized that starting small and being consistent is more important than waiting for the \"perfect\" time.",
      "Building projects, sharing them publicly, and connecting with mentors create real career opportunities.",
      "Done is better than perfect—taking action and improving gradually matters more than aiming for flawless results.",
      "Personal branding, GitHub contributions, and LinkedIn activity play a major role in standing out in the job market."
    ],
    futureImplementation: [
      "Start small projects and gradually build a portfolio, showcasing them on GitHub and LinkedIn.",
      "Commit to consistency by making weekly progress posts and regularly pushing code to GitHub.",
      "Join or initiate student developer groups to collaborate, learn, and share knowledge with peers.",
      "Focus on execution over perfection, applying the principle of \"start messy, improve as I go\" to my learning journey."
    ],
  },
  {
    week: 5,
    title: "Company Law & Business Law (Software)",
    speaker: { name: "Ms. Vaishnavy Shanmuganathan", title: "Attorney-at-Law" },
    icon: "User",
    images: [
      { src: "lawSession1Image", alt: "Ms. Vaishnavy Shanmuganathan conducting the Company Law & Business Law session" },
      { src: "lawSession2Image", alt: "Group photo with Ms. Vaishnavy Shanmuganathan and students after the law session" },
      { src: "lawSession3Image", alt: "Students attending the informative session on legal aspects" }
    ],
    summary: "The session focused on the legal aspects of running and working in the software industry...",
    taught: [
      "Fundamentals of company law, including business registration, organizational structures, and compliance.",
      "Key aspects of business law relevant to software companies, such as contracts, agreements, and non-disclosure obligations.",
      "Intellectual property rights, software licensing, and data protection laws.",
      "Importance of labour law, employee rights, and workplace ethics in IT."
    ],
    learned: [
      "Legal knowledge complements technical skills in software industry.",
      "Contracts protect companies and employees.",
      "Software intellectual property and copyright laws are important.",
      "Ethical conduct and compliance build employer trust."
    ],
    futureImplementation: [
      "Understand company and business law basics related to software.",
      "Review software licensing and data protection carefully.",
      "Practice professionalism and legal compliance.",
      "Seek legal guidance when necessary."
    ],
  },
  {
    week: 6,
    title: "Job Roles in Non-IT Fields – Achieving Your Dream",
    speaker: { name: "Ms. Sarmila Sivaraja", title: ["Google Women Techmakers Global Ambassador", "Founder & CEO, 2SF Labs"] },
    icon: "Target",
    images: [
      { src: "careerSession1Image", alt: "Presentation by Ms. Sarmila Sivaraja on Job Roles in Non-IT Fields" },
      { src: "careerSession2Image", alt: "Ms. Sarmila sharing milestones and inspiring students" },
    ],
    summary: "The session explored career opportunities outside traditional IT roles...",
    taught: [
      "Job market values diverse skills; roles in entrepreneurship, research, design, digital marketing, social innovation.",
      "Transferable skills help IT graduates succeed in non-IT roles.",
      "Importance of networking, mentorship, and continuous learning."
    ],
    learned: [
      "Career not limited to IT; IT skills applicable in many fields.",
      "Passion and skills lead to fulfilling careers.",
      "Resilience and risk-taking critical for success."
    ],
    futureImplementation: [
      "Explore both IT and non-IT opportunities.",
      "Strengthen transferable skills.",
      "Seek mentorship and networking.",
      "Focus on innovative thinking."
    ],
  },
  {
    week: 7,
    title: "UI/UX Engineering and Industry Expectations",
    speaker: { name: "Mr. Ravichelvan Kanagasabapathy", title: "Technical Lead, HCLTech Sri Lanka" },
    icon: "Palette",
    images: [
      { src: "uiuxSession1Image", alt: "UI/UX presentation on problem-solving focus" },
      { src: "uiuxSession2Image", alt: "UI/UX session on design thinking" }
    ],
    summary: "The role of UI/UX engineering and company expectations.",
    taught: [
      "Importance of empathy, creativity, and usability.",
      "UI/UX engineers bridge design and development.",
      "Industry expects collaboration, user insight, design thinking.",
      "Accessibility and consistency critical."
    ],
    learned: [
      "UI/UX = creativity + technical skill + problem-solving.",
      "User-centered design highly valued.",
      "Communication and teamwork are essential.",
      "Contributes to product success."
    ],
    futureImplementation: [
      "Practice user-centered design.",
      "Improve tech & creative skills.",
      "Join group projects/discussions.",
      "Build comprehensive UI/UX portfolio."
    ],
  },
  {
    week: 8,
    title: "Data Science Job Opportunities for Fresh Graduates",
    speaker: { name: "Mr. Ravichelvan Kanagasabapathy", title: "Technical Lead, HCLTech Sri Lanka" },
    icon: "BarChart3",
    images: [{ src: "datascienceSession1Image", alt: "Students with Mr. Ravichelvan after Data Science session" }],
    summary: "Growing demand for data science professionals...",
    taught: [
      "Skills: statistics, programming, visualization.",
      "Problem-solving and real-world data handling.",
      "Career paths: data analyst, ML engineer, BI developer, AI specialist.",
      "Portfolio & continuous learning are key."
    ],
    learned: [
      "Data science applies across industries.",
      "Project-based learning is critical.",
      "Foundation in math, stats, coding needed.",
      "Skill development is ongoing."
    ],
    futureImplementation: [
      "Improve Python, SQL, visualization skills.",
      "Participate in challenges (Kaggle).",
      "Build portfolio projects.",
      "Develop communication & storytelling."
    ],
  },
  {
    week: 9,
    title: "Managing Skills & Building Work-Life Balance",
    speaker: { name: "Ms. Kugashini", title: "Wellness & Stress Management Expert" },
    icon: "Heart",
    images: [
      { src: "stressSession1Image", alt: "Explaining stress types and management" },
      { src: "stressSession2Image", alt: "Presentation on Work-Life Balance concept" },
      { src: "stressSession3Image", alt: "Students group photo after session" }
    ],
    summary: "Importance of self-management & work-life balance.",
    taught: [
      "Stress management and time prioritization.",
      "Emotional intelligence and positive thinking.",
      "Work-personal life balance tips.",
      "Self-care and relationships sustaining wellness."
    ],
    learned: [
      "Time management avoids stress.",
      "Resilience and positivity handle pressure.",
      "Balance through conscious choices.",
      "Reflection and relaxation keep focus."
    ],
    futureImplementation: [
      "Create balanced daily routine.",
      "Practice mindfulness and breaks.",
      "Prioritize health and rest.",
      "Set boundaries between work and life."
    ],
  }
];

const EmployabilitySkills = () => {
  const [selectedValue, setSelectedValue] = useState("week1");

  // Helper to get icon component
  const getIcon = (name) => {
    const IconComp = iconMap[name];
    return IconComp ? <IconComp className="h-4 w-4" /> : null;
  };

  return (
    <section id="employability-skills" className="section-padding">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="gradient-text">Employability Skills Development</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Weekly sessions focused on developing essential professional skills for career success
          </p>
        </div>

        {/* Mobile Dropdown only */}
        <div className="mb-8 lg:hidden">
          <select
            aria-label="Select session week"
            className="w-full rounded-md border border-muted p-3 text-base"
            value={selectedValue}
            onChange={(e) => setSelectedValue(e.target.value)}
          >
            {sessionData.map(({ week, title }) => (
              <option key={`week-${week}`} value={`week${week}`}>
                {`Week ${week}: ${title}`}
              </option>
            ))}
          </select>
        </div>

        {/* Desktop tab list */}
        <div className="hidden lg:block max-w-6xl mx-auto">
          <Tabs defaultValue="week1" value={selectedValue} onValueChange={setSelectedValue}>
            <TabsList className="grid w-full grid-cols-1 md:grid-cols-5 lg:grid-cols-9 mb-8">
              {sessionData.map(({ week, icon }) => (
                <TabsTrigger key={`trigger-${week}`} value={`week${week}`} className="flex items-center gap-2 min-w-[110px] px-2 py-2 rounded-md text-xs md:text-base whitespace-nowrap">
                  {getIcon(icon)} {`Week ${week}`}
                </TabsTrigger>
              ))}
            </TabsList>

            {sessionData.map((session) => (
              <TabsContent key={`content-week${session.week}`} value={`week${session.week}`} className="space-y-6">
                <RenderSessionContent session={session} imageMap={imageMap} />
              </TabsContent>
            ))}
          </Tabs>
        </div>

        {/* Mobile content */}
        <div className="lg:hidden max-w-6xl mx-auto">
          {sessionData
            .filter(({ week }) => `week${week}` === selectedValue)
            .map((session) => (
              <RenderSessionContent key={`mobile-content-week${session.week}`} session={session} imageMap={imageMap} />
            ))}
        </div>
      </div>
    </section>
  );
};

const RenderSessionContent = ({ session, imageMap }) => {
  const SessionIconComponent = iconMap[session.icon];
  return (
    <Card className="card-hover">
      <CardHeader className="text-center pb-6">
        <div className="mx-auto mb-4 p-4 bg-primary/10 rounded-full w-fit">
          <SessionIconComponent className="h-8 w-8 text-primary" />
        </div>
        <CardTitle className="text-2xl mb-2">{`Session ${session.week}: ${session.title}`}</CardTitle>
        <div className="flex flex-wrap items-center justify-center gap-4 text-muted-foreground">
          {session.speaker.name && (
            <div className="flex items-center">
              <User className="h-4 w-4 mr-1" />
              {session.speaker.name}
            </div>
          )}
          {session.speaker.title && (
            <Badge variant="secondary">{Array.isArray(session.speaker.title) ? session.speaker.title.join(", ") : session.speaker.title}</Badge>
          )}
        </div>
      </CardHeader>
      
      <CardContent className="space-y-8">
        <div className={`grid gap-4 ${session.images.length > 1 ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3" : ""}`}>
          {session.images.map(({ src, alt }, idx) => (
            <img
              key={`img-${idx}`}
              src={imageMap[src]}
              alt={alt}
              className="w-full h-40 sm:h-48 object-cover rounded-lg shadow-md"
            />
          ))}
        </div>

        <div className="bg-muted/30 rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-4 text-primary flex items-center">
            <Target className="h-5 w-5 mr-2" />
            Topic Summary
          </h3>
          <p className="text-muted-foreground leading-relaxed">{session.summary}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="border-l-4 border-l-primary">
            <CardHeader>
              <CardTitle className="text-lg text-primary">What Was Taught</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-3 text-sm text-muted-foreground">
                {session.taught.map((item, idx) => (
                  <li key={`taught-${idx}`} className="flex items-start">
                    <ArrowRight className="h-4 w-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-accent">
            <CardHeader>
              <CardTitle className="text-lg text-accent">What Was Learned</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-3 text-sm text-muted-foreground">
                {session.learned.map((item, idx) => (
                  <li key={`learned-${idx}`} className="flex items-start">
                    <ArrowRight className="h-4 w-4 text-accent mr-2 mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border-primary/20">
          <CardHeader>
            <CardTitle className="text-lg text-primary">What I Plan to Implement in the Future</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-3 text-sm text-muted-foreground">
              {session.futureImplementation.map((item, idx) => (
                <li key={`future-${idx}`} className="flex items-start">
                  <Target className="h-4 w-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </CardContent>
    </Card>
  );
};

export default EmployabilitySkills;
