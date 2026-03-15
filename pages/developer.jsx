import Layout from '../components/Layout';
import Navbar from '../components/Navbar';
import Hero from '../developer/components/Hero';
import Skills from '../developer/components/Skills';
import Projects from '../developer/components/Projects';
import Experience from '../developer/components/Experience';
import Achievements from '../developer/components/Achievements';
import Contact from '../developer/components/Contact';
import student from '../developer/student.json';

export default function DeveloperPortfolio() {
  return (
    <>
      <Navbar />
      <Layout>
        <Hero {...student} />
        <Skills skills={student.skills} />
        <Projects projects={student.projects} />
        <Experience experiences={student.experiences} />
        <Achievements achievements={student.achievements} />
        <Contact links={student.links} />
      </Layout>
    </>
  );
}