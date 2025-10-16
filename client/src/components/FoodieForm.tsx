import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { ChefHat, CheckCircle } from "lucide-react";

export default function FoodieForm() {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/foodie-applications', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, phone }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit application');
      }

      toast({
        title: "지원이 완료되었습니다!",
        description: "검토 후 빠른 시일 내에 연락드리겠습니다.",
      });
      
      setName("");
      setEmail("");
      setPhone("");
    } catch (error) {
      toast({
        title: "지원 실패",
        description: "지원 중 오류가 발생했습니다. 다시 시도해주세요.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const qualifications = [
    "식품 관련 종사자",
    "맛집 관련 SNS 보유 (팔로워 1천명 이상)",
    "외식업계 경력자",
    "요리 관련 자격증 보유자"
  ];

  const benefits = [
    "월 50만원 이상 활동비 지급",
    "신규 맛집 우선 체험 기회",
    "맛집 네트워크 구축",
    "전문 미식가 인증서 발급"
  ];

  return (
    <section id="foodie-form" className="py-16 md:py-20 bg-muted/30">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">미식가 모집</h2>
          <p className="text-lg text-muted-foreground">
            맛집을 발굴하고 검증하는 전문 미식가가 되어보세요
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ChefHat className="w-5 h-5" />
                미식가 자격 요건
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {qualifications.map((qual, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span>{qual}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>미식가 혜택</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>미식가 지원하기</CardTitle>
            <CardDescription>
              아래 정보를 입력해주시면 검토 후 연락드리겠습니다
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="foodie-name">이름</Label>
                <Input
                  id="foodie-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="홍길동"
                  required
                  data-testid="input-foodie-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="foodie-email">이메일</Label>
                <Input
                  id="foodie-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="hong@example.com"
                  required
                  data-testid="input-foodie-email"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="foodie-phone">전화번호</Label>
                <Input
                  id="foodie-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="010-1234-5678"
                  required
                  data-testid="input-foodie-phone"
                />
              </div>
              <Button 
                type="submit" 
                className="w-full"
                disabled={isSubmitting}
                data-testid="button-submit-foodie"
              >
                {isSubmitting ? "지원 중..." : "미식가 지원하기"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
