import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Korean_restaurant_hero_image_a741250e.png";

interface HeroProps {
  onScrollToLocation: () => void;
  onScrollToFoodie: () => void;
}

export default function Hero({ onScrollToLocation, onScrollToFoodie }: HeroProps) {
  return (
    <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
          진짜 맛집을 찾아드립니다
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-white/90">
          전문 미식가들이 직접 검증한 숨은 맛집을 만나보세요
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="text-lg px-8 bg-primary hover-elevate active-elevate-2"
            onClick={onScrollToLocation}
            data-testid="button-find-restaurant"
          >
            맛집 찾기 신청
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="text-lg px-8 bg-white/10 backdrop-blur-sm border-white/30 text-white hover-elevate active-elevate-2"
            onClick={onScrollToFoodie}
            data-testid="button-become-foodie"
          >
            미식가 지원하기
          </Button>
        </div>
      </div>
    </section>
  );
}
