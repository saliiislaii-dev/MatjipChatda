export default function Footer() {
  return (
    <footer className="bg-card border-t py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">맛집찾아</h3>
            <p className="text-muted-foreground">
              진짜 맛집을 찾아드리는<br />
              전문 미식가 네트워크
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">사업자 정보</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>사업자명: 맛집찾아</li>
              <li>개인정보책임자: 이재영</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">오시는 길</h4>
            <p className="text-muted-foreground">
              서울 성북구 정릉로 77<br />
              국민대학교 경영관
            </p>
          </div>
        </div>
        <div className="border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 맛집찾아. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
