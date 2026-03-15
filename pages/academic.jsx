import Hero from '../research/components/Hero';
import Projects from '../research/components/Projects';
import Achievements from '../research/components/Achievements';
import Contact from '../research/components/Contact';
import student from '../research/student.json';

export default function ResearchPortfolio() {
  return (
    <>
      <Hero {...student} />
      <Projects projects={student.projects} />
      <Achievements achievements={student.achievements} />
      <Contact links={student.links} />
    </>
  );
}