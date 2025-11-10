import React from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';

function App() {
  const projects = [
    {
      id: 1,
      title: "SUN TIME UGANDA LTD",
      description: "A solar energy company web application to advertise solar energy products and services ",
      tech: "React, CSS3",
      problem: "",
      solution: "Built an intuitive app with core features and an advanced drag-and-drop interface.",
      demoLink: "https://sun-time-uganda-ltd.vercel.app/",
      githubLink: "https://github.com/omoroisaac/Sun_Time_Uganda-LTD.git", 
    },
    {
      id: 2,
      title: "WeatherDash",
      description: "A clean, responsive weather dashboard that fetches and displays data from a public API.",
      tech: "JavaScript, CSS3, API",
      problem: "Users need quick, accessible weather information.",
      solution: "Created a dashboard for searching cities and viewing current and forecasted conditions.",
      demoLink: "https://weather-dashboard-olive-two.vercel.app/",
      githubLink: "https://github.com/omoroisaac/Weather-Dashboard.git",
    },
    {
      id: 3,
      title: "HEAVEAN WOODS",
      description: "A clean, responsive weather dashboard that fetches and displays data from a public API.",
      tech: "React, CSS3",
      problem: "Users need quick, accessible Hotel booking information.",
      solution: "A wonderful hotel web app that allows visitors to book for hotel rooms and services",
      demoLink: "https://heaven-woods-o3pd.vercel.app/",
      githubLink: "https://github.com/omoroisaac/HEAVEN_WOODS.git",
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