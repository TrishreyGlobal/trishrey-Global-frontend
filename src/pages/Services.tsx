// import React, { useState } from 'react';
// import HomeImageAnimation from '../components/layouts/HomeImageAnimation';

import MyServiceCard from "../components/ui/MyServiceCard";


const services = [
  {
    title: 'Skilled Manpower',
    description: 'Vetted, trained professionals deployed across operations, administration, and technical roles.',
    image: '/skilledManpower.jpg',
  },
  {
    title: 'Security & Surveillance',
    description: '24/7 on-site guarding, CCTV monitoring, and access control systems for complete facility safety.',
    image: '/securityAndSurveillance.jpg',
  },
  {
    title: 'IT Hardware',
    description: 'Enterprise laptops, servers, networking gear, and ongoing hardware maintenance.',
    image: '/itHardware.png',
  },
  {
    title: 'Civil Construction',
    description: 'End-to-end commercial renovation, structural work, and turnkey facility build-outs.',
    image: '/construction1.jpg',
  },
  {
    title: 'Event Management',
    description: 'Corporate conferences, exhibitions, and institutional events executed down to every detail.',
    image: '/eventManagement.png',
  },
  {
    title: 'Advertising & Travel',
    description: 'Brand visibility campaigns alongside seamless corporate travel and logistics coordination.',
    image: '/billboard.png',
  },
];

export const Services = () => {
  // const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <div >
      <div >
        <div >
          <h1 style={styles.heading}>Our Core Services</h1>
        </div>
      </div>
      <div style={styles.page}>
        {services.map((service, index) => (
        <div key={index} style={styles.card}>
          <MyServiceCard
          key={index}
          title={service.title}
          description={service.description}
          imageUrl={service.image}
          buttonText="Book Service"
          buttonLink=""
        />
        </div>
      ))}
      </div>
      
    </div>
  );
};

const styles = {
  page: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px 24px 80px',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '28px'
  },
  heading: {
    color: '#0D2447',
    fontSize: '2rem',
    fontWeight: '700',
    lineHeight: 1.2,
    marginBottom: '20px',
    alignSelf: 'center',
    flexdirection: 'column',
  },
  paragraph: {
    fontSize: '1.05rem',
    lineHeight: 1.65,
    color: '#333',
    marginBottom: '16px',
  },
  list: {
    paddingLeft: '20px',
    marginTop: '12px',
    color: '#222',
    lineHeight: 1.8,
    fontWeight: '500',
  },
  listItem: {
    marginBottom: '6px',
  },
  rightColumn: {
    flex: '1 1 420px',
    minHeight: '420px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderRadius: '16px',
  },
  servicesSection: {
    marginTop: '40px',
  },
  sectionHeader: {
    textAlign: 'center',
    marginBottom: '40px',
  },
  sectionTitle: {
    fontSize: '2rem',
    fontWeight: '700',
    color: '#111',
    marginBottom: '8px',
  },
  sectionSubtitle: {
    fontSize: '1.05rem',
    color: '#666',
  },
  cardGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '28px',
  },
  card: {
    borderRadius: '16px',
    overflow: 'hidden', // Clips the embedded image cleanly to the card's rounded top corners
    border: '1px solid #eaeaea',
    display: 'flex',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    cursor: 'pointer',
  },
  imageWrapper: {
    width: '100%',
    height: '200px',
    overflow: 'hidden',
    backgroundColor: '#f3f4f6',
  },
  cardImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
    transition: 'transform 0.4s ease',
  },
  cardBody: {
    padding: '24px',
    textAlign: 'left',
    flex: 1,
  },
  cardTitle: {
    fontSize: '1.25rem',
    fontWeight: '700',
    color: '#007bff',
    marginBottom: '10px',
  },
  cardText: {
    fontSize: '0.96rem',
    lineHeight: 1.6,
    color: '#4b5563',
    margin: 0,
  },
};

export default Services;
