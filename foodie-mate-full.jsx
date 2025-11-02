import React, { useState, useEffect } from 'react';
import { Home, Users, MessageCircle, User, ChevronLeft, Share2, Search, MapPin, Calendar, UserPlus, Filter, Menu, Send, Plus, Bell, Settings, Heart, Star, Award, TrendingUp, Camera } from 'lucide-react';

export default function FoodieMateApp() {
  const [currentScreen, setCurrentScreen] = useState('splash');
  const [selectedMeeting, setSelectedMeeting] = useState(null);
  const [selectedChat, setSelectedChat] = useState(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [userLocation, setUserLocation] = useState(null);
  const [locationError, setLocationError] = useState(null);

  // 스플래시 화면 타이머
  useEffect(() => {
    if (currentScreen === 'splash') {
      const timer = setTimeout(() => {
        setCurrentScreen('login');
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  // 사용자 위치 가져오기
  useEffect(() => {
    console.log('🔍 위치 정보 요청 시작...');
    
    if (navigator.geolocation) {
      const options = {
        enableHighAccuracy: true,
        timeout: 30000,
        maximumAge: 0
      };

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          console.log('✅ 위치 정보 받음:', location);
          console.log('📏 정확도:', position.coords.accuracy, '미터');
          setUserLocation(location);
          setLocationError(null);
        },
        (error) => {
          console.error('❌ 위치 에러:', error.code, error.message);
          let errorMessage = '';
          
          switch(error.code) {
            case error.PERMISSION_DENIED:
              errorMessage = '위치 권한이 거부되었습니다';
              break;
            case error.POSITION_UNAVAILABLE:
              errorMessage = '위치 정보를 사용할 수 없습니다';
              break;
            case error.TIMEOUT:
              errorMessage = '위치 요청 시간 초과';
              break;
            default:
              errorMessage = '알 수 없는 오류';
          }
          
          setLocationError(errorMessage);
          console.log('⚠️ 기본 위치(강남역) 사용');
          setUserLocation({
            lat: 37.4979,
            lng: 127.0276
          });
        },
        options
      );

      const watchId = navigator.geolocation.watchPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          console.log('🔄 위치 업데이트:', location);
          setUserLocation(location);
          setLocationError(null);
        },
        (error) => {
          console.error('❌ 추적 에러:', error.message);
        },
        options
      );

      return () => {
        console.log('🛑 위치 추적 종료');
        navigator.geolocation.clearWatch(watchId);
      };
    } else {
      setLocationError('브라우저가 위치 서비스를 지원하지 않습니다');
      setUserLocation({
        lat: 37.4979,
        lng: 127.0276
      });
    }
  }, []);

  // 스플래시 화면
  const SplashScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-orange-400 via-orange-500 to-red-500 flex flex-col items-center justify-center">
      <div className="text-center animate-fade-in">
        <div className="mb-8 animate-bounce-slow">
          <div className="w-32 h-32 bg-white rounded-3xl shadow-2xl flex items-center justify-center mx-auto mb-6">
            <div className="text-6xl">🍽️</div>
          </div>
        </div>
        <p className="text-white text-lg mb-3 opacity-90">함께 먹는 따뜻한 시간</p>
        <h1 className="text-6xl font-bold text-white mb-8">Foodie Mate</h1>
        <div className="flex gap-2 justify-center">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          <div className="w-2 h-2 bg-white rounded-full animate-pulse delay-100"></div>
          <div className="w-2 h-2 bg-white rounded-full animate-pulse delay-200"></div>
        </div>
      </div>
    </div>
  );

  // 알림 드롭다운
  const NotificationDropdown = () => {
    const notifications = [
      { id: 1, text: '민수님이 모임에 참여했습니다', time: '5분 전', unread: true },
      { id: 2, text: '내일 모임이 예정되어 있습니다', time: '1시간 전', unread: true },
      { id: 3, text: '새로운 매거진이 업데이트되었습니다', time: '2시간 전', unread: false },
      { id: 4, text: '지원님이 메시지를 보냈습니다', time: '어제', unread: false }
    ];

    return (
      <div className="absolute top-16 right-4 w-80 bg-white rounded-2xl shadow-2xl z-50 max-h-96 overflow-y-auto">
        <div className="p-4 border-b flex items-center justify-between">
          <h3 className="font-bold text-lg">알림</h3>
          <button className="text-sm text-orange-500">모두 읽음</button>
        </div>
        <div className="divide-y">
          {notifications.map(notif => (
            <div key={notif.id} className={`p-4 ${notif.unread ? 'bg-orange-50' : 'bg-white'} hover:bg-gray-50 cursor-pointer`}>
              <div className="flex items-start gap-3">
                <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${notif.unread ? 'bg-orange-500' : 'bg-transparent'}`}></div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">{notif.text}</p>
                  <p className="text-xs text-gray-500 mt-1">{notif.time}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // 로그인 화면
  const LoginScreen = () => (
    <div className="min-h-screen bg-[#d4b5a0] flex flex-col items-center justify-center p-6">
      <div className="text-center mb-12">
        <p className="text-gray-700 text-sm mb-2">함께 먹는 따뜻한 시간</p>
        <h1 className="text-5xl font-bold text-gray-900">Foodie Mate</h1>
      </div>
      
      <div className="w-full max-w-sm space-y-4">
        <button 
          onClick={() => setCurrentScreen('feed')}
          className="w-full bg-yellow-400 text-gray-900 font-semibold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-yellow-500 transition"
        >
          <div className="w-6 h-6 bg-gray-900 rounded-full"></div>
          카카오로 로그인
        </button>
        
        <button 
          onClick={() => setCurrentScreen('feed')}
          className="w-full bg-white text-gray-900 font-semibold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-50 transition"
        >
          <div className="w-6 h-6 bg-gray-900 rounded-full"></div>
          Apple로 계속하기
        </button>
        
        <div className="text-center">
          <p className="text-gray-600 text-sm mb-4">또는</p>
          <div className="flex justify-center gap-4">
            <button className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-bold hover:bg-green-600 transition">
              N
            </button>
            <button className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold hover:bg-blue-700 transition">
              F
            </button>
            <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-gray-50 transition">
              <div className="text-xl">G</div>
            </button>
          </div>
          <div className="flex justify-center gap-6 mt-4 text-xs text-gray-600">
            <span>회원가입</span>
            <span>이메일 로그인</span>
            <span>문의하기</span>
          </div>
        </div>
      </div>
    </div>
  );

  // 피드 화면
  const FeedScreen = () => {
    const meetings = [
      {
        id: 1,
        title: '강남 고기집에서 저녁 같이 드실 분!',
        date: '2025.10.30 (토) 19:00',
        location: '강남역 인근 소문난 삼겹살',
        participants: '참여 인원',
        current: 2,
        max: 4,
        badge: '마감임박',
        image: 'https://images.unsplash.com/photo-1623341214825-9f4f963727da?w=400&h=200&fit=crop'
      },
      {
        id: 2,
        title: '홍대 스시 오마카세 함께 가실 분',
        date: '2025.10.31 (금) 18:30',
        location: '홍대입구역 스시아마',
        participants: '참여 인원',
        current: 1,
        max: 3,
        image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=200&fit=crop'
      },
      {
        id: 3,
        title: '이태원 맛집 탐방',
        date: '2025.11.01 (토) 12:00',
        location: '이태원역 부근',
        participants: '참여 인원',
        current: 3,
        max: 5,
        badge: '마감임박',
        image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=200&fit=crop'
      }
    ];

    return (
      <div className="min-h-screen bg-gray-50 pb-20">
        {/* 헤더 */}
        <div className="bg-white px-4 py-4 flex items-center justify-between border-b">
          <button onClick={() => setCurrentScreen('login')}>
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="font-bold text-lg">2인 이상 맛집</h1>
          <Filter className="w-6 h-6" />
        </div>

        {/* 탭 */}
        <div className="bg-white px-4 py-3 flex gap-6 border-b">
          <button className="text-orange-500 font-semibold border-b-2 border-orange-500 pb-2">추천순</button>
          <button className="text-gray-500">거리순</button>
          <button className="text-gray-500">마감임박순</button>
        </div>

        {/* 미팅 리스트 */}
        <div className="p-4 space-y-4">
          {meetings.map(meeting => (
            <div 
              key={meeting.id}
              onClick={() => {
                setSelectedMeeting(meeting);
                setCurrentScreen('detail');
              }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm cursor-pointer hover:shadow-md transition"
            >
              <div className="relative">
                <img src={meeting.image} alt={meeting.title} className="w-full h-40 object-cover" />
                {meeting.badge && (
                  <span className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    {meeting.badge}
                  </span>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-bold text-gray-900 mb-3">{meeting.title}</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{meeting.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{meeting.location}</span>
                  </div>
                  <div className="flex items-center gap-2 justify-between">
                    <div className="flex items-center gap-2">
                      <UserPlus className="w-4 h-4" />
                      <span>{meeting.participants}</span>
                    </div>
                    <span className="text-orange-500 font-semibold">{meeting.current}/{meeting.max}명</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <BottomNav current="feed" onChange={setCurrentScreen} />
      </div>
    );
  };

  // 상세 화면
  const DetailScreen = () => {
    const meeting = selectedMeeting || {};
    
    return (
      <div className="min-h-screen bg-gray-50 pb-20">
        {/* 헤더 */}
        <div className="bg-white px-4 py-4 flex items-center justify-between">
          <button onClick={() => setCurrentScreen('feed')}>
            <ChevronLeft className="w-6 h-6" />
          </button>
          <Share2 className="w-6 h-6" />
        </div>

        {/* 이미지 */}
        <img src={meeting.image} alt={meeting.title} className="w-full h-56 object-cover" />

        {/* 정보 */}
        <div className="bg-white p-6 space-y-6">
          {/* 호스트 정보 */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
              <span className="text-orange-600 font-bold">민</span>
            </div>
            <div>
              <p className="text-sm text-gray-500">주최자</p>
              <p className="font-semibold">민수</p>
            </div>
          </div>

          {/* 제목 */}
          <h1 className="text-xl font-bold text-gray-900">{meeting.title}</h1>

          {/* 상세 정보 */}
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-orange-500 mt-1" />
              <div>
                <p className="text-sm text-gray-500">일시</p>
                <p className="font-semibold">{meeting.date}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-orange-500 mt-1" />
              <div>
                <p className="text-sm text-gray-500">장소</p>
                <p className="font-semibold">{meeting.location}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <UserPlus className="w-5 h-5 text-orange-500 mt-1" />
              <div className="w-full">
                <p className="text-sm text-gray-500">모임 인원</p>
                <div className="flex items-center justify-between mt-1">
                  <p className="font-semibold">참여 인원</p>
                  <p className="text-orange-500 font-bold">{meeting.current}/{meeting.max}명</p>
                </div>
                <div className="mt-2 bg-orange-500 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-orange-600 h-full"
                    style={{ width: `${(meeting.current / meeting.max) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* 현재 참여자 */}
          <div>
            <p className="font-semibold mb-3">현재 참여자</p>
            <div className="flex gap-3">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                <span className="text-orange-600 font-bold">민</span>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                <span className="text-orange-600 font-bold">지</span>
              </div>
            </div>
          </div>
        </div>

        {/* 참여하기 버튼 */}
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t">
          <button 
            onClick={() => alert('참여 신청이 완료되었습니다!')}
            className="w-full bg-orange-500 text-white font-bold py-4 rounded-2xl hover:bg-orange-600 transition"
          >
            참여하기
          </button>
        </div>
      </div>
    );
  };

  // 홈 화면
  const HomeScreen = () => (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* 헤더 */}
      <div className="bg-white p-4 flex items-center justify-between">
        <h1 className="text-orange-500 font-bold text-lg">Foodie Mate</h1>
        <button 
          onClick={() => setShowNotifications(!showNotifications)}
          className="relative"
        >
          <Bell className="w-6 h-6 text-gray-700" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
        </button>
      </div>

      {showNotifications && <NotificationDropdown />}

      {/* 검색바 */}
      <div className="bg-white p-4">
        <div className="flex items-center gap-2 bg-gray-100 rounded-xl px-4 py-3">
          <Search className="w-5 h-5 text-gray-400" />
          <input 
            type="text" 
            placeholder="내 주변 맛집, 메이트 검색"
            className="bg-transparent flex-1 outline-none text-sm"
          />
        </div>
      </div>

      {/* 카테고리 */}
      <div className="bg-white p-4 mb-4">
        <div className="flex justify-around">
          <button 
            onClick={() => setCurrentScreen('feed')}
            className="flex flex-col items-center gap-2"
          >
            <div className="w-16 h-16 rounded-full border-2 border-orange-300 flex items-center justify-center hover:border-orange-500 transition">
              <Users className="w-8 h-8 text-orange-500" />
            </div>
            <span className="text-xs text-gray-600 text-center">2인 이상<br/>맛집</span>
          </button>
          <button className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 rounded-full border-2 border-orange-300 flex items-center justify-center hover:border-orange-500 transition">
              <Star className="w-8 h-8 text-orange-500" />
            </div>
            <span className="text-xs text-gray-600">예술동네</span>
          </button>
          <button className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 rounded-full border-2 border-orange-300 flex items-center justify-center hover:border-orange-500 transition">
              <TrendingUp className="w-8 h-8 text-orange-500" />
            </div>
            <span className="text-xs text-gray-600">개인미디어</span>
          </button>
          <button className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 rounded-full border-2 border-orange-300 flex items-center justify-center hover:border-orange-500 transition">
              <Camera className="w-8 h-8 text-orange-500" />
            </div>
            <span className="text-xs text-gray-600">사진미팅</span>
          </button>
        </div>
      </div>

      {/* FM 매거진 */}
      <div className="px-4 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-lg">FM 매거진</h2>
          <button className="text-sm text-gray-500">더보기 &gt;</button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2">
          <div className="min-w-[200px] rounded-2xl overflow-hidden shadow hover:shadow-lg transition cursor-pointer">
            <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=300&h=150&fit=crop" alt="" className="w-full h-32 object-cover" />
            <div className="bg-white p-3">
              <span className="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded font-semibold">추천</span>
              <p className="text-sm font-semibold mt-2">가을, 따뜻한 국물 요리 맛집</p>
            </div>
          </div>
          <div className="min-w-[200px] rounded-2xl overflow-hidden shadow hover:shadow-lg transition cursor-pointer">
            <img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=300&h=150&fit=crop" alt="" className="w-full h-32 object-cover" />
            <div className="bg-white p-3">
              <span className="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded font-semibold">인기</span>
              <p className="text-sm font-semibold mt-2">혼자 먹기 아까운 디저트</p>
            </div>
          </div>
        </div>
      </div>

      {/* 메이트 검색 공유 */}
      <div className="px-4 mb-6">
        <h2 className="font-bold text-lg mb-3">메이트 검색 공유</h2>
        <div className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-lg transition cursor-pointer">
          <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=250&fit=crop" alt="" className="w-full h-48 object-cover" />
        </div>
      </div>

      <BottomNav current="home" onChange={setCurrentScreen} />
    </div>
  );

  // 지도 화면
  const MapScreen = () => {
    const [selectedMarker, setSelectedMarker] = React.useState(null);
    const [mapOffset, setMapOffset] = React.useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = React.useState(false);
    const [dragStart, setDragStart] = React.useState({ x: 0, y: 0 });
    const [nearestLocation, setNearestLocation] = React.useState(null);

    // 주요 지하철역 및 랜드마크 데이터
    const landmarks = [
      // 2호선 주요역
      { id: 'gangnam', name: '강남역', lat: 37.4979, lng: 127.0276, type: 'subway', line: '2호선' },
      { id: 'seocho', name: '서초역', lat: 37.4835, lng: 127.0073, type: 'subway', line: '2호선' },
      { id: 'sinsa', name: '신사역', lat: 37.5172, lng: 127.0203, type: 'subway', line: '3호선' },
      { id: 'apgujeong', name: '압구정역', lat: 37.5276, lng: 127.0283, type: 'subway', line: '3호선' },
      { id: 'hongdae', name: '홍대입구역', lat: 37.5563, lng: 126.9239, type: 'subway', line: '2호선' },
      { id: 'sinchon', name: '신촌역', lat: 37.5553, lng: 126.9369, type: 'subway', line: '2호선' },
      { id: 'itaewon', name: '이태원역', lat: 37.5340, lng: 126.9946, type: 'subway', line: '6호선' },
      { id: 'yeouido', name: '여의도역', lat: 37.5219, lng: 126.9245, type: 'subway', line: '5호선' },
      { id: 'seoul', name: '서울역', lat: 37.5547, lng: 126.9707, type: 'subway', line: '1호선' },
      { id: 'city-hall', name: '시청역', lat: 37.5658, lng: 126.9770, type: 'subway', line: '1호선' },
      { id: 'jamsil', name: '잠실역', lat: 37.5133, lng: 127.1000, type: 'subway', line: '2호선' },
      { id: 'gangbyeon', name: '강변역', lat: 37.5350, lng: 127.0940, type: 'subway', line: '2호선' },
      { id: 'konkuk', name: '건대입구역', lat: 37.5403, lng: 127.0698, type: 'subway', line: '2호선' },
      
      // 주요 랜드마크
      { id: 'coex', name: 'COEX', lat: 37.5126, lng: 127.0589, type: 'landmark', icon: '🏢' },
      { id: 'namsan', name: '남산타워', lat: 37.5512, lng: 126.9882, type: 'landmark', icon: '🗼' },
      { id: 'lotte-tower', name: '롯데월드타워', lat: 37.5125, lng: 127.1025, type: 'landmark', icon: '🏙️' },
      { id: 'han-river', name: '한강공원', lat: 37.5293, lng: 126.9345, type: 'landmark', icon: '🌊' },
      { id: 'gyeongbok', name: '경복궁', lat: 37.5788, lng: 126.9770, type: 'landmark', icon: '🏯' }
    ];

    // 주변 맛집 모임 데이터
    const nearbyMeetings = [
      { id: 1, name: '강남 고기집', lat: 37.4979, lng: 127.0276, participants: 2 },
      { id: 2, name: '홍대 스시', lat: 37.5563, lng: 126.9239, participants: 1 },
      { id: 3, name: '이태원 맛집', lat: 37.5340, lng: 126.9946, participants: 3 },
      { id: 4, name: '신사동 카페', lat: 37.5172, lng: 127.0203, participants: 2 },
      { id: 5, name: '여의도 브런치', lat: 37.5219, lng: 126.9245, participants: 4 }
    ];

    // 거리 계산 함수
    const calculateDistance = (lat1, lng1, lat2, lng2) => {
      const R = 6371;
      const dLat = (lat2 - lat1) * Math.PI / 180;
      const dLng = (lng2 - lng1) * Math.PI / 180;
      const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
                Math.sin(dLng / 2) * Math.sin(dLng / 2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      return R * c;
    };

    // 가장 가까운 지하철역/랜드마크 찾기
    React.useEffect(() => {
      if (userLocation) {
        const nearest = landmarks
          .map(landmark => ({
            ...landmark,
            distance: calculateDistance(userLocation.lat, userLocation.lng, landmark.lat, landmark.lng)
          }))
          .sort((a, b) => a.distance - b.distance)[0];
        
        setNearestLocation(nearest);
        console.log('📍 가장 가까운 위치:', nearest.name, `(${nearest.distance.toFixed(2)}km)`);
      }
    }, [userLocation]);

    // 드래그 핸들러
    const handleMouseDown = (e) => {
      setIsDragging(true);
      setDragStart({ x: e.clientX - mapOffset.x, y: e.clientY - mapOffset.y });
    };

    const handleMouseMove = (e) => {
      if (!isDragging) return;
      setMapOffset({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    const resetMap = () => {
      setMapOffset({ x: 0, y: 0 });
    };

    // 지도상의 위치를 화면 좌표로 변환
    const getMarkerPosition = (lat, lng) => {
      if (!userLocation) return { x: 50, y: 50 };
      const centerLat = userLocation.lat;
      const centerLng = userLocation.lng;
      const scale = 8000;
      const x = 50 + (lng - centerLng) * scale;
      const y = 50 - (lat - centerLat) * scale;
      return { x: Math.max(5, Math.min(95, x)), y: Math.max(5, Math.min(95, y)) };
    };

    return (
      <div className="min-h-screen bg-gray-50 pb-20 relative">
        {/* 헤더 */}
        <div className="absolute top-0 left-0 right-0 bg-white p-4 flex items-center justify-between z-10 shadow">
          <h1 className="font-bold text-lg">주변 메이트</h1>
          <div className="flex gap-2">
            <button onClick={resetMap} className="p-2 hover:bg-gray-100 rounded-lg transition" title="지도 중앙으로">
              <MapPin className="w-6 h-6 text-orange-500" />
            </button>
            <Menu className="w-6 h-6" />
          </div>
        </div>

        {/* 위치 정보 카드 */}
        {userLocation ? (
          <div className="absolute top-20 left-4 bg-white rounded-lg shadow-lg px-4 py-3 z-10 border-2 border-blue-500 max-w-xs">
            <div className="flex items-start gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse mt-1"></div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 font-semibold mb-1">📍 현재 위치</p>
                
                {/* 가장 가까운 지하철역/랜드마크 표시 */}
                {nearestLocation && (
                  <div className="mb-2 p-2 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-2">
                      {nearestLocation.type === 'subway' ? (
                        <span className="text-lg">🚇</span>
                      ) : (
                        <span className="text-lg">{nearestLocation.icon}</span>
                      )}
                      <div className="flex-1">
                        <p className="text-sm font-bold text-blue-700">{nearestLocation.name}</p>
                        {nearestLocation.line && (
                          <p className="text-xs text-blue-600">{nearestLocation.line}</p>
                        )}
                        <p className="text-xs text-gray-600">약 {nearestLocation.distance.toFixed(2)}km</p>
                      </div>
                    </div>
                  </div>
                )}
                
                <p className="text-xs font-bold text-blue-600">위도: {userLocation.lat.toFixed(6)}°</p>
                <p className="text-xs font-bold text-blue-600 mb-2">경도: {userLocation.lng.toFixed(6)}°</p>
                {!locationError && <p className="text-xs text-green-600 font-semibold">✅ 위치 추적 중</p>}
                <button
                  onClick={() => {
                    if (navigator.geolocation) {
                      console.log('🔄 수동 위치 갱신...');
                      navigator.geolocation.getCurrentPosition(
                        (position) => {
                          setUserLocation({
                            lat: position.coords.latitude,
                            lng: position.coords.longitude
                          });
                          setLocationError(null);
                        },
                        (error) => console.error('갱신 실패:', error),
                        { enableHighAccuracy: true, timeout: 30000, maximumAge: 0 }
                      );
                    }
                  }}
                  className="mt-2 w-full bg-blue-500 text-white px-3 py-1 rounded text-xs font-semibold hover:bg-blue-600 transition"
                >
                  🔄 위치 새로고침
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="absolute top-20 left-4 bg-blue-500 text-white rounded-lg shadow-lg px-4 py-3 z-10">
            <p className="text-sm font-semibold mb-2">📍 위치 정보를 가져오는 중...</p>
            <p className="text-xs opacity-90">최대 30초 소요될 수 있습니다</p>
          </div>
        )}

        {/* 위치 에러 메시지 */}
        {locationError && (
          <div className="absolute top-44 left-4 right-4 bg-orange-100 border-2 border-orange-400 text-orange-700 px-4 py-3 rounded-lg z-10 shadow-lg">
            <p className="font-semibold mb-2">⚠️ {locationError}</p>
            <p className="text-xs mb-3">기본 위치(강남역)로 표시됩니다</p>
            <button
              onClick={() => {
                if (navigator.geolocation) {
                  navigator.geolocation.getCurrentPosition(
                    (position) => {
                      setUserLocation({
                        lat: position.coords.latitude,
                        lng: position.coords.longitude
                      });
                      setLocationError(null);
                    },
                    (error) => alert('브라우저 주소창 왼쪽 자물쇠(🔒) 클릭 → 위치 → 허용'),
                    { enableHighAccuracy: true, timeout: 30000, maximumAge: 0 }
                  );
                }
              }}
              className="w-full bg-orange-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-orange-600 transition text-sm"
            >
              📍 위치 권한 다시 요청하기
            </button>
          </div>
        )}

        {/* 드래그 안내 */}
        <div className="absolute top-36 right-4 bg-white/90 backdrop-blur rounded-lg shadow-lg px-3 py-2 z-10 border border-gray-200">
          <p className="text-xs text-gray-600">🖱️ 드래그로 지도 이동</p>
        </div>

        {/* 지도 영역 */}
        <div 
          className={`h-screen pt-16 relative overflow-hidden bg-gradient-to-br from-blue-50 via-green-50 to-yellow-50 ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          {!userLocation ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
                <p className="text-gray-600">위치 정보를 불러오는 중...</p>
              </div>
            </div>
          ) : (
            <div 
              style={{
                transform: `translate(${mapOffset.x}px, ${mapOffset.y}px)`,
                transition: isDragging ? 'none' : 'transform 0.3s ease-out'
              }}
              className="w-full h-full"
            >
              {/* 지도 격자선 */}
              <div className="absolute inset-0 opacity-20">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  {[...Array(10)].map((_, i) => (
                    <React.Fragment key={i}>
                      <line x1={`${i * 10}%`} y1="0" x2={`${i * 10}%`} y2="100%" stroke="#94a3b8" strokeWidth="1"/>
                      <line x1="0" y1={`${i * 10}%`} x2="100%" y2={`${i * 10}%`} stroke="#94a3b8" strokeWidth="1"/>
                    </React.Fragment>
                  ))}
                </svg>
              </div>

              {/* 도로 표시 */}
              <div className="absolute inset-0 opacity-30">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  <line x1="30%" y1="0" x2="30%" y2="100%" stroke="#64748b" strokeWidth="3"/>
                  <line x1="70%" y1="0" x2="70%" y2="100%" stroke="#64748b" strokeWidth="3"/>
                  <line x1="0" y1="40%" x2="100%" y2="40%" stroke="#64748b" strokeWidth="3"/>
                  <line x1="0" y1="70%" x2="100%" y2="70%" stroke="#64748b" strokeWidth="3"/>
                </svg>
              </div>

              {/* 현재 위치 마커 */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
                <div className="relative">
                  <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-2xl border-4 border-white">
                    <User className="w-8 h-8" />
                  </div>
                  <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap">
                    내 위치
                  </div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-2 border-blue-300 rounded-full opacity-30 animate-ping"></div>
                </div>
              </div>

              {/* 주변 모임 마커들 */}
              {nearbyMeetings.map((meeting) => {
                const pos = getMarkerPosition(meeting.lat, meeting.lng);
                const isSelected = selectedMarker === meeting.id;
                
                return (
                  <div
                    key={meeting.id}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10 cursor-pointer transition-all duration-300 hover:z-30"
                    style={{ 
                      left: `${pos.x}%`, 
                      top: `${pos.y}%`,
                      transform: isSelected ? 'translate(-50%, -50%) scale(1.2)' : 'translate(-50%, -50%)'
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedMarker(isSelected ? null : meeting.id);
                    }}
                  >
                    <div className={`relative ${isSelected ? 'animate-bounce' : ''}`}>
                      <div className={`w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-white shadow-lg border-3 border-white ${isSelected ? 'ring-4 ring-orange-300' : ''}`}>
                        <Users className="w-6 h-6" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                        {meeting.participants}
                      </div>
                      
                      {/* 상세 정보 팝업 */}
                      {isSelected && (
                        <div className="absolute -top-28 left-1/2 transform -translate-x-1/2 bg-white rounded-xl shadow-2xl p-3 w-52 border-2 border-gray-300">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedMarker(null);
                            }}
                            className="absolute -top-3 -right-3 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-all shadow-lg font-bold text-lg z-50 border-2 border-white"
                          >
                            ✕
                          </button>
                          
                          <div className="text-center pt-1">
                            <p className="font-bold text-sm mb-1">{meeting.name}</p>
                            <p className="text-xs text-gray-500 mb-3">👥 {meeting.participants}명 참여중</p>
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                setCurrentScreen('feed');
                              }}
                              className="w-full bg-orange-500 text-white px-3 py-2 rounded-lg text-xs font-semibold hover:bg-orange-600 transition-colors"
                            >
                              자세히 보기
                            </button>
                          </div>
                          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full">
                            <div className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-transparent border-t-white"></div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* 지하철역 및 랜드마크 마커 */}
              {landmarks.map((landmark) => {
                const pos = getMarkerPosition(landmark.lat, landmark.lng);
                const distance = userLocation ? calculateDistance(userLocation.lat, userLocation.lng, landmark.lat, landmark.lng) : 999;
                
                // 5km 이내만 표시
                if (distance > 5) return null;
                
                return (
                  <div
                    key={landmark.id}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 z-5 pointer-events-none"
                    style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                  >
                    {landmark.type === 'subway' ? (
                      <div className="flex flex-col items-center">
                        <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg border-2 border-white text-sm font-bold">
                          🚇
                        </div>
                        <div className="mt-1 bg-white/90 backdrop-blur px-2 py-1 rounded text-xs font-semibold whitespace-nowrap shadow">
                          {landmark.name}
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center">
                        <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center shadow-lg border-2 border-white text-xs">
                          {landmark.icon}
                        </div>
                        <div className="mt-1 bg-white/80 backdrop-blur px-1.5 py-0.5 rounded text-xs whitespace-nowrap shadow">
                          {landmark.name}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <BottomNav current="map" onChange={setCurrentScreen} />
      </div>
    );
  };

  // 채팅 리스트 화면
  const ChatListScreen = () => {
    const chats = [
      {
        id: 1,
        name: '파스타과',
        lastMessage: '안녕하세요! 내일 맛집 같이 가실래요?',
        time: '오후 2:45',
        unread: 1
      },
      {
        id: 2,
        name: '고기러버',
        lastMessage: '18시 어떠세요?',
        time: '오후 2:50',
        unread: 0
      },
      {
        id: 3,
        name: '디저트킹',
        lastMessage: '후기 공유해 주세요!',
        time: '오후 3:02',
        unread: 2
      }
    ];

    return (
      <div className="min-h-screen bg-gray-50 pb-20">
        {/* 헤더 */}
        <div className="bg-white px-4 py-4 border-b">
          <h1 className="font-bold text-xl">메시지</h1>
        </div>

        {/* 채팅 리스트 */}
        <div className="divide-y">
          {chats.map(chat => (
            <div 
              key={chat.id}
              onClick={() => {
                setSelectedChat(chat);
                setCurrentScreen('chat');
              }}
              className="bg-white p-4 flex items-center gap-3 cursor-pointer hover:bg-gray-50"
            >
              <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                {chat.name[0]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-gray-900">{chat.name}</h3>
                  <span className="text-xs text-gray-500">{chat.time}</span>
                </div>
                <p className="text-sm text-gray-600 truncate">{chat.lastMessage}</p>
              </div>
              {chat.unread > 0 && (
                <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                  {chat.unread}
                </div>
              )}
            </div>
          ))}
        </div>

        <BottomNav current="chat" onChange={setCurrentScreen} />
      </div>
    );
  };

  // 채팅 화면
  const ChatScreen = () => {
    const chat = selectedChat || { name: '파스타과' };
    const messages = [
      { id: 1, text: '안녕하세요! 내일 맛집 같이 가실래요?', sender: 'other', time: '오후 2:45' },
      { id: 2, text: '네 좋아요! 몇 시에 만날까요?', sender: 'me', time: '오후 2:47' },
      { id: 3, text: '18시 어떠세요?', sender: 'other', time: '오후 2:50' },
      { id: 4, text: '좋아요! 내일 18시에 강남역에서 만나요~', sender: 'me', time: '오후 3:02' }
    ];

    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        {/* 헤더 */}
        <div className="bg-white px-4 py-4 flex items-center gap-3 border-b">
          <button onClick={() => setCurrentScreen('chatlist')}>
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold">
            {chat.name[0]}
          </div>
          <h1 className="font-bold text-lg flex-1">{chat.name}</h1>
          <Menu className="w-6 h-6" />
        </div>

        {/* 메시지 영역 */}
        <div className="flex-1 p-4 space-y-4 overflow-y-auto">
          {messages.map(msg => (
            <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
              <div className="max-w-[70%]">
                {msg.sender === 'other' && (
                  <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white text-sm font-bold mb-1">
                    {chat.name[0]}
                  </div>
                )}
                <div className={`${msg.sender === 'me' ? 'bg-orange-500 text-white' : 'bg-white text-gray-900'} rounded-2xl px-4 py-3 shadow-sm`}>
                  <p className="text-sm">{msg.text}</p>
                </div>
                <p className="text-xs text-gray-500 mt-1 px-2">{msg.time}</p>
              </div>
            </div>
          ))}
        </div>

        {/* 입력 영역 */}
        <div className="bg-white border-t p-4">
          <div className="flex items-center gap-2">
            <button className="p-2">
              <Plus className="w-6 h-6 text-gray-400" />
            </button>
            <input 
              type="text" 
              placeholder="메시지를 입력하세요..."
              className="flex-1 bg-gray-100 rounded-full px-4 py-3 outline-none text-sm"
            />
            <button className="p-2">
              <Send className="w-6 h-6 text-orange-500" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  // 프로필 화면
  const ProfileScreen = () => (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* 헤더 */}
      <div className="bg-white px-4 py-4 flex items-center justify-between border-b">
        <h1 className="font-bold text-xl">마이페이지</h1>
        <Settings className="w-6 h-6 text-gray-600" />
      </div>

      {/* 프로필 정보 */}
      <div className="bg-white p-6 mb-4">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-white text-3xl font-bold">
            김
          </div>
          <div className="flex-1">
            <h2 className="font-bold text-xl mb-1">김민수</h2>
            <p className="text-gray-500 text-sm">minsu@foodiemate.com</p>
          </div>
          <button className="px-4 py-2 border border-orange-500 text-orange-500 rounded-lg text-sm font-semibold hover:bg-orange-50">
            프로필 수정
          </button>
        </div>

        {/* 활동 통계 */}
        <div className="grid grid-cols-3 gap-4 pt-4 border-t">
          <div className="text-center">
            <p className="text-2xl font-bold text-orange-500">12</p>
            <p className="text-xs text-gray-500 mt-1">참여 모임</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-orange-500">8</p>
            <p className="text-xs text-gray-500 mt-1">만난 메이트</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-orange-500">24</p>
            <p className="text-xs text-gray-500 mt-1">리뷰</p>
          </div>
        </div>
      </div>

      {/* 메뉴 리스트 */}
      <div className="bg-white mb-4">
        <button 
          onClick={() => setCurrentScreen('feed')}
          className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50"
        >
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-gray-600" />
            <span className="font-medium">내 모임</span>
          </div>
          <span className="text-gray-400">&gt;</span>
        </button>
        <button className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 border-t">
          <div className="flex items-center gap-3">
            <Heart className="w-5 h-5 text-gray-600" />
            <span className="font-medium">관심 목록</span>
          </div>
          <span className="text-gray-400">&gt;</span>
        </button>
        <button className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 border-t">
          <div className="flex items-center gap-3">
            <Star className="w-5 h-5 text-gray-600" />
            <span className="font-medium">내 리뷰</span>
          </div>
          <span className="text-gray-400">&gt;</span>
        </button>
        <button className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 border-t">
          <div className="flex items-center gap-3">
            <Award className="w-5 h-5 text-gray-600" />
            <span className="font-medium">뱃지 & 성취</span>
          </div>
          <span className="text-gray-400">&gt;</span>
        </button>
      </div>

      {/* 설정 메뉴 */}
      <div className="bg-white">
        <button className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50">
          <span className="font-medium">알림 설정</span>
          <span className="text-gray-400">&gt;</span>
        </button>
        <button className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 border-t">
          <span className="font-medium">개인정보 설정</span>
          <span className="text-gray-400">&gt;</span>
        </button>
        <button className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 border-t">
          <span className="font-medium">고객센터</span>
          <span className="text-gray-400">&gt;</span>
        </button>
        <button className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 border-t text-red-500">
          <span className="font-medium">로그아웃</span>
          <span className="text-red-400">&gt;</span>
        </button>
      </div>

      <BottomNav current="profile" onChange={setCurrentScreen} />
    </div>
  );

  // 하단 네비게이션
  const BottomNav = ({ current, onChange }) => (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around py-3 px-6 max-w-md mx-auto">
      <button 
        onClick={() => onChange('home')}
        className={`flex flex-col items-center gap-1 ${current === 'home' ? 'text-orange-500' : 'text-gray-400'}`}
      >
        <Home className="w-6 h-6" />
        <span className="text-xs">홈</span>
      </button>
      <button 
        onClick={() => onChange('feed')}
        className={`flex flex-col items-center gap-1 ${current === 'feed' ? 'text-orange-500' : 'text-gray-400'}`}
      >
        <Users className="w-6 h-6" />
        <span className="text-xs">메이트</span>
      </button>
      <button 
        onClick={() => onChange('map')}
        className={`flex flex-col items-center gap-1 ${current === 'map' ? 'text-orange-500' : 'text-gray-400'}`}
      >
        <MapPin className="w-6 h-6" />
        <span className="text-xs">지도</span>
      </button>
      <button 
        onClick={() => onChange('chatlist')}
        className={`flex flex-col items-center gap-1 ${current === 'chatlist' || current === 'chat' ? 'text-orange-500' : 'text-gray-400'}`}
      >
        <MessageCircle className="w-6 h-6" />
        <span className="text-xs">메시지</span>
      </button>
      <button 
        onClick={() => onChange('profile')}
        className={`flex flex-col items-center gap-1 ${current === 'profile' ? 'text-orange-500' : 'text-gray-400'}`}
      >
        <User className="w-6 h-6" />
        <span className="text-xs">마이페이지</span>
      </button>
    </div>
  );

  // 화면 렌더링
  return (
    <div className="max-w-md mx-auto bg-white shadow-2xl relative overflow-hidden">
      {currentScreen === 'splash' && <SplashScreen />}
      {currentScreen === 'login' && <LoginScreen />}
      {currentScreen === 'feed' && <FeedScreen />}
      {currentScreen === 'detail' && <DetailScreen />}
      {currentScreen === 'home' && <HomeScreen />}
      {currentScreen === 'map' && <MapScreen />}
      {currentScreen === 'chatlist' && <ChatListScreen />}
      {currentScreen === 'chat' && <ChatScreen />}
      {currentScreen === 'profile' && <ProfileScreen />}
      
      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
        .delay-100 {
          animation-delay: 0.1s;
        }
        .delay-200 {
          animation-delay: 0.2s;
        }
      `}</style>
    </div>
  );
}
