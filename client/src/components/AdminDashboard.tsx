import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { LogOut, MapPin, ChefHat, Building2 } from "lucide-react";

interface AdminDashboardProps {
  onLogout: () => void;
}

// TODO: Remove mock data - replace with actual data from API
const mockLocationRequests = [
  { id: 1, name: "김철수", address: "서울특별시 강남구 테헤란로", date: "2025-10-15" },
  { id: 2, name: "이영희", address: "서울특별시 종로구", date: "2025-10-16" },
];

const mockFoodieApplications = [
  { id: 1, name: "박민수", email: "minsu@example.com", phone: "010-1234-5678", date: "2025-10-14" },
  { id: 2, name: "정수진", email: "sujin@example.com", phone: "010-8765-4321", date: "2025-10-15" },
];

const mockAdvertiserApplications = [
  { id: 1, companyName: "(주)맛있는세상", ceoName: "최대표", phone: "02-1234-5678", email: "contact@delicious.com", date: "2025-10-13" },
  { id: 2, companyName: "푸드마케팅", ceoName: "강사장", phone: "02-8765-4321", email: "info@foodmarketing.com", date: "2025-10-16" },
];

export default function AdminDashboard({ onLogout }: AdminDashboardProps) {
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
              <div className="text-2xl font-bold" data-testid="text-location-count">{mockLocationRequests.length}</div>
              <p className="text-xs text-muted-foreground">총 신청 건수</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">미식가 지원</CardTitle>
              <ChefHat className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-foodie-count">{mockFoodieApplications.length}</div>
              <p className="text-xs text-muted-foreground">총 지원 건수</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">광고 신청</CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-advertiser-count">{mockAdvertiserApplications.length}</div>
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
                <div className="space-y-4">
                  {mockLocationRequests.map((request) => (
                    <div
                      key={request.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover-elevate"
                      data-testid={`location-request-${request.id}`}
                    >
                      <div className="space-y-1">
                        <p className="font-medium">{request.name}</p>
                        <p className="text-sm text-muted-foreground">{request.address}</p>
                      </div>
                      <Badge variant="secondary">{request.date}</Badge>
                    </div>
                  ))}
                </div>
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
                <div className="space-y-4">
                  {mockFoodieApplications.map((app) => (
                    <div
                      key={app.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover-elevate"
                      data-testid={`foodie-application-${app.id}`}
                    >
                      <div className="space-y-1">
                        <p className="font-medium">{app.name}</p>
                        <p className="text-sm text-muted-foreground">{app.email} · {app.phone}</p>
                      </div>
                      <Badge variant="secondary">{app.date}</Badge>
                    </div>
                  ))}
                </div>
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
                <div className="space-y-4">
                  {mockAdvertiserApplications.map((app) => (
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
                      <Badge variant="secondary">{app.date}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
