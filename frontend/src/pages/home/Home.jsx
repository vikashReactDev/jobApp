import React, { lazy } from 'react'

const HeroSection = lazy(() => import('./HeroSection'));
const HowItWorks = lazy(() => import('./HowItWorks'));
const PopularCategories = lazy(() => import('./PopularCategories'));
const PopularCompanies = lazy(() => import('./PopularCompanies'));

const Home = () => {
  return (
    <div>
      <HeroSection />
      <HowItWorks />
      <PopularCategories />
      <PopularCompanies />
    </div>
  )
}

export default Home
