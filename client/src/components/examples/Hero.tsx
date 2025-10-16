import Hero from '../Hero';

export default function HeroExample() {
  return (
    <Hero 
      onScrollToLocation={() => console.log('Scroll to location')}
      onScrollToFoodie={() => console.log('Scroll to foodie')}
    />
  );
}
