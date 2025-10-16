import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { LogOut, MapPin, ChefHat, Building2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { LocationRequest, FoodieApplication, AdvertiserApplication } from "@shared/schema";

interface AdminDashboardProps {
  onLogout: () => void;
}

export default function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const { data: locationRequests = [], isLoading: loadingLocation } = useQuery<LocationRequest[]>({
    queryKey: ['/api/location-requests'],
  });

  const { data: foodieApplications = [], isLoading: loadingFoodie } = useQuery<FoodieApplication[]>({
    queryKey: ['/api/foodie-applications'],
  });

  const { data: advertiserApplications = [], isLoading: loadingAdvertiser } = useQuery<AdvertiserApplication[]>({
    queryKey: ['/api/advertiser-applications'],
  });

  const formatDate = (dateString: Date | string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', { 
      year: 'numeric', 
      month: '2-digit', 
      day: '2-digit' 
    });
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="border-b bg-background">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <h1 className="text-xl font-bold">맛집찾아 관리자</h1>
          <Button
            variant="outline"
            onClick={onLogout}
            data-testid="button-logout"
          >
            <LogOut className="w-4 h-4 mr-2" />
            로그아웃
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">맛집 찾기 신청</CardTitle>
              <MapPin className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-location-count">
                {loadingLocation ? "..." : locationRequests.length}
              </div>
              <p className="text-xs text-muted-foreground">총 신청 건수</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">미식가 지원</CardTitle>
              <ChefHat className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-foodie-count">
                {loadingFoodie ? "..." : foodieApplications.length}
              </div>
              <p className="text-xs text-muted-foreground">총 지원 건수</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">광고 신청</CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-advertiser-count">
                {loadingAdvertiser ? "..." : advertiserApplications.length}
              </div>
              <p className="text-xs text-muted-foreground">총 신청 건수</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="location" className="space-y-6">
          <TabsList>
            <TabsTrigger value="location" data-testid="tab-location">맛집 찾기 신청</TabsTrigger>
            <TabsTrigger value="foodie" data-testid="tab-foodie">미식가 지원</TabsTrigger>
            <TabsTrigger value="advertiser" data-testid="tab-advertiser">광고 신청</TabsTrigger>
          </TabsList>

          <TabsContent value="location" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>맛집 찾기 신청 목록</CardTitle>
                <CardDescription>사용자들이 신청한 맛집 찾기 요청입니다</CardDescription>
              </CardHeader>
              <CardContent>
                {loadingLocation ? (
                  <p className="text-muted-foreground">로딩 중...</p>
                ) : locationRequests.length === 0 ? (
                  <p className="text-muted-foreground">아직 신청이 없습니다.</p>
                ) : (
                  <div className="space-y-4">
                    {locationRequests.map((request) => (
                      <div
                        key={request.id}
                        className="flex items-center justify-between p-4 border rounded-lg hover-elevate"
                        data-testid={`location-request-${request.id}`}
                      >
                        <div className="space-y-1">
                          <p className="font-medium">{request.name}</p>
                          <p className="text-sm text-muted-foreground">{request.address}</p>
                        </div>
                        <Badge variant="secondary">{formatDate(request.createdAt)}</Badge>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="foodie" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>미식가 지원 목록</CardTitle>
                <CardDescription>미식가로 지원한 사용자 목록입니다</CardDescription>
              </CardHeader>
              <CardContent>
                {loadingFoodie ? (
                  <p className="text-muted-foreground">로딩 중...</p>
                ) : foodieApplications.length === 0 ? (
                  <p className="text-muted-foreground">아직 지원이 없습니다.</p>
                ) : (
                  <div className="space-y-4">
                    {foodieApplications.map((app) => (
                      <div
                        key={app.id}
                        className="flex items-center justify-between p-4 border rounded-lg hover-elevate"
                        data-testid={`foodie-application-${app.id}`}
                      >
                        <div className="space-y-1">
                          <p className="font-medium">{app.name}</p>
                          <p className="text-sm text-muted-foreground">{app.email} · {app.phone}</p>
                        </div>
                        <Badge variant="secondary">{formatDate(app.createdAt)}</Badge>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="advertiser" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>광고 신청 목록</CardTitle>
                <CardDescription>광고를 신청한 기업 목록입니다</CardDescription>
              </CardHeader>
              <CardContent>
                {loadingAdvertiser ? (
                  <p className="text-muted-foreground">로딩 중...</p>
                ) : advertiserApplications.length === 0 ? (
                  <p className="text-muted-foreground">아직 신청이 없습니다.</p>
                ) : (
                  <div className="space-y-4">
                    {advertiserApplications.map((app) => (
                      <div
                        key={app.id}
                        className="flex items-center justify-between p-4 border rounded-lg hover-elevate"
                        data-testid={`advertiser-application-${app.id}`}
                      >
                        <div className="space-y-1">
                          <p className="font-medium">{app.companyName}</p>
                          <p className="text-sm text-muted-foreground">대표: {app.ceoName}</p>
                          <p className="text-sm text-muted-foreground">{app.email} · {app.phone}</p>
                        </div>
                        <Badge variant="secondary">{formatDate(app.createdAt)}</Badge>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
