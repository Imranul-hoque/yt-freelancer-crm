import Footer from '@/components/landingpage/footer';
import Header from '@/components/landingpage/header';
import React from 'react'

type Props = {
    children : React.ReactNode;
}

const LandingpageLayout = ({ children }:Props) => {
  return (
    <div className='min-h-screen text-white overflow-x-hidden'>
        <Header />
        <main className='pt-16'>
            {children}
        </main>
        <Footer />
    </div>
  )
}

export default LandingpageLayout