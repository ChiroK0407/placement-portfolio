import Hero from '../placement/components/Hero';
import Skills from '../placement/components/Skills';
import Projects from '../placement/components/Projects';
import Experience from '../placement/components/Experience';
import Achievements from '../placement/components/Achievements';
import Contact from '../placement/components/Contact';
import student from '../placement/student.json';

export default function PlacementPortfolio() {
  return (
    <div style={{ position: 'relative', zIndex: 1, minHeight: '100vh' }}>
      <Hero {...student} />
      <Skills skills={student.skills} />
      <Experience experiences={student.experiences} />
      <Projects projects={student.projects} />
      <Achievements achievements={student.achievements} />
      <Contact links={student.links} email={student.email} name={student.name} />
    </div>
  );
}