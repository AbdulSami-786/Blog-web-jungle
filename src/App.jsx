// Enhanced Jungle-Themed Animated Blog Website (React) - FULLY RESPONSIVE
// Dependencies: react, react-router-dom, framer-motion, styled-components
// Install: npm install react-router-dom framer-motion styled-components

import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useParams, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import styled, { createGlobalStyle, keyframes, css } from "styled-components";

/* ------------------ GLOBAL STYLES & ANIMATIONS ------------------ */
const float = keyframes`
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-10px) rotate(5deg); }
`;

const leafSway = keyframes`
  0% { transform: translateX(0) rotate(-5deg); }
  50% { transform: translateX(-5px) rotate(5deg); }
  100% { transform: translateX(0) rotate(-5deg); }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
`;

const shimmer = keyframes`
  0% { background-position: -200px 0; }
  100% { background-position: 200px 0; }
`;

const fadeInUp = keyframes`
  0% { opacity: 0; transform: translateY(20px); }
  100% { opacity: 1; transform: translateY(0); }
`;

const ripple = keyframes`
  0% { transform: scale(1); opacity: 1; }
  100% { transform: scale(4); opacity: 0; }
`;

const sway = keyframes`
  0%, 100% { transform: rotate(-5deg); }
  50% { transform: rotate(5deg); }
`;

const glow = keyframes`
  0%, 100% { box-shadow: 0 0 5px rgba(76, 175, 80, 0.5); }
  50% { box-shadow: 0 0 20px rgba(76, 175, 80, 0.8); }
`;

const bounce = keyframes`
  0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
  40% { transform: translateY(-10px); }
  60% { transform: translateY(-5px); }
`;

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const slideInLeft = keyframes`
  0% { transform: translateX(-100px); opacity: 0; }
  100% { transform: translateX(0); opacity: 1; }
`;

const slideInRight = keyframes`
  0% { transform: translateX(100px); opacity: 0; }
  100% { transform: translateX(0); opacity: 1; }
`;

const zoomIn = keyframes`
  0% { transform: scale(0.5); opacity: 0; }
  100% { transform: scale(1); opacity: 1; }
`;

const typewriter = keyframes`
  0% { width: 0; }
  100% { width: 100%; }
`;

const jelly = keyframes`
  0%, 100% { transform: scale(1, 1); }
  25% { transform: scale(0.9, 1.1); }
  50% { transform: scale(1.1, 0.9); }
  75% { transform: scale(0.95, 1.05); }
`;

const flip = keyframes`
  0% { transform: perspective(400px) rotateY(0); }
  100% { transform: perspective(400px) rotateY(360deg); }
`;

const wobble = keyframes`
  0%, 100% { transform: translateX(0%); }
  15% { transform: translateX(-5%) rotate(-5deg); }
  30% { transform: translateX(4%) rotate(3deg); }
  45% { transform: translateX(-3%) rotate(-3deg); }
  60% { transform: translateX(2%) rotate(2deg); }
  75% { transform: translateX(-1%) rotate(-1deg); }
`;

const tada = keyframes`
  0% { transform: scale(1); }
  10%, 20% { transform: scale(0.9) rotate(-3deg); }
  30%, 50%, 70%, 90% { transform: scale(1.1) rotate(3deg); }
  40%, 60%, 80% { transform: scale(1.1) rotate(-3deg); }
  100% { transform: scale(1) rotate(0); }
`;

const flash = keyframes`
  0%, 50%, 100% { opacity: 1; }
  25%, 75% { opacity: 0; }
`;

const shake = keyframes`
  0%, 100% { transform: translateX(0); }
  10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
  20%, 40%, 60%, 80% { transform: translateX(5px); }
`;

const swing = keyframes`
  20% { transform: rotate(15deg); }
  40% { transform: rotate(-10deg); }
  60% { transform: rotate(5deg); }
  80% { transform: rotate(-5deg); }
  100% { transform: rotate(0deg); }
`;

const rubberBand = keyframes`
  0% { transform: scale(1); }
  30% { transform: scaleX(1.25) scaleY(0.75); }
  40% { transform: scaleX(0.75) scaleY(1.25); }
  60% { transform: scaleX(1.15) scaleY(0.85); }
  100% { transform: scale(1); }
`;

const vineGrow = keyframes`
  0% { transform: scaleY(0); transform-origin: bottom; }
  100% { transform: scaleY(1); transform-origin: bottom; }
`;

const waterfall = keyframes`
  0% { 
    transform: translateY(-100%) scaleX(1);
    opacity: 0;
  }
  50% { 
    transform: translateY(0%) scaleX(1.2);
    opacity: 1;
  }
  100% { 
    transform: translateY(100%) scaleX(1);
    opacity: 0;
  }
`;

const jungleBackground = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const monkeySwing = keyframes`
  0% { transform: translateX(-100px) rotate(-10deg); }
  25% { transform: translateX(25vw) rotate(0deg); }
  50% { transform: translateX(50vw) rotate(10deg); }
  75% { transform: translateX(75vw) rotate(0deg); }
  100% { transform: translateX(100vw) rotate(-10deg); }

  @media (max-width: 768px) {
    0% { transform: translateX(-50px) rotate(-10deg); }
    100% { transform: translateX(100vw) rotate(-10deg); }
  }
`;

const butterflyFlutter = keyframes`
  0%, 100% { transform: translateY(0) rotate(0deg); }
  25% { transform: translateY(-20px) rotate(-5deg); }
  50% { transform: translateY(-10px) rotate(5deg); }
  75% { transform: translateY(-25px) rotate(0deg); }
`;

const parrotFly = keyframes`
  0% { transform: translateX(100vw) scaleX(1); }
  50% { transform: translateX(50vw) translateY(-50px) scaleX(1); }
  100% { transform: translateX(-100px) scaleX(1); }

  @media (max-width: 768px) {
    0% { transform: translateX(100vw) scaleX(1); }
    100% { transform: translateX(-50px) scaleX(1); }
  }
`;

const waterfallFlow = keyframes`
  0% { background-position: 0% 0%; }
  100% { background-position: 0% 100%; }
`;

// Mobile-first responsive design
const Global = createGlobalStyle`
  :root{
    --jungle-dark: #0d1b13;
    --jungle-mid: #1b4332;
    --jungle-light: #2d6a4f;
    --jungle-accent: #40916c;
    --earth-brown: #8b6b4c;
    --text-light: #f1faee;
    --muted: #a8c6a0;
    --card-bg: rgba(255,255,255,0.08);
    
    /* Responsive breakpoints */
    --mobile: 480px;
    --tablet: 768px;
    --laptop: 1024px;
    --desktop: 1200px;
  }
  
  *{box-sizing:border-box;}
  body{
    margin:0;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    background: linear-gradient(135deg, var(--jungle-dark), var(--jungle-mid));
    color: var(--text-light);
    min-height: 100vh;
    overflow-x: hidden;
    font-size: 16px;
    line-height: 1.6;
  }
  
  a{color:inherit;text-decoration:none;}
  
  /* Improved responsive typography */
  h1 { font-size: 2rem; }
  h2 { font-size: 1.75rem; }
  h3 { font-size: 1.5rem; }
  
  @media (min-width: 768px) {
    body { font-size: 18px; }
    h1 { font-size: 3rem; }
    h2 { font-size: 2.25rem; }
    h3 { font-size: 1.75rem; }
  }
  
  @media (min-width: 1024px) {
    h1 { font-size: 3.5rem; }
    h2 { font-size: 2.5rem; }
  }
  
  /* Custom scrollbar */
  ::-webkit-scrollbar {
    width: 6px;
  }
  ::-webkit-scrollbar-track {
    background: var(--jungle-dark);
  }
  ::-webkit-scrollbar-thumb {
    background: var(--jungle-accent);
    border-radius: 3px;
  }
  
  /* Selection color */
  ::selection {
    background: var(--jungle-accent);
    color: var(--text-light);
  }
`;

// Responsive container
const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px 15px;
  position: relative;
  min-height: 100vh;
  
  @media (min-width: 768px) {
    padding: 30px 20px;
  }
  
  @media (min-width: 1024px) {
    padding: 40px 30px;
  }
`;

/* ------------------ ANIMATED BACKGROUND ELEMENTS ------------------ */
const JungleBackground = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  overflow: hidden;
`;

const Leaf = styled(motion.div)`
  position: absolute;
  background: rgba(76, 175, 80, 0.1);
  border: 1px solid rgba(76, 175, 80, 0.3);
  border-radius: 50% 50% 50% 0;
  transform-origin: center;
  
  /* Smaller leaves on mobile */
  @media (max-width: 768px) {
    opacity: 0.7;
  }
`;

const Vine = styled(motion.div)`
  position: absolute;
  background: linear-gradient(to bottom, transparent, rgba(76, 175, 80, 0.3));
  border-radius: 10px;
  right: 0;
  top: 0;
  
  @media (max-width: 768px) {
    display: none; /* Hide vines on mobile for better performance */
  }
`;

/* ------------------ RESPONSIVE COMPONENTS ------------------ */

// Jungle Animals Animation - Responsive
const JungleAnimals = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: -1;
  
  /* Hide animals on very small screens */
  @media (max-width: 480px) {
    display: none;
  }
`;

const Monkey = styled(motion.div)`
  position: absolute;
  top: 20%;
  font-size: 1.5rem;
  animation: ${monkeySwing} 15s linear infinite;
  
  @media (min-width: 768px) {
    font-size: 2rem;
  }
`;

const Parrot = styled(motion.div)`
  position: absolute;
  top: 10%;
  font-size: 1.2rem;
  animation: ${parrotFly} 20s linear infinite;
  
  @media (min-width: 768px) {
    font-size: 1.5rem;
  }
`;

const Butterfly = styled(motion.div)`
  position: absolute;
  font-size: 1rem;
  animation: ${butterflyFlutter} 3s ease-in-out infinite;
  
  @media (min-width: 768px) {
    font-size: 1.2rem;
  }
`;

// Featured Section - Responsive
const FeaturedSection = styled(motion.section)`
  margin: 40px 0;
  padding: 30px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  
  @media (min-width: 768px) {
    margin: 60px 0;
    padding: 40px 0;
  }
`;

const SectionTitle = styled(motion.h2)`
  font-size: 1.75rem;
  text-align: center;
  margin-bottom: 30px;
  background: linear-gradient(90deg, #f1faee, #52b788, #40916c);
  -webkit-background-clip: text;
  color: transparent;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 3px;
    background: linear-gradient(90deg, transparent, var(--jungle-accent), transparent);
  }
  
  @media (min-width: 768px) {
    font-size: 2.25rem;
    margin-bottom: 40px;
    
    &::after {
      width: 100px;
    }
  }
  
  @media (min-width: 1024px) {
    font-size: 2.5rem;
  }
`;

// Stats Section - Responsive
const StatsSection = styled(motion.section)`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin: 40px 0;
  padding: 30px 20px;
  background: var(--card-bg);
  border-radius: 16px;
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  
  @media (min-width: 768px) {
    grid-template-columns: repeat(4, 1fr);
    gap: 30px;
    margin: 60px 0;
    padding: 40px;
  }
  
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 15px;
    padding: 20px 15px;
  }
`;

const StatCard = styled(motion.div)`
  text-align: center;
  padding: 15px;
  
  @media (min-width: 768px) {
    padding: 20px;
  }
`;

const StatNumber = styled(motion.div)`
  font-size: 2rem;
  font-weight: 800;
  color: var(--jungle-accent);
  margin-bottom: 8px;
  
  @media (min-width: 768px) {
    font-size: 3rem;
    margin-bottom: 10px;
  }
`;

const StatLabel = styled.div`
  font-size: 0.9rem;
  color: var(--muted);
  font-weight: 500;
  
  @media (min-width: 768px) {
    font-size: 1rem;
  }
`;

// Newsletter Section - Responsive
const NewsletterSection = styled(motion.section)`
  background: linear-gradient(135deg, var(--jungle-mid), var(--jungle-light));
  padding: 40px 20px;
  border-radius: 16px;
  text-align: center;
  margin: 40px 0;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%232d6a4f' fill-opacity='0.1' fill-rule='evenodd'/%3E%3C/svg%3E");
    animation: ${waterfallFlow} 20s linear infinite;
  }
  
  @media (min-width: 768px) {
    padding: 60px 40px;
    margin: 60px 0;
    border-radius: 20px;
  }
`;

const NewsletterForm = styled(motion.form)`
  display: flex;
  flex-direction: column;
  gap: 15px;
  max-width: 500px;
  margin: 25px auto 0;
  position: relative;
  z-index: 2;
  
  @media (min-width: 768px) {
    flex-direction: row;
    margin: 30px auto 0;
  }
`;

const NewsletterInput = styled.input`
  flex: 1;
  padding: 15px 20px;
  border: none;
  border-radius: 50px;
  background: rgba(255, 255, 255, 0.9);
  font-size: 1rem;
  outline: none;
  
  &::placeholder {
    color: var(--muted);
  }
  
  @media (max-width: 767px) {
    width: 100%;
  }
`;

// Category Filter - Responsive
const CategoryFilter = styled(motion.div)`
  display: flex;
  justify-content: center;
  gap: 10px;
  margin: 30px 0;
  flex-wrap: wrap;
  
  @media (min-width: 768px) {
    gap: 15px;
    margin: 40px 0;
  }
`;

const CategoryButton = styled(motion.button)`
  background: ${props => props.active ? 'linear-gradient(90deg, var(--jungle-light), var(--jungle-accent))' : 'rgba(255, 255, 255, 0.1)'};
  border: none;
  color: white;
  padding: 8px 16px;
  border-radius: 20px;
  font-weight: 500;
  cursor: pointer;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
  font-size: 0.9rem;
  white-space: nowrap;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  }
  
  @media (min-width: 768px) {
    padding: 10px 20px;
    font-size: 1rem;
  }
`;

// Search Bar - Responsive
const SearchBar = styled(motion.div)`
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 25px;
  padding: 8px 15px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  width: 100%;
  max-width: 250px;
  
  @media (max-width: 768px) {
    max-width: 200px;
    margin: 10px 0;
  }
  
  @media (max-width: 480px) {
    max-width: 100%;
    order: 3;
    margin-top: 15px;
  }
`;

const SearchInput = styled.input`
  background: transparent;
  border: none;
  color: white;
  outline: none;
  width: 100%;
  font-size: 0.9rem;
  
  &::placeholder {
    color: var(--muted);
    font-size: 0.9rem;
  }
`;

/* ------------------ WATERFALL TRANSITION COMPONENT ------------------ */
const WaterfallTransition = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(180deg, 
    rgba(45, 106, 79, 0.8) 0%, 
    rgba(64, 145, 108, 0.6) 50%, 
    rgba(139, 107, 76, 0.4) 100%);
  z-index: 9999;
  pointer-events: none;
  transform: translateY(-100%);
  
  ${props => props.animate && css`
    animation: ${waterfall} 1.2s ease-in-out;
  `}
`;

/* ------------------ RESPONSIVE NAVBAR ------------------ */
const NavBar = styled(motion.nav)`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  padding: 15px 0;
  margin-bottom: 30px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  gap: 15px;
  
  @media (min-width: 768px) {
    flex-direction: row;
    padding: 20px 0;
    margin-bottom: 40px;
    gap: 0;
  }
`;

const Logo = styled(motion.div)`
  font-size: 1.75rem;
  font-weight: 800;
  background: linear-gradient(90deg, #2d6a4f, #40916c, #52b788);
  -webkit-background-clip: text;
  color: transparent;
  display: flex;
  align-items: center;
  gap: 8px;
  
  &::after {
    content: "🌿";
    font-size: 1.5rem;
    ${css`animation: ${float} 3s ease-in-out infinite;`}
  }
  
  @media (min-width: 768px) {
    font-size: 2rem;
    
    &::after {
      font-size: 1.75rem;
    }
  }
`;

const NavLinks = styled(motion.div)`
  display: flex;
  gap: 20px;
  order: 2;
  
  a {
    position: relative;
    padding: 8px 0;
    font-weight: 500;
    transition: all 0.3s ease;
    font-size: 0.95rem;
    
    &:hover {
      color: var(--jungle-accent);
      ${css`animation: ${rubberBand} 1s;`}
    }
    
    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 0;
      height: 2px;
      background: var(--jungle-accent);
      transition: width 0.3s ease;
    }
    
    &:hover::after {
      width: 100%;
    }
  }
  
  @media (min-width: 768px) {
    order: 0;
    gap: 30px;
    
    a {
      font-size: 1rem;
    }
  }
`;

const NavContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  gap: 15px;
  
  @media (min-width: 768px) {
    flex-direction: row;
    justify-content: space-between;
    width: auto;
    gap: 30px;
  }
  
  @media (max-width: 480px) {
    gap: 10px;
  }
`;

/* ------------------ RESPONSIVE HERO SECTION ------------------ */
const HeroSection = styled(motion.section)`
  text-align: center;
  padding: 40px 0;
  margin-bottom: 40px;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 150px;
    height: 150px;
    background: radial-gradient(circle, rgba(64, 145, 108, 0.2) 0%, rgba(45, 106, 79, 0) 70%);
    border-radius: 50%;
    z-index: -1;
    ${css`animation: ${pulse} 4s ease-in-out infinite;`}
  }
  
  @media (min-width: 768px) {
    padding: 60px 0;
    margin-bottom: 60px;
    
    &::before {
      width: 200px;
      height: 200px;
    }
  }
`;

const HeroTitle = styled(motion.h1)`
  font-size: 2.25rem;
  font-weight: 800;
  margin-bottom: 15px;
  background: linear-gradient(90deg, #f1faee, #40916c, #52b788);
  -webkit-background-clip: text;
  color: transparent;
  line-height: 1.2;
  position: relative;
  overflow: hidden;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 100%;
    height: 3px;
    background: linear-gradient(90deg, transparent, var(--jungle-accent), transparent);
    ${css`animation: ${shimmer} 3s infinite;`}
  }
  
  @media (min-width: 768px) {
    font-size: 3rem;
    margin-bottom: 20px;
  }
  
  @media (min-width: 1024px) {
    font-size: 3.5rem;
  }
  
  @media (max-width: 480px) {
    font-size: 1.875rem;
  }
`;

const HeroSubtitle = styled(motion.p)`
  font-size: 1.1rem;
  color: var(--muted);
  max-width: 100%;
  margin: 0 auto 25px;
  line-height: 1.6;
  padding: 0 10px;
  ${css`animation: ${fadeInUp} 1s ease-out;`}
  
  @media (min-width: 768px) {
    font-size: 1.2rem;
    max-width: 600px;
    margin-bottom: 30px;
    padding: 0;
  }
  
  @media (max-width: 480px) {
    font-size: 1rem;
    padding: 0 5px;
  }
`;

const CTAButton = styled(motion.button)`
  background: linear-gradient(90deg, var(--jungle-light), var(--jungle-accent));
  border: none;
  color: white;
  padding: 12px 25px;
  border-radius: 50px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(64, 145, 108, 0.3);
  position: relative;
  overflow: hidden;
  ${css`animation: ${glow} 2s infinite;`}
  width: auto;
  min-width: 140px;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
    transition: left 0.5s;
  }
  
  &:hover::before {
    left: 100%;
  }
  
  &:hover {
    ${css`
      animation: ${bounce} 0.6s, ${glow} 2s infinite;
    `}
  }
  
  @media (max-width: 480px) {
    padding: 10px 20px;
    font-size: 0.9rem;
    min-width: 120px;
  }
`;

const ButtonGroup = styled(motion.div)`
  display: flex;
  gap: 15px;
  justify-content: center;
  flex-wrap: wrap;
  
  @media (max-width: 480px) {
    gap: 10px;
  }
`;

/* ------------------ RESPONSIVE BLOG CARD ------------------ */
const BlogCard = styled(motion.article)`
  background: var(--card-bg);
  padding: 20px;
  border-radius: 12px;
  backdrop-filter: blur(12px);
  margin-bottom: 20px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
  cursor: pointer;
  
  /* Jungle background effect on hover */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 200%;
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(64, 145, 108, 0.1),
      rgba(45, 106, 79, 0.2),
      rgba(64, 145, 108, 0.1),
      transparent
    );
    transform: skewX(-15deg);
    transition: left 0.6s ease;
    z-index: 1;
  }
  
  &:hover::before {
    left: 100%;
    ${css`animation: ${jungleBackground} 2s ease-in-out;`}
  }
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 4px;
    height: 100%;
    background: linear-gradient(to bottom, var(--jungle-light), var(--jungle-accent));
    transform: scaleY(0);
    transition: transform 0.3s ease;
  }
  
  &:hover::after {
    transform: scaleY(1);
  }
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
  }
  
  /* Content wrapper to stay above jungle effect */
  .card-content {
    position: relative;
    z-index: 2;
  }
  
  @media (min-width: 768px) {
    padding: 30px;
    border-radius: 16px;
    margin-bottom: 30px;
    
    &:hover {
      transform: translateY(-5px);
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
    }
  }
`;

const BlogImage = styled(motion.img)`
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 15px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    transform: scale(1.03);
    ${css`animation: ${glow} 1.5s infinite;`}
  }
  
  @media (min-width: 768px) {
    height: 200px;
    border-radius: 12px;
    margin-bottom: 20px;
  }
`;

const BlogTitle = styled(motion.h2)`
  font-size: 1.25rem;
  margin-bottom: 12px;
  color: var(--text-light);
  line-height: 1.4;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 0;
    height: 2px;
    background: var(--jungle-accent);
    transition: width 0.3s ease;
  }
  
  &:hover::after {
    width: 100%;
  }
  
  @media (min-width: 768px) {
    font-size: 1.5rem;
    margin-bottom: 15px;
  }
`;

const BlogExcerpt = styled(motion.p)`
  color: var(--muted);
  margin-bottom: 15px;
  line-height: 1.6;
  font-size: 0.95rem;
  
  @media (min-width: 768px) {
    margin-bottom: 20px;
    font-size: 1rem;
  }
`;

const ReadMoreLink = styled(motion(Link))`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--jungle-accent);
  font-weight: 600;
  position: relative;
  font-size: 0.95rem;
  
  &::after {
    content: '→';
    transition: transform 0.3s ease;
  }
  
  &:hover::after {
    transform: translateX(5px);
    ${css`animation: ${shake} 0.5s;`}
  }
  
  &:hover {
    ${css`animation: ${tada} 0.5s;`}
  }
  
  @media (min-width: 768px) {
    font-size: 1rem;
  }
`;

/* ------------------ RESPONSIVE BLOG GRID ------------------ */
const BlogGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  margin-top: 30px;
  
  @media (min-width: 480px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 25px;
    margin-top: 40px;
  }
  
  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
    gap: 30px;
  }
  
  @media (min-width: 1200px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

/* ------------------ RESPONSIVE IMAGE MODAL ------------------ */
const ModalOverlay = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(13, 27, 19, 0.95);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  backdrop-filter: blur(10px);
  padding: 20px;
  
  @media (max-width: 480px) {
    padding: 10px;
  }
`;

const ModalContent = styled(motion.div)`
  max-width: 95%;
  max-height: 95%;
  position: relative;
  
  img {
    max-width: 100%;
    max-height: 85vh;
    border-radius: 12px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  }
  
  @media (max-width: 480px) {
    max-width: 100%;
    max-height: 90%;
  }
`;

const CloseButton = styled(motion.button)`
  position: absolute;
  top: -40px;
  right: 0;
  background: var(--jungle-accent);
  border: none;
  color: white;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  
  &:hover {
    ${css`
      animation: ${spin} 0.5s, ${glow} 1s infinite;
    `}
  }
  
  @media (max-width: 480px) {
    top: -35px;
    right: -10px;
  }
`;

/* ------------------ RESPONSIVE FORM STYLES ------------------ */
const FormContainer = styled(motion.div)`
  max-width: 100%;
  margin: 0 auto;
  padding: 25px 20px;
  background: var(--card-bg);
  border-radius: 12px;
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  
  @media (min-width: 768px) {
    max-width: 600px;
    padding: 40px;
    border-radius: 16px;
  }
`;

const FormGroup = styled.div`
  margin-bottom: 20px;
  
  @media (min-width: 768px) {
    margin-bottom: 25px;
  }
`;

const Label = styled.label`
  display: block;
  margin-bottom: 8px;
  color: var(--text-light);
  font-weight: 500;
  font-size: 0.95rem;
  
  @media (min-width: 768px) {
    font-size: 1rem;
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  color: var(--text-light);
  font-size: 1rem;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: var(--jungle-accent);
    box-shadow: 0 0 0 3px rgba(64, 145, 108, 0.1);
  }

  &::placeholder {
    color: var(--muted);
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  color: var(--text-light);
  font-size: 1rem;
  min-height: 120px;
  resize: vertical;
  transition: all 0.3s ease;
  font-family: 'Inter', sans-serif;

  &:focus {
    outline: none;
    border-color: var(--jungle-accent);
    box-shadow: 0 0 0 3px rgba(64, 145, 108, 0.1);
  }

  &::placeholder {
    color: var(--muted);
  }
`;

const SubmitButton = styled(motion.button)`
  background: linear-gradient(90deg, var(--jungle-light), var(--jungle-accent));
  border: none;
  color: white;
  padding: 12px 30px;
  border-radius: 50px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  width: 100%;
  box-shadow: 0 4px 15px rgba(64, 145, 108, 0.3);
  position: relative;
  overflow: hidden;

  &:hover {
    ${css`
      animation: ${glow} 1s infinite;
    `}
  }
`;

/* ------------------ BLOG DATA ------------------ */
const posts = [
  {
    id: "amazon-secrets",
    title: "10 Secrets of the Amazon Rainforest",
    excerpt: "Discover the hidden wonders and ancient mysteries of the world's largest tropical rainforest.",
    content: `
# 10 Secrets of the Amazon Rainforest

The Amazon rainforest is one of the most biodiverse places on Earth, home to millions of species and indigenous communities with ancient wisdom.

![Amazon rainforest canopy](https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80)

## The Uncontacted Tribes

Deep within the Amazon live tribes that have never had contact with the modern world. These communities maintain ancient traditions and possess incredible knowledge of the rainforest's medicinal plants and ecosystems.

![Amazon river](https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80)

## Medicinal Plants

The Amazon is often called "the world's largest pharmacy" due to the thousands of plants with medicinal properties that indigenous communities have used for centuries.

The preservation of the Amazon is crucial for global climate regulation and biodiversity conservation.
    `,
    readTime: "25 min read",
    category: "Rainforest",
    images: [
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    ]
  },
  {
    id: "jungle-wildlife",
    title: "The Most Colorful Jungle Wildlife",
    excerpt: "From vibrant birds to exotic insects, discover nature's living rainbow in the jungle.",
    content: `
# The Most Colorful Jungle Wildlife

Jungles are home to some of the most spectacular and colorful creatures on our planet. The competition for survival has led to incredible evolutionary adaptations.

![Colorful macaw](https://images.unsplash.com/photo-1552728089-57bdde30beb3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80)

## The Scarlet Macaw

With its vibrant red, yellow, and blue feathers, the scarlet macaw is one of the most recognizable jungle birds. These intelligent parrots can live up to 50 years and form strong pair bonds.

![Poison dart frog](https://images.unsplash.com/photo-1559253664-ca249d4608c6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80)

## Poison Dart Frogs

These tiny, brightly colored frogs warn predators of their toxicity through their vibrant hues. Some species have enough poison to kill 10 adult humans.

The incredible biodiversity of jungle wildlife continues to amaze scientists and nature enthusiasts alike.
    `,
    readTime: "28 min read",
    category: "Wildlife",
    images: [
      "https://images.unsplash.com/photo-1552728089-57bdde30beb3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1559253664-ca249d4608c6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    ]
  },
  {
    id: "canopy-exploration",
    title: "Life in the Treetops: Exploring Jungle Canopies",
    excerpt: "Discover the mysterious world above the forest floor where most jungle life thrives.",
    content: `
# Life in the Treetops: Exploring Jungle Canopies

The jungle canopy is often called "the last biological frontier" because it remains one of the least explored ecosystems on Earth.

![Jungle canopy](https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80)

Scientists estimate that up to 50% of all land species live in jungle canopies, yet we've only begun to understand this complex ecosystem.
    `,
    readTime: "6 min read",
    category: "Exploration",
    images: [
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    ]
  },
  {
    id: "jungle-conservation",
    title: "Saving Our Jungles: Conservation Success Stories",
    excerpt: "Inspiring stories of how communities are protecting and restoring tropical forests.",
    content: `
# Saving Our Jungles: Conservation Success Stories

Despite the challenges facing tropical forests worldwide, there are remarkable conservation victories that give us hope for the future.

![Forest conservation](https://images.unsplash.com/photo-1464822759849-e2de55ecd4e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80)

From community-led initiatives to international partnerships, these success stories show that conservation efforts can make a real difference.
    `,
    readTime: "8 min read",
    category: "Conservation",
    images: [
      "https://images.unsplash.com/photo-1464822759849-e2de55ecd4e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    ]
  },
  {
    id: "jungle-medicine",
    title: "Ancient Healing: Traditional Jungle Medicine",
    excerpt: "Discover the incredible medicinal plants and traditional healing practices of jungle communities.",
    content: `
# Ancient Healing: Traditional Jungle Medicine

Indigenous communities have developed sophisticated medical knowledge over thousands of years, with many modern medicines originating from jungle plants.

![Medicinal plants](https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80)

Approximately 25% of modern medicines are derived from rainforest plants, yet less than 1% of jungle plants have been studied for their medicinal potential.
    `,
    readTime: "7 min read",
    category: "Medicine",
    images: [
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    ]
  }
];

/* ------------------ COMPONENTS ------------------ */

/* ------------------ ANIMATED BACKGROUND COMPONENT ------------------ */
function AnimatedBackground() {
  const [leaves, setLeaves] = useState([]);
  const [vines, setVines] = useState([]);
  const [waterfalls, setWaterfalls] = useState([]);
  
  useEffect(() => {
    // Create initial leaves - fewer on mobile
    const leafCount = window.innerWidth < 768 ? 15 : 25;
    const initialLeaves = Array.from({ length: leafCount }, (_, i) => ({
      id: i,
      size: Math.random() * 40 + 20,
      left: Math.random() * 100,
      delay: Math.random() * 20,
      duration: Math.random() * 15 + 10,
      rotation: Math.random() * 360
    }));
    setLeaves(initialLeaves);

    // Create vines - only on desktop
    if (window.innerWidth >= 768) {
      const initialVines = Array.from({ length: 5 }, (_, i) => ({
        id: i,
        height: Math.random() * 200 + 100,
        delay: Math.random() * 5,
        duration: Math.random() * 10 + 15
      }));
      setVines(initialVines);
    }

    // Create waterfall effects
    const initialWaterfalls = Array.from({ length: 3 }, (_, i) => ({
      id: i,
      left: 10 + i * 30,
      height: Math.random() * 100 + 200,
      duration: Math.random() * 3 + 2
    }));
    setWaterfalls(initialWaterfalls);
  }, []);
  
  return (
    <JungleBackground>
      {leaves.map(leaf => (
        <Leaf
          key={leaf.id}
          style={{
            width: leaf.size,
            height: leaf.size,
            left: `${leaf.left}%`,
            top: `${Math.random() * 100}%`,
            transform: `rotate(${leaf.rotation}deg)`
          }}
          animate={{
            y: [-50, -window.innerHeight],
            opacity: [0, 0.8, 0],
            scale: [0.8, 1.2, 0.9],
            rotate: [leaf.rotation, leaf.rotation + 180]
          }}
          transition={{
            duration: leaf.duration,
            delay: leaf.delay,
            repeat: Infinity,
            repeatType: "loop"
          }}
        />
      ))}
      {vines.map(vine => (
        <Vine
          key={vine.id}
          style={{
            width: '8px',
            height: `${vine.height}px`,
            right: `${10 + vine.id * 15}%`
          }}
          animate={{
            scaleY: [0, 1],
            opacity: [0, 0.6]
          }}
          transition={{
            duration: vine.duration,
            delay: vine.delay,
            repeat: Infinity,
            repeatType: "reverse"
          }}
        />
      ))}
      {waterfalls.map(waterfall => (
        <motion.div
          key={waterfall.id}
          style={{
            position: 'absolute',
            left: `${waterfall.left}%`,
            top: '0',
            width: '4px',
            height: `${waterfall.height}px`,
            background: 'linear-gradient(to bottom, transparent, rgba(64, 145, 108, 0.6), transparent)',
            borderRadius: '2px'
          }}
          animate={{
            y: [0, 100],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: waterfall.duration,
            repeat: Infinity,
            repeatType: "loop",
            delay: waterfall.id * 0.5
          }}
        />
      ))}
    </JungleBackground>
  );
}

/* ------------------ JUNGLE ANIMALS COMPONENT ------------------ */
function JungleAnimalsComponent() {
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 480);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  
  if (isMobile) {
    return null; // Don't render animals on very small screens
  }
  
  return (
    <JungleAnimals>
      <Monkey>🐒</Monkey>
      <Parrot>🦜</Parrot>
      <Butterfly style={{ top: '40%', left: '20%' }}>🦋</Butterfly>
      <Butterfly style={{ top: '60%', left: '80%', animationDelay: '1.5s' }}>🦋</Butterfly>
      <Butterfly style={{ top: '30%', left: '60%', animationDelay: '0.7s' }}>🦋</Butterfly>
    </JungleAnimals>
  );
}

/* ------------------ IMAGE MODAL COMPONENT ------------------ */
function ImageModal({ image, onClose }) {
  return (
    <ModalOverlay
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <ModalContent
        initial={{ scale: 0.5, rotateY: 180 }}
        animate={{ scale: 1, rotateY: 0 }}
        exit={{ scale: 0.5, rotateY: -180 }}
        transition={{ type: "spring", stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
      >
        <CloseButton
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          onClick={onClose}
        >
          ×
        </CloseButton>
        <motion.img 
          src={image} 
          alt="Enlarged view"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        />
      </ModalContent>
    </ModalOverlay>
  );
}

/* ------------------ BLOG CARD COMPONENT ------------------ */
function BlogCardComponent({ post, index, onCardClick }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <BlogCard
      key={post.id}
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ 
        scale: 1.03,
        transition: { type: "spring", stiffness: 300 }
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={() => onCardClick(post.id)}
    >
      <div className="card-content">
        {post.images && post.images[0] && (
          <BlogImage 
            src={post.images[0]} 
            alt={post.title}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400 }}
          />
        )}
        <div style={{ 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center", 
          marginBottom: "10px",
          flexWrap: 'wrap',
          gap: '8px'
        }}>
          <span style={{ 
            fontSize: "0.8rem", 
            color: "var(--jungle-accent)", 
            fontWeight: "600",
            background: "rgba(64, 145, 108, 0.1)",
            padding: "4px 10px",
            borderRadius: "20px"
          }}>
            {post.category}
          </span>
          <span style={{ fontSize: "0.8rem", color: "var(--muted)" }}>
            {post.readTime}
          </span>
        </div>
        <BlogTitle>{post.title}</BlogTitle>
        <BlogExcerpt>{post.excerpt}</BlogExcerpt>
        <ReadMoreLink 
          to={`/blog/${post.id}`}
          whileHover={{ x: 5 }}
        >
          Read More
        </ReadMoreLink>
      </div>
    </BlogCard>
  );
}

/* ------------------ PAGES ------------------ */

/* ------------------ HOME PAGE ------------------ */
function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionTo, setTransitionTo] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const navigate = useNavigate();

  const categories = ['All', 'Rainforest', 'Wildlife', 'Conservation', 'Medicine', 'Exploration'];

  const filteredPosts = activeCategory === 'All' 
    ? posts 
    : posts.filter(post => post.category === activeCategory);

  const featuredPost = posts[0];

  const handleCardClick = (postId) => {
    setTransitionTo(postId);
    setIsTransitioning(true);
    
    setTimeout(() => {
      navigate(`/blog/${postId}`);
      setTimeout(() => {
        setIsTransitioning(false);
        setTransitionTo(null);
      }, 100);
    }, 800);
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    alert(`Thanks for subscribing with ${newsletterEmail}! Welcome to the jungle community!`);
    setNewsletterEmail('');
  };

  return (
    <>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{
          filter: isTransitioning ? 'blur(10px)' : 'none',
          transition: 'filter 0.5s ease'
        }}
      >
        {/* Enhanced Hero Section */}
        <HeroSection>
          <HeroTitle
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 50 }}
          >
            Discover The Heart Of The Jungle
          </HeroTitle>
          <HeroSubtitle
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Journey deep into tropical forests where ancient trees whisper secrets and 
            vibrant wildlife thrives. Explore ecosystems that breathe life into our planet.
          </HeroSubtitle>
          <ButtonGroup
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <CTAButton
              whileHover={{ scale: 1.05, boxShadow: "0 6px 20px rgba(64, 145, 108, 0.4)" }}
              whileTap={{ scale: 0.95 }}
            >
              Start Exploring
            </CTAButton>
            <CTAButton
              whileHover={{ scale: 1.05, boxShadow: "0 6px 20px rgba(139, 107, 76, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              style={{
                background: 'linear-gradient(90deg, var(--earth-brown), #a68a64)',
                animation: 'none'
              }}
            >
              Watch Documentary
            </CTAButton>
          </ButtonGroup>
        </HeroSection>

        {/* Stats Section */}
        <StatsSection
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <StatCard whileHover={{ scale: 1.05 }}>
            <StatNumber
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              50%
            </StatNumber>
            <StatLabel>Of World's Species</StatLabel>
          </StatCard>
          <StatCard whileHover={{ scale: 1.05 }}>
            <StatNumber
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            >
              28M+
            </StatNumber>
            <StatLabel>Square Kilometers</StatLabel>
          </StatCard>
          <StatCard whileHover={{ scale: 1.05 }}>
            <StatNumber
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            >
              400B
            </StatNumber>
            <StatLabel>Trees in Amazon</StatLabel>
          </StatCard>
          <StatCard whileHover={{ scale: 1.05 }}>
            <StatNumber
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
            >
              25%
            </StatNumber>
            <StatLabel>Modern Medicines</StatLabel>
          </StatCard>
        </StatsSection>

        {/* Featured Post */}
        <FeaturedSection
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <SectionTitle
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            Featured Story
          </SectionTitle>
          <BlogCard
            style={{ maxWidth: '100%', margin: '0 auto' }}
            whileHover={{ scale: 1.02 }}
            onClick={() => handleCardClick(featuredPost.id)}
          >
            <div className="card-content">
              {featuredPost.images && featuredPost.images[0] && (
                <BlogImage 
                  src={featuredPost.images[0]} 
                  alt={featuredPost.title}
                  style={{ height: '250px' }}
                />
              )}
              <div style={{ 
                display: "flex", 
                justifyContent: "space-between", 
                alignItems: "center", 
                marginBottom: "15px",
                flexWrap: 'wrap',
                gap: '10px'
              }}>
                <span style={{ 
                  fontSize: "0.9rem", 
                  color: "var(--jungle-accent)", 
                  fontWeight: "600",
                  background: "rgba(64, 145, 108, 0.1)",
                  padding: "6px 12px",
                  borderRadius: "20px"
                }}>
                  {featuredPost.category} • Featured
                </span>
                <span style={{ fontSize: "0.9rem", color: "var(--muted)" }}>
                  {featuredPost.readTime}
                </span>
              </div>
              <BlogTitle style={{ fontSize: '1.5rem' }}>{featuredPost.title}</BlogTitle>
              <BlogExcerpt style={{ fontSize: '1rem' }}>{featuredPost.excerpt}</BlogExcerpt>
              <ReadMoreLink 
                to={`/blog/${featuredPost.id}`}
                whileHover={{ x: 5 }}
              >
                Read Full Story
              </ReadMoreLink>
            </div>
          </BlogCard>
        </FeaturedSection>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          <SectionTitle>Explore Topics</SectionTitle>
          <CategoryFilter>
            {categories.map((category, index) => (
              <CategoryButton
                key={category}
                active={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </CategoryButton>
            ))}
          </CategoryFilter>
        </motion.div>

        {/* Blog Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.4 }}
        >
          <BlogGrid>
            {filteredPosts.map((post, index) => (
              <BlogCardComponent 
                key={post.id} 
                post={post} 
                index={index} 
                onCardClick={handleCardClick}
              />
            ))}
          </BlogGrid>
        </motion.div>

        {/* Newsletter Section */}
        <NewsletterSection
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.6 }}
        >
          <motion.h3
            style={{ fontSize: '1.75rem', marginBottom: '15px', position: 'relative', zIndex: 2 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.8 }}
          >
            Join the Jungle Journey
          </motion.h3>
          <motion.p
            style={{ color: 'var(--text-light)', fontSize: '1rem', position: 'relative', zIndex: 2 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2 }}
          >
            Get weekly updates on rainforest discoveries, conservation news, and exclusive content
          </motion.p>
          <NewsletterForm
            onSubmit={handleNewsletterSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2.2 }}
          >
            <NewsletterInput
              type="email"
              placeholder="Enter your email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              required
            />
            <CTAButton
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{ whiteSpace: 'nowrap' }}
            >
              Subscribe
            </CTAButton>
          </NewsletterForm>
        </NewsletterSection>
      </motion.div>

      {/* Enhanced Jungle Animals Animation */}
      <JungleAnimalsComponent />

      {/* Waterfall Transition Overlay */}
      <AnimatePresence>
        {isTransitioning && (
          <WaterfallTransition
            initial={{ y: "-100%" }}
            animate={{ 
              y: ["-100%", "0%", "100%"],
              opacity: [0, 1, 0]
            }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{
              duration: 1.2,
              ease: "easeInOut",
              times: [0, 0.5, 1]
            }}
            animate={true}
          />
        )}
      </AnimatePresence>
    </>
  );
}

/* ------------------ BLOG POST PAGE ------------------ */
function BlogPost() {
  const { slug } = useParams();
  const post = posts.find(p => p.id === slug);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  if (!post) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{ textAlign: 'center', padding: '60px 20px' }}
      >
        <h1>Post not found</h1>
        <p>The article you're looking for doesn't exist.</p>
        <ReadMoreLink to="/" whileHover={{ x: -5 }}>
          ← Back to home
        </ReadMoreLink>
      </motion.div>
    );
  }

  const renderContent = (content) => {
    const sections = content.split('\n## ');
    return sections.map((section, index) => {
      if (index === 0) {
        const lines = section.split('\n').filter(line => line.trim());
        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            {lines.map((line, lineIndex) => {
              if (line.startsWith('![')) {
                const altText = line.match(/\!\[(.*?)\]/)?.[1];
                const imageUrl = line.match(/\((.*?)\)/)?.[1];
                const imageIndex = post.images?.indexOf(imageUrl) || 0;
                
                return (
                  <motion.div
                    key={lineIndex}
                    className="image-container"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <BlogImage 
                      src={imageUrl} 
                      alt={altText}
                      onClick={() => setSelectedImage(imageUrl)}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.3 + (imageIndex * 0.1) }}
                    />
                  </motion.div>
                );
              } else if (line.startsWith('#')) {
                return <h1 key={lineIndex} style={{ fontSize: '2rem', marginBottom: '1rem' }}>{line.replace('#', '').trim()}</h1>;
              } else {
                return <p key={lineIndex} style={{ marginBottom: '1rem', lineHeight: '1.8' }}>{line}</p>;
              }
            })}
          </motion.div>
        );
      } else {
        const [header, ...bodyLines] = section.split('\n');
        const imageLines = bodyLines.filter(line => line.startsWith('!['));
        const textLines = bodyLines.filter(line => !line.startsWith('!['));
        
        return (
          <motion.section
            key={index}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            style={{ marginBottom: '2rem' }}
          >
            <h2 style={{ fontSize: '1.75rem', marginBottom: '1rem', color: 'var(--jungle-accent)' }}>{header}</h2>
            
            {textLines.map((line, lineIndex) => (
              <p key={lineIndex} style={{ marginBottom: '1rem', lineHeight: '1.8' }}>{line}</p>
            ))}
            
            {imageLines.map((line, lineIndex) => {
              const altText = line.match(/\!\[(.*?)\]/)?.[1];
              const imageUrl = line.match(/\((.*?)\)/)?.[1];
              const imageIndex = post.images?.indexOf(imageUrl) || 0;
              
              return (
                <motion.div
                  key={lineIndex}
                  className="image-container"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <BlogImage 
                    src={imageUrl} 
                    alt={altText}
                    onClick={() => setSelectedImage(imageUrl)}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 + (imageIndex * 0.1) }}
                  />
                </motion.div>
              );
            })}
          </motion.section>
        );
      }
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, filter: "blur(20px)" }}
      animate={{ 
        opacity: isLoaded ? 1 : 0, 
        filter: isLoaded ? "blur(0px)" : "blur(20px)" 
      }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        style={{ marginBottom: "30px" }}
      >
        <span style={{ 
          fontSize: "0.9rem", 
          color: "var(--jungle-accent)", 
          fontWeight: "600",
          background: "rgba(64, 145, 108, 0.1)",
          padding: "6px 12px",
          borderRadius: "20px",
          display: "inline-block",
          marginBottom: "15px"
        }}>
          {post.category}
        </span>
        <h1 style={{ fontSize: "2rem", marginBottom: "10px", lineHeight: "1.2" }}>
          {post.title}
        </h1>
        <div style={{ 
          display: "flex", 
          alignItems: "center", 
          gap: "15px",
          color: "var(--muted)",
          fontSize: "0.9rem",
          marginBottom: "30px",
          flexWrap: 'wrap'
        }}>
          <span>Jungle Blog</span>
          <span>•</span>
          <span>{post.readTime}</span>
        </div>
      </motion.div>

      <BlogCard
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        {renderContent(post.content)}
      </BlogCard>

      <motion.div
        style={{ marginTop: "40px" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.7 }}
      >
        <ReadMoreLink 
          to="/"
          whileHover={{ x: -5 }}
        >
          ← Back to home
        </ReadMoreLink>
      </motion.div>

      <AnimatePresence>
        {selectedImage && (
          <ImageModal 
            image={selectedImage} 
            onClose={() => setSelectedImage(null)} 
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ------------------ ABOUT PAGE ------------------ */
function About() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <HeroSection>
        <HeroTitle
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, type: "spring", stiffness: 50 }}
        >
          About JungleBlog
        </HeroTitle>
        <HeroSubtitle
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Dedicated to exploring and preserving the wonders of the world's tropical forests
        </HeroSubtitle>
      </HeroSection>

      <BlogCard
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem', color: 'var(--jungle-accent)' }}>
          Our Mission
        </h2>
        <p style={{ marginBottom: '1.5rem', lineHeight: '1.8' }}>
          JungleBlog was created to share the incredible stories, discoveries, and mysteries 
          of tropical forests with the world. We believe that by understanding and appreciating 
          these vital ecosystems, we can inspire conservation and protect these precious habitats 
          for future generations.
        </p>

        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--jungle-accent)' }}>
          What We Do
        </h2>
        <p style={{ marginBottom: '1.5rem', lineHeight: '1.8' }}>
          Our team of ecologists, conservationists, and passionate writers work together to 
          bring you the latest research, discoveries, and insights from tropical forests worldwide. 
          From the Amazon to the Congo Basin, we explore every aspect of jungle ecosystems.
        </p>

        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--jungle-accent)' }}>
          Join Our Community
        </h2>
        <p style={{ marginBottom: '1.5rem', lineHeight: '1.8' }}>
          Whether you're a seasoned jungle enthusiast or just beginning to explore tropical ecosystems, 
          JungleBlog welcomes you. Together, we can learn, explore, and work towards protecting 
          Earth's most biodiverse habitats.
        </p>
      </BlogCard>
    </motion.div>
  );
}

/* ------------------ CONTACT PAGE ------------------ */
function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <HeroSection>
        <HeroTitle
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, type: "spring", stiffness: 50 }}
        >
          Get In Touch
        </HeroTitle>
        <HeroSubtitle
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Have questions about tropical forests or want to collaborate? We'd love to hear from you.
        </HeroSubtitle>
      </HeroSection>

      <FormContainer
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <form onSubmit={handleSubmit}>
          <FormGroup>
            <Label htmlFor="name">Name</Label>
            <Input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              required
            />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="email">Email</Label>
            <Input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your.email@example.com"
              required
            />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="subject">Subject</Label>
            <Input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="What's this about?"
              required
            />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="message">Message</Label>
            <TextArea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us what's on your mind..."
              required
            />
          </FormGroup>

          <SubmitButton
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Send Message
          </SubmitButton>
        </form>
      </FormContainer>

      <motion.div
        style={{ marginTop: '40px', textAlign: 'center' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.7 }}
      >
        <p style={{ color: 'var(--muted)', marginBottom: '1rem' }}>
          Or reach out to us directly at:{' '}
          <a href="mailto:hello@jungleblog.com" style={{ color: 'var(--jungle-accent)' }}>
            hello@jungleblog.com
          </a>
        </p>
      </motion.div>
    </motion.div>
  );
}

/* ------------------ FOOTER ------------------ */
const Footer = styled(motion.footer)`
  text-align: center;
  padding: 30px 0;
  margin-top: 60px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  color: var(--muted);
  font-size: 0.9rem;
  
  @media (min-width: 768px) {
    padding: 40px 0;
    margin-top: 80px;
  }
`;

/* ------------------ MAIN APP COMPONENT ------------------ */
function AppContent() {
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  
  return (
    <>
      <Global />
      <AnimatedBackground />
      <Container>
        <NavBar
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Logo
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            JungleBlog
          </Logo>
          <NavContentWrapper>
            <NavLinks
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Link to="/">Home</Link>
              <Link to="/about">About</Link>
              <Link to="/contact">Contact</Link>
            </NavLinks>
            <SearchBar whileHover={{ scale: 1.05 }}>
              <SearchInput 
                type="text" 
                placeholder="Search jungle..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <span style={{ color: 'var(--muted)', cursor: 'pointer' }}>🔍</span>
            </SearchBar>
          </NavContentWrapper>
        </NavBar>

        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
          </Routes>
        </AnimatePresence>

        <Footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <p>© {new Date().getFullYear()} JungleBlog. All rights reserved.</p>
          <p>Explore the mysteries of tropical forests with us.</p>
          <div style={{ marginTop: '20px', display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <motion.a href="#" whileHover={{ scale: 1.2 }}>🌿</motion.a>
            <motion.a href="#" whileHover={{ scale: 1.2 }}>🐒</motion.a>
            <motion.a href="#" whileHover={{ scale: 1.2 }}>🦜</motion.a>
            <motion.a href="#" whileHover={{ scale: 1.2 }}>🌴</motion.a>
          </div>
        </Footer>
      </Container>

      <JungleAnimalsComponent />
    </>
  );
}

/* ------------------ ROOT APP COMPONENT ------------------ */
export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

/* ------------------ Usage ------------------ */
// 1. Create Vite App: npm create vite@latest jungle-blog -- --template react
// 2. Replace src/App.jsx with this file
// 3. Install: npm install framer-motion styled-components react-router-dom
// 4. Run: npm run dev