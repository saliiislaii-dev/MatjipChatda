import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { MapPin } from "lucide-react";

export default function LocationForm() {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // TODO: Remove mock functionality - replace with actual API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: "신청이 완료되었습니다!",
      description: "곧 해당 지역의 맛집 정보를 보내드리겠습니다.",
    });
    
    setName("");
    setAddress("");
    setIsSubmitting(false);
  };

  return (
    <section id="location-form" className="py-16 md:py-20 bg-background">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">맛집 찾기 신청</h2>
          <p className="text-lg text-muted-foreground">
            원하는 지역의 맛집을 찾아드립니다
          </p>
        </div>

        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              위치 정보 입력
            </CardTitle>
            <CardDescription>
              맛집을 찾고 싶은 지역을 알려주세요
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">이름</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="홍길동"
                  required
                  data-testid="input-location-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">주소</Label>
                <Input
                  id="address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="서울특별시 강남구"
                  required
                  data-testid="input-location-address"
                />
              </div>
              <Button 
                type="submit" 
                className="w-full"
                disabled={isSubmitting}
                data-testid="button-submit-location"
              >
                {isSubmitting ? "신청 중..." : "맛집 찾기 신청"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="hover-elevate">
            <CardHeader>
              <CardTitle className="text-lg">전문가 검증</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                식품 전문가들이 직접 방문하고 검증한 맛집만 추천합니다
              </p>
            </CardContent>
          </Card>
          <Card className="hover-elevate">
            <CardHeader>
              <CardTitle className="text-lg">숨은 맛집 발굴</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                광고가 아닌 진짜 맛으로 승부하는 숨은 맛집을 찾아드립니다
              </p>
            </CardContent>
          </Card>
          <Card className="hover-elevate">
            <CardHeader>
              <CardTitle className="text-lg">빠른 응답</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                신청 후 24시간 내에 맞춤 맛집 정보를 보내드립니다
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
