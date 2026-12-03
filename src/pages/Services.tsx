import type { CSSProperties } from "react";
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
  return (
    <div>
      <h1 style={styles.heading}>Our Core Services</h1>

      <div style={styles.page}>
        {services.map((service, index) => (
          <div key={index} style={styles.card}>
            <MyServiceCard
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
    gap: '28px',
  },
  heading: {
    color: '#0D2447',
    fontSize: '2rem',
    fontWeight: '700',
    lineHeight: 1.2,
    marginBottom: '20px',
    textAlign: 'center',
  },
  card: {
    borderRadius: '16px',
    overflow: 'hidden',
    border: '1px solid #eaeaea',
    display: 'flex',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    cursor: 'pointer',
  },
} satisfies Record<string, CSSProperties>;

export default Services;