import Layout from '../../components/Layout';
import Hero from '../components/Hero';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Experience from '../components/Experience';
import Achievements from '../components/Achievements';
import Contact from '../components/Contact';
import student from '../components/student.json';

export default function Home() {
  return (
    <Layout>
      <Hero {...student} />
      <Skills skills={student.skills} />
      <Projects projects={student.projects} />
      <Experience experiences={student.experiences} />
      <Achievements achievements={student.achievements} />
      <Contact links={student.links} />
    </Layout>
  );
}