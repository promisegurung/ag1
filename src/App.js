import React from 'react';
import './App.css';
import Header from './containers/header/header'
import Hero from './containers/hero/hero'
import Expertise from './containers/expertise/expertise'
import Services from './containers/services/services'
import ServiceBanner from './containers/serviceBanner/serviceBanner'
import Projects from './containers/projects/projects'
import ProjectBanner from './containers/projectBanner/projectBanner'
import About from './containers/about/about'
import Articles from './containers/articles/articles'
import ArticleBanner from './containers/articleBanner/articleBanner'
import Offices from './containers/offices/offices'
import ContactBanner from './containers/contactBanner/contactBanner'


export default () =>
  <div className="App">
    <Header />
    <Hero />
    <Expertise />
    <Services />
    <ServiceBanner />
    <Projects />
    <ProjectBanner />
    <About />
    <Articles />
    <ArticleBanner />
    <Offices />
    <ContactBanner />
    {/* <h1>Main Header</h1>
    <h2>Secondary Header</h2>
    <h3>Body Header</h3>
    <p>Body text</p> */}
  </div>