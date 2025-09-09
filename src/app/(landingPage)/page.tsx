import EmailCTA from '@/components/landingpage/email-cta'
import FAQ from '@/components/landingpage/faq'
import FeatureSection from '@/components/landingpage/feature-section'
import HeroSection from '@/components/landingpage/hero-section'
import HowItWorks from '@/components/landingpage/how-it--works'
import MessageSection from '@/components/landingpage/message-section'
import Pricing from '@/components/landingpage/pricing'
import Testimonial from '@/components/landingpage/testimonial'
import WorkflowAutomation from '@/components/landingpage/workflow-automation'
import React from 'react'

const Home = () => {
  return (
    <div>
      <HeroSection />
      <FeatureSection />
      <HowItWorks />
      <WorkflowAutomation />
      <MessageSection />
      <Testimonial />
      <Pricing />
      <FAQ />
      <EmailCTA />
    </div>
  )
}

export default Home