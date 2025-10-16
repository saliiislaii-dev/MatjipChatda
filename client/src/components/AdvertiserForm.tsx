import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Building2 } from "lucide-react";

export default function AdvertiserForm() {
  const { toast } = useToast();
  const [companyName, setCompanyName] = useState("");
  const [ceoName, setCeoName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/advertiser-applications', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          companyName, 
          ceoName, 
          phone, 
          email 
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit application');
      }

      toast({
        title: "광고 신청이 완료되었습니다!",
        description: "담당자가 확인 후 연락드리겠습니다.",
      });
      
      setCompanyName("");
      setCeoName("");
      setPhone("");
      setEmail("");
    } catch (error) {
      toast({
        title: "신청 실패",
        description: "신청 중 오류가 발생했습니다. 다시 시도해주세요.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="advertiser-form" className="py-16 md:py-20 bg-background">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">광고주 모집</h2>
          <p className="text-lg text-muted-foreground">
            맛집찾아와 함께 성장하세요
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="hover-elevate">
            <CardHeader>
              <CardTitle className="text-lg">타겟 고객 직접 도달</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                맛집을 찾는 고객에게 직접 귀사의 브랜드를 노출시킵니다
              </p>
            </CardContent>
          </Card>
          <Card className="hover-elevate">
            <CardHeader>
              <CardTitle className="text-lg">합리적인 광고비</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                타 플랫폼 대비 50% 저렴한 광고비로 효과적인 마케팅이 가능합니다
              </p>
            </CardContent>
          </Card>
          <Card className="hover-elevate">
            <CardHeader>
              <CardTitle className="text-lg">상세한 성과 분석</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                월간 리포트를 통해 광고 효과를 명확하게 확인하실 수 있습니다
              </p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="w-5 h-5" />
              광고 신청하기
            </CardTitle>
            <CardDescription>
              광고 문의사항을 남겨주시면 빠르게 연락드리겠습니다
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="company-name">기업명</Label>
                  <Input
                    id="company-name"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="(주)맛집컴퍼니"
                    required
                    data-testid="input-company-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ceo-name">대표자명</Label>
                  <Input
                    id="ceo-name"
                    value={ceoName}
                    onChange={(e) => setCeoName(e.target.value)}
                    placeholder="홍길동"
                    required
                    data-testid="input-ceo-name"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="ad-phone">전화번호</Label>
                  <Input
                    id="ad-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="02-1234-5678"
                    required
                    data-testid="input-ad-phone"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ad-email">이메일</Label>
                  <Input
                    id="ad-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="contact@company.com"
                    required
                    data-testid="input-ad-email"
                  />
                </div>
              </div>
              <Button 
                type="submit" 
                className="w-full"
                disabled={isSubmitting}
                data-testid="button-submit-advertiser"
              >
                {isSubmitting ? "신청 중..." : "광고 신청하기"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
