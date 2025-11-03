import React from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';

function App() {
  // We will store project data here. This makes it easy to manage and map over.
  const projects = [
    {
      id: 1,
      title: "TaskMaster Pro",
      description: "A feature-rich, drag-and-drop task management application with local storage persistence.",
      tech: "React, CSS3",
      problem: "Many todo apps are too simple or overly complex.",
      solution: "Built an intuitive app with core features and an advanced drag-and-drop interface.",
      demoLink: "#",
      githubLink: "#"
    },
    {
      id: 2,
      title: "WeatherDash",
      description: "A clean, responsive weather dashboard that fetches and displays data from a public API.",
      tech: "JavaScript, CSS3, API",
      problem: "Users need quick, accessible weather information.",
      solution: "Created a dashboard for searching cities and viewing current and forecasted conditions.",
      demoLink: "#",
      githubLink: "#"
    },
    // Add your third project here
  ];

  return (
    <div className="App">
      <Header />
      <Hero />
      <Projects projects={projects} />
      <About />
      <Contact />
    </div>
  );
}

export default App;