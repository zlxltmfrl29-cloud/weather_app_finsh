// 1. 기본 설정

if (window.lucide) {
    lucide.createIcons();
}

const $ = (id) => document.getElementById(id);

let weatherData = {};
let selectedLocation = null;
let searchTimer;
let searchVersion = 0;
let requestVersion = 0;
let searchController;


// 2. 국내 지역 검색어 설정

const koreanCities = {
    '서울': 'Seoul',
    '부산': 'Busan',
    '광주': 'Gwangju',
    '대구': 'Daegu',
    '대전': 'Daejeon',
    '인천': 'Incheon',
    '울산': 'Ulsan',
    '세종': 'Sejong',
    '전주': 'Jeonju',
    '제주': 'Jeju',
    '서귀포': 'Seogwipo',
    '수원': 'Suwon',
    '성남': 'Seongnam',
    '용인': 'Yongin',
    '고양': 'Goyang',
    '파주': 'Paju',
    '김포': 'Gimpo',
    '안양': 'Anyang',
    '안산': 'Ansan',
    '화성': 'Hwaseong',
    '평택': 'Pyeongtaek',
    '부천': 'Bucheon',
    '의정부': 'Uijeongbu',
    '남양주': 'Namyangju',
    '하남': 'Hanam',
    '구리': 'Guri',
    '이천': 'Icheon',
    '오산': 'Osan',
    '여주': 'Yeoju',
    '광명': 'Gwangmyeong',
    '군포': 'Gunpo',
    '의왕': 'Uiwang',
    '시흥': 'Siheung',
    '청주': 'Cheongju',
    '충주': 'Chungju',
    '천안': 'Cheonan',
    '아산': 'Asan',
    '공주': 'Gongju',
    '논산': 'Nonsan',
    '서산': 'Seosan',
    '당진': 'Dangjin',
    '제천': 'Jecheon',
    '목포': 'Mokpo',
    '여수': 'Yeosu',
    '순천': 'Suncheon',
    '나주': 'Naju',
    '광양': 'Gwangyang',
    '군산': 'Gunsan',
    '익산': 'Iksan',
    '정읍': 'Jeongeup',
    '남원': 'Namwon',
    '김제': 'Gimje',
    '춘천': 'Chuncheon',
    '원주': 'Wonju',
    '강릉': 'Gangneung',
    '속초': 'Sokcho',
    '동해': 'Donghae',
    '삼척': 'Samcheok',
    '태백': 'Taebaek',
    '포항': 'Pohang',
    '경주': 'Gyeongju',
    '구미': 'Gumi',
    '안동': 'Andong',
    '영주': 'Yeongju',
    '영천': 'Yeongcheon',
    '경산': 'Gyeongsan',
    '김천': 'Gimcheon',
    '상주': 'Sangju',
    '문경': 'Mungyeong',
    '창원': 'Changwon',
    '김해': 'Gimhae',
    '진주': 'Jinju',
    '양산': 'Yangsan',
    '거제': 'Geoje',
    '통영': 'Tongyeong',
    '밀양': 'Miryang',
    '사천': 'Sacheon'
};


// 3. 날씨별 안내 문구

const weatherThemes = {

    clear: {
        name: '맑음',
        message: '오늘은 햇살처럼 따뜻하고 행복한 하루 보내요.'
    },

    'partly-cloudy': {
        name: '구름 조금',
        message: '오늘도 소소한 행복이 가득한 하루가 되길 바라요.'
    },

    cloud: {
        name: '흐림',
        message: '하늘은 흐려도 당신의 하루는 맑았으면 좋겠어요.'
    },

    rain: {
        name: '비',
        message: '우산 꼭 챙겨요. 빗속에서도 행복한 하루 보내요.'
    },

    snow: {
        name: '눈',
        message: '따뜻하게 입고 나가요. 감기 걸리지 않게 조심해요.'
    },

    fog: {
        name: '안개',
        message: '앞이 잘 보이지 않는 날이에요. 오늘은 조금 천천히 걸어요.'
    },

    thunder: {
        name: '천둥·번개',
        message: '오늘은 무리하지 말고 안전하고 포근한 곳에 머물러요.'
    }

};


// 4. 밤 날씨 안내 문구

const nightMessages = {

    clear:
        '오늘 하루도 수고했어요. 포근한 밤 보내요.',

    'partly-cloudy':
        '구름 사이로 반짝이는 별처럼 행복한 꿈 꾸어요.',

    cloud:
        '흐린 밤이지만 마음만큼은 따뜻했으면 좋겠어요.',

    rain:
        '빗소리를 들으며 편안하고 포근한 밤 보내요.',

    snow:
        '하얀 눈처럼 예쁜 꿈 꾸어요. 따뜻하게 쉬어요.',

    fog:
        '안개가 짙은 밤이에요. 조심히 귀가해요.',

    thunder:
        '오늘 밤은 안전하고 따뜻한 곳에서 편히 쉬어요.'

};


// 5. 기존 날씨 애니메이션

function addWeatherAnimationStyles() {

    if ($('weatherAnimationStyles')) return;

    const style = document.createElement('style');

    style.id = 'weatherAnimationStyles';

    style.textContent = `

        #weatherApp[data-night="true"] {

            --background: linear-gradient(
                155deg,
                #414E76,
                #737DA4,
                #B3A9CB
            );

            --text-color: #FFFFFF;

        }

        #weatherApp[data-night="true"] .weather-card,
        #weatherApp[data-night="true"] .search-results,
        #weatherApp[data-night="true"] .icon-button {

            color: #365875;

        }

        .weather-float {
            animation: weatherFloat 3.5s ease-in-out infinite;
        }

        .weather-sun-spin {
            transform-box: view-box;
            transform-origin: 138.5px 78px;
            animation: weatherSunSpin 22s linear infinite;
        }

        .weather-drift {
            animation: weatherDrift 5s ease-in-out infinite;
        }

        .weather-rain {
            animation: weatherRain 1.2s linear infinite;
        }

        .weather-snow {
            animation: weatherSnow 3s linear infinite;
        }

        .weather-star {
            animation: weatherTwinkle 1.8s ease-in-out infinite alternate;
        }

        .weather-fog {
            animation: weatherDrift 4s ease-in-out infinite;
        }

        .weather-lightning {
            animation: weatherLightning 6s ease-in-out infinite;
        }

        @keyframes weatherFloat {

            0%, 100% {
                transform: translateY(0);
            }

            50% {
                transform: translateY(-7px);
            }

        }

        @keyframes weatherSunSpin {

            from {
                transform: rotate(0deg);
            }

            to {
                transform: rotate(360deg);
            }

        }

        @keyframes weatherDrift {

            0%, 100% {
                transform: translateX(0);
            }

            50% {
                transform: translateX(12px);
            }

        }

        @keyframes weatherRain {

            0% {
                transform: translateY(-12px);
                opacity: 0;
            }

            25% {
                opacity: 1;
            }

            100% {
                transform: translateY(35px);
                opacity: 0;
            }

        }

        @keyframes weatherSnow {

            0% {
                transform: translate(0, -10px);
                opacity: 0;
            }

            25% {
                opacity: 1;
            }

            65% {
                transform: translate(9px, 23px);
            }

            100% {
                transform: translate(-4px, 48px);
                opacity: 0;
            }

        }

        @keyframes weatherTwinkle {

            from {
                opacity: 0.25;
            }

            to {
                opacity: 1;
            }

        }

        @keyframes weatherLightning {

            0%, 35%, 41%, 100% {
                opacity: 0.2;
            }

            38%, 44%, 70% {
                opacity: 1;
            }

        }

        @media (prefers-reduced-motion: reduce) {

            .weather-float,
            .weather-sun-spin,
            .weather-drift,
            .weather-rain,
            .weather-snow,
            .weather-star,
            .weather-fog,
            .weather-lightning {

                animation: none !important;

            }

        }

    `;

    document.head.appendChild(style);

}


// 6. API 요청 함수

async function requestData(url, options = {}) {

    const response = await fetch(url, options);

    const data = await response.json();

    if (!response.ok) {

        throw new Error(data.reason || 'API 요청 실패');

    }

    return data;

}


// 7. 날짜 표시

function updateDate(timezone) {

    const options = {

        month: 'long',
        day: 'numeric',
        weekday: 'long'

    };

    if (timezone) {

        options.timeZone = timezone;

    }

    $('todayDate').textContent =
        new Intl.DateTimeFormat('ko-KR', options)
            .format(new Date());

}


// 8. 로딩 상태

function setLoading(isLoading) {

    $('refreshBtn').disabled = isLoading;

    $('refreshBtn').classList.toggle(
        'refreshing',
        isLoading
    );

}


// 9. 현재 위치 가져오기

function getLocation() {

    const version = ++requestVersion;

    setLoading(true);

    clearWeather();

    $('status').textContent = '위치 확인 중';

    $('locationName').textContent = '현재 위치 확인 중';

    $('weatherMessage').textContent =
        '오늘의 날씨를 불러오고 있어요.';

    $('searchInput').value = '';

    closeSearch();

    console.log('현재 위치 확인 중...');

    if (!navigator.geolocation) {

        selectedLocation = null;

        $('locationName').textContent = '위치 확인 불가';

        $('status').textContent = '지역을 검색해 주세요';

        $('weatherMessage').textContent =
            '원하는 지역을 검색해 주세요.';

        setLoading(false);

        return;

    }

    navigator.geolocation.getCurrentPosition(

        async (position) => {

            if (version !== requestVersion) return;

            const lat = position.coords.latitude;

            const lng = position.coords.longitude;

            selectedLocation = {

                lat: lat,
                lng: lng,
                name: '현재 위치',
                isCurrent: true

            };

            console.log('위치 확인 완료');

            getWeather(lat, lng, version);

            const name = await getLocationName(lat, lng);

            if (version !== requestVersion) return;

            selectedLocation.name = name;

            $('locationName').textContent = name;

        },

        (error) => {

            if (version !== requestVersion) return;

            selectedLocation = null;

            $('locationName').textContent = '위치 확인 불가';

            $('status').textContent = '지역을 검색해 주세요';

            $('weatherMessage').textContent =
                '위치 사용을 허용하거나 원하는 지역을 검색해 주세요.';

            clearWeather();

            setLoading(false);

            console.error('위치 확인 실패:', error.message);

        },

        {

            enableHighAccuracy: true,
            maximumAge: 0,
            timeout: 20000

        }

    );

}


// 10. 현재 위치 지역명

async function getLocationName(lat, lng) {

    try {

        const url =
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=ko`;

        const data = await requestData(url);

        const names = [

            data.city || data.principalSubdivision,
            data.locality

        ].filter(Boolean);

        return [...new Set(names)].join(' ') || '현재 위치';

    } catch (error) {

        console.error('지역명 확인 실패:', error);

        return '현재 위치';

    }

}


// 11. 두 위치 사이의 거리 계산

function distanceKm(lat1, lng1, lat2, lng2) {

    if (![lat1, lng1, lat2, lng2].every(Number.isFinite)) {

        return null;

    }

    const radius = 6371;

    const toRad = (value) => value * Math.PI / 180;

    const dLat = toRad(lat2 - lat1);

    const dLng = toRad(lng2 - lng1);

    const a =

        Math.sin(dLat / 2) ** 2 +

        Math.cos(toRad(lat1)) *
        Math.cos(toRad(lat2)) *
        Math.sin(dLng / 2) ** 2;

    return radius * 2 *
        Math.asin(Math.sqrt(Math.min(1, a)));

}


// 12. 실제 날씨 데이터 요청

async function getWeather(lat, lng, version) {

    setLoading(true);

    $('status').textContent = '날씨 불러오는 중';

    clearWeather();

    $('weatherMessage').textContent =
        '오늘의 날씨를 불러오고 있어요.';

    const params = [

        'temperature_2m',
        'relative_humidity_2m',
        'precipitation',
        'surface_pressure',
        'snow_depth',
        'visibility',
        'uv_index',
        'weather_code',
        'is_day',
        'wind_speed_10m',
        'apparent_temperature'

    ].join(',');

    const weatherUrl =
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=${params}&wind_speed_unit=ms&timezone=auto`;

    const marineUrl =
        `https://marine-api.open-meteo.com/v1/marine?latitude=${lat}&longitude=${lng}&current=wave_height&cell_selection=sea&timezone=auto`;

    const airUrl =
        `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lng}&current=pm10,pm2_5&timezone=auto`;

    try {

        const [weatherResult, marineResult, airResult] =
            await Promise.allSettled([

                requestData(weatherUrl),

                requestData(marineUrl),

                requestData(airUrl)

            ]);

        if (version !== requestVersion) return;

        const weather = weatherResult.value?.current;

        const marine = marineResult.value?.current;

        const air = airResult.value?.current;


        // 해양 데이터 격자까지의 거리 확인

        const marineGrid = marineResult.value;

        const seaDistance = distanceKm(

            lat,
            lng,
            marineGrid?.latitude,
            marineGrid?.longitude

        );


        // 약 10km 이내의 해양 데이터가 있는 경우
        // 해안 인접 지역으로 근사 판단

        const nearSea =

            seaDistance !== null &&

            seaDistance <= 10 &&

            Number.isFinite(marine?.wave_height);


        weatherData = {

            temperature: weather?.temperature_2m ?? null,

            humidity: weather?.relative_humidity_2m ?? null,

            precipitation: weather?.precipitation ?? null,

            pressure: weather?.surface_pressure ?? null,

            snowDepth: weather?.snow_depth ?? null,

            visibility: weather?.visibility ?? null,

            uvIndex: weather?.uv_index ?? null,

            waveHeight: marine?.wave_height ?? null,

            weatherCode: weather?.weather_code ?? null,

            isDay: weather?.is_day ?? null,

            windSpeed: weather?.wind_speed_10m ?? null,

            apparentTemperature:
                weather?.apparent_temperature ?? null,

            pm10: air?.pm10 ?? null,

            pm25: air?.pm2_5 ?? null,

            nearSea: nearSea,

            seaDistance: seaDistance

        };


        // 콘솔에서 데이터 확인

        console.log('현재 선택 지역의 날씨 데이터');

        console.table({

            '기온 (°C)': weatherData.temperature,

            '습도 (%)': weatherData.humidity,

            '강수량 (mm)': weatherData.precipitation,

            '기압 (hPa)': weatherData.pressure,

            '적설량 (m)': weatherData.snowDepth,

            '가시거리 (m)': weatherData.visibility,

            'UV 지수': weatherData.uvIndex,

            '파도 높이 (m)': weatherData.waveHeight,

            '바람 속도 (m/s)': weatherData.windSpeed,

            '체감온도 (°C)': weatherData.apparentTemperature,

            '미세먼지 PM10': weatherData.pm10,

            '초미세먼지 PM2.5': weatherData.pm25,

            '해양 격자 거리 (km)': weatherData.seaDistance,

            '지역 분류': nearSea
                ? '해안 인접 지역'
                : '대기질 표시 지역',

            '날씨 코드': weatherData.weatherCode,

            '낮 / 밤': weatherData.isDay === 1
                ? '낮'
                : weatherData.isDay === 0
                    ? '밤'
                    : '확인 불가'

        });

        console.log('날씨 기준 시간:', weather?.time);

        if (weatherResult.status === 'rejected') {

            console.error(
                '날씨 요청 실패:',
                weatherResult.reason
            );

        }

        if (marineResult.status === 'rejected') {

            console.error(
                '해양 정보 요청 실패:',
                marineResult.reason
            );

        }

        if (airResult.status === 'rejected') {

            console.error(
                '대기질 정보 요청 실패:',
                airResult.reason
            );

        }


        // 화면 업데이트

        updateWeatherUI();

        updateWeatherTheme(

            weatherData.weatherCode,

            weatherData.isDay

        );

        updateDate(weatherResult.value?.timezone);

        if (

            weather &&

            (nearSea || (
                Number.isFinite(weatherData.pm10) &&
                Number.isFinite(weatherData.pm25)
            ))

        ) {

            $('status').textContent = '최신 날씨 정보';

        } else if (weather || marine || air) {

            $('status').textContent = '일부 정보 확인 불가';

        } else {

            $('status').textContent = '날씨 요청 실패';

        }

    } catch (error) {

        if (version !== requestVersion) return;

        $('status').textContent = '날씨 요청 실패';

        console.error(error);

    } finally {

        if (version === requestVersion) {

            setLoading(false);

        }

    }

}


// 13. 화면에 데이터 표시

function displayData(id, value, unit = '') {

    $(id).textContent =

        !Number.isFinite(value)

            ? '데이터 없음'

            : value + unit;

}


function clearWeather() {

    weatherData = {};

    updateWeatherUI();

    $('weatherState').textContent = '날씨 확인 중';

    $('weatherIcon').innerHTML = '';

    $('weatherApp').removeAttribute('data-weather');

    $('weatherApp').removeAttribute('data-night');

}


function updateWeatherUI() {

    displayData(
        'temperature',
        weatherData.temperature,
        '°C'
    );

    displayData(
        'humidity',
        weatherData.humidity,
        '%'
    );

    displayData(
        'precipitation',
        weatherData.precipitation,
        ' mm'
    );

    displayData(
        'pressure',
        weatherData.pressure,
        ' hPa'
    );

    displayData(
        'snowDepth',
        weatherData.snowDepth,
        ' m'
    );

    displayData(
        'uvIndex',
        weatherData.uvIndex
    );

    displayData(
        'waveHeight',
        weatherData.waveHeight,
        ' m'
    );


    // 가시거리 m → km 변환

    const visibilityKm = weatherData.visibility == null

        ? null

        : Number((weatherData.visibility / 1000).toFixed(1));

    displayData('visibility', visibilityKm, ' km');


    // 습도 게이지

    const humidity = weatherData.humidity ?? 0;

    $('humidityBar').style.width =

        Math.max(0, Math.min(humidity, 100)) + '%';


    // UV 지수 게이지

    const uv = weatherData.uvIndex;

    $('uvBar').style.width =

        Math.max(
            0,
            Math.min((uv ?? 0) / 11 * 100, 100)
        ) + '%';

    let uvText = '데이터 없음';

    if (uv != null) {

        if (uv < 3) {

            uvText = '낮음';

        } else if (uv < 6) {

            uvText = '보통';

        } else if (uv < 8) {

            uvText = '높음';

        } else if (uv < 11) {

            uvText = '매우 높음';

        } else {

            uvText = '위험';

        }

    }

    $('uvDescription').textContent = uvText;


    // 추가 기능 업데이트

    updateRegionalCards();

    updateWindSpeed();

    updateApparentTemperature();

    updateOutfit();

    updateOutdoorAdvice();

}


// 14. 내륙 및 해안 카드 자동 전환

function updateRegionalCards() {

    const nearSea = weatherData.nearSea === true;

    $('waveCard').hidden = !nearSea;

    $('dustCard').hidden = nearSea;

    $('fineDustCard').hidden = nearSea;

    displayData('pm10', weatherData.pm10);

    displayData('pm25', weatherData.pm25);

    updateDustLevel(

        'pm10Description',

        weatherData.pm10,

        [30, 80, 150]

    );

    updateDustLevel(

        'pm25Description',

        weatherData.pm25,

        [15, 35, 75]

    );

}


// 15. 미세먼지 농도 분류

function updateDustLevel(id, value, limits) {

    const element = $(id);

    element.className = 'card-description';

    if (!Number.isFinite(value)) {

        element.textContent = '데이터 없음';

        return;

    }

    if (value <= limits[0]) {

        element.textContent = '좋음 · 공기가 깨끗해요.';

        element.classList.add('dust-good');

    } else if (value <= limits[1]) {

        element.textContent = '보통 · 무난한 수준이에요.';

        element.classList.add('dust-normal');

    } else if (value <= limits[2]) {

        element.textContent = '나쁨 · 외출 시 주의해요.';

        element.classList.add('dust-bad');

    } else {

        element.textContent = '매우 나쁨 · 야외 활동을 줄여요.';

        element.classList.add('dust-very-bad');

    }

}


// 16. 바람 속도 안내

function updateWindSpeed() {

    const wind = weatherData.windSpeed;

    displayData('windSpeed', wind, ' m/s');

    let message = '바람 정보를 확인하지 못했어요.';

    if (Number.isFinite(wind)) {

        if (wind < 0.5) {

            message = '바람이 거의 불지 않아요.';

        } else if (wind < 3.5) {

            message = '부드러운 바람이 불어요.';

        } else if (wind < 5.5) {

            message = '바람이 조금 느껴져요.';

        } else if (wind < 8) {

            message = '바람이 다소 강하게 불어요.';

        } else if (wind < 14) {

            message = '강한 바람이 불어요.';

        } else {

            message = '매우 강한 바람에 주의해요.';

        }

    }

    $('windDescription').textContent = message;

}


// 17. 체감온도 안내

function updateApparentTemperature() {

    const actual = weatherData.temperature;

    const feelsLike = weatherData.apparentTemperature;

    displayData(

        'apparentTemperature',

        feelsLike,

        '°C'

    );

    let message = '체감온도를 확인하지 못했어요.';

    if (Number.isFinite(feelsLike)) {

        message = '실제로 느껴지는 온도예요.';

        if (Number.isFinite(actual)) {

            const difference = feelsLike - actual;

            if (difference <= -2) {

                message = '실제 기온보다 춥게 느껴져요.';

            } else if (difference >= 2) {

                message = '실제 기온보다 덥게 느껴져요.';

            } else {

                message = '실제 기온과 비슷하게 느껴져요.';

            }

        }

    }

    $('feelsLikeDescription').textContent = message;

}


// 18. 체감온도별 추천 옷차림

function updateOutfit() {

    const temp = weatherData.apparentTemperature;

    const outfits = [

        {

            min: 28,

            feeling: '매우 더워요',

            clothes: '민소매, 반팔, 반바지',

            message: '가볍고 시원하게 입고 수분을 충분히 섭취해요.',

            icon: 'sun'

        },

        {

            min: 23,

            feeling: '조금 더워요',

            clothes: '반팔, 얇은 셔츠, 반바지',

            message: '통풍이 잘되는 가벼운 옷을 추천해요.',

            icon: 'sun'

        },

        {

            min: 17,

            feeling: '적당하고 포근해요',

            clothes: '긴팔, 얇은 가디건, 청바지',

            message: '기온에 맞춰 가볍게 입어도 좋겠어요.',

            icon: 'cloud-sun'

        },

        {

            min: 12,

            feeling: '조금 쌀쌀해요',

            clothes: '자켓, 가디건, 긴바지',

            message: '가벼운 겉옷을 하나 챙겨 나가요.',

            icon: 'wind'

        },

        {

            min: 5,

            feeling: '쌀쌀한 날씨예요',

            clothes: '코트, 니트, 기모 바지',

            message: '따뜻한 겉옷을 챙겨 나가면 좋겠어요.',

            icon: 'thermometer'

        },

        {

            min: -Infinity,

            feeling: '추운 날씨예요',

            clothes: '패딩, 목도리, 장갑',

            message: '찬 바람에 체온이 떨어지지 않도록 따뜻하게 입어요.',

            icon: 'snowflake'

        }

    ];

    const outfit = Number.isFinite(temp)

        ? outfits.find(item => temp >= item.min)

        : null;

    if (!outfit) {

        $('outfitFeeling').textContent = '체감온도 확인 불가';

        $('outfitClothes').textContent = '추천 옷차림 정보 없음';

        $('outfitMessage').textContent =
            '날씨 정보를 확인한 후 다시 알려드릴게요.';

        setOutfitIcon('cloud-sun');

        return;

    }

    $('outfitFeeling').textContent =

        `체감온도 ${temp}°C · ${outfit.feeling}`;

    $('outfitClothes').textContent = outfit.clothes;

    $('outfitMessage').textContent = outfit.message;

    setOutfitIcon(outfit.icon);

}


function setOutfitIcon(iconName) {

    const container =
        document.querySelector('.outfit-icon:nth-child(2)');

    const icon = document.createElement('i');

    icon.id = 'outfitWeatherIcon';

    icon.setAttribute('data-lucide', iconName);

    container.replaceChildren(icon);

    if (window.lucide) {

        lucide.createIcons();

    }

}


// 19. 맞춤형 외출 안내

function updateOutdoorAdvice() {

    const {

        temperature,
        apparentTemperature,
        windSpeed,
        humidity,
        precipitation,
        uvIndex,
        pm10,
        pm25,
        weatherCode,
        visibility,
        nearSea,
        waveHeight

    } = weatherData;

    const messages = [];

    const type = getWeatherType(weatherCode);


    // 천둥 및 번개

    if (type === 'thunder') {

        messages.push(
            '천둥과 번개가 치는 날이에요. 야외 활동을 피하고 안전한 실내에 머물러요.'
        );

    }


    // 체감온도 및 바람

    if (

        Number.isFinite(temperature) &&

        Number.isFinite(apparentTemperature)

    ) {

        const difference =
            apparentTemperature - temperature;

        if (difference <= -2) {

            if (

                Number.isFinite(windSpeed) &&

                windSpeed >= 3.5

            ) {

                messages.push(
                    '바람 등의 영향으로 실제 기온보다 더 춥게 느껴질 수 있어요. 따뜻한 겉옷을 챙겨요.'
                );

            } else {

                messages.push(
                    '실제 기온보다 쌀쌀하게 느껴지는 날이에요. 체감온도에 맞춰 입어요.'
                );

            }

        } else if (difference >= 2) {

            messages.push(
                '실제 기온보다 덥게 느껴질 수 있어요. 가벼운 옷차림을 추천해요.'
            );

        }

    }


    // 강한 바람

    if (

        Number.isFinite(windSpeed) &&

        windSpeed >= 8

    ) {

        messages.push(
            '바람이 강하게 불어요. 외출할 때 주변 시설물과 날아오는 물건에 주의해요.'
        );

    }


    // 비

    if (

        type === 'rain' ||

        type === 'thunder' ||

        (
            Number.isFinite(precipitation) &&
            precipitation > 0 &&
            type !== 'snow'
        )

    ) {

        messages.push(
            '비가 내리거나 강수량이 확인되는 날이에요. 우산을 챙겨요.'
        );

    }


    // 눈

    if (type === 'snow') {

        messages.push(
            '눈이 내리고 있어요. 미끄러운 길을 조심하고 따뜻하게 입어요.'
        );

    }


    // 안개 및 가시거리

    if (

        type === 'fog' ||

        (
            Number.isFinite(visibility) &&
            visibility < 1000
        )

    ) {

        messages.push(
            '앞이 잘 보이지 않을 수 있어요. 운전할 때 속도를 줄이고 조심해요.'
        );

    }


    // 습도와 더위

    if (

        Number.isFinite(temperature) &&

        Number.isFinite(humidity) &&

        temperature >= 25 &&

        humidity >= 70

    ) {

        messages.push(
            '기온과 습도가 높아 덥고 답답하게 느껴질 수 있어요. 물을 자주 마셔요.'
        );

    }


    // 매우 낮은 체감온도

    if (

        Number.isFinite(apparentTemperature) &&

        apparentTemperature <= 0

    ) {

        messages.push(
            '체감온도가 영하권이에요. 목도리와 장갑으로 체온을 지켜요.'
        );

    }


    // 매우 높은 체감온도

    if (

        Number.isFinite(apparentTemperature) &&

        apparentTemperature >= 33

    ) {

        messages.push(
            '매우 덥게 느껴지는 날이에요. 무리한 야외 활동을 피하고 충분히 쉬어요.'
        );

    }


    // 미세먼지 및 초미세먼지

    if (

        (Number.isFinite(pm10) && pm10 > 150) ||

        (Number.isFinite(pm25) && pm25 > 75)

    ) {

        messages.push(
            '미세먼지 농도가 매우 높아요. 야외 활동을 줄이고 필요하면 보건용 마스크를 착용해요.'
        );

    } else if (

        (Number.isFinite(pm10) && pm10 > 80) ||

        (Number.isFinite(pm25) && pm25 > 35)

    ) {

        messages.push(
            '미세먼지가 나쁜 수준이에요. 외출할 때 보건용 마스크를 챙겨요.'
        );

    }


    // 자외선

    if (

        Number.isFinite(uvIndex) &&

        uvIndex >= 6

    ) {

        messages.push(
            '자외선이 강한 날이에요. 선크림을 바르고 모자나 양산을 챙겨요.'
        );

    }


    // 해안 지역

    if (

        nearSea &&

        Number.isFinite(waveHeight) &&

        waveHeight >= 2

    ) {

        messages.push(
            '인근 해역의 파도가 높은 편이에요. 해안가 활동에 주의하고 해양 기상특보를 확인해요.'
        );

    }


    // 산책하기 적당한 날씨

    if (

        messages.length === 0 &&

        Number.isFinite(apparentTemperature) &&

        apparentTemperature >= 17 &&

        apparentTemperature < 23 &&

        Number.isFinite(windSpeed) &&

        windSpeed < 5 &&

        precipitation === 0 &&

        Number.isFinite(pm10) &&

        pm10 <= 80 &&

        Number.isFinite(pm25) &&

        pm25 <= 35 &&

        Number.isFinite(uvIndex) &&

        uvIndex < 6 &&

        ['clear', 'partly-cloudy', 'cloud'].includes(type)

    ) {

        messages.push(
            '기온도 적당하고 바람도 부드러워요. 가볍게 산책하기 좋은 날이에요.'
        );

    }


    // 특별한 안내가 없는 경우

    if (messages.length === 0) {

        if (Number.isFinite(apparentTemperature)) {

            messages.push(
                '오늘도 날씨에 맞는 옷차림으로 편안하고 행복한 하루 보내요.'
            );

        } else {

            messages.push(
                '날씨 정보를 확인한 후 외출 안내를 알려드릴게요.'
            );

        }

    }


    // 안내 문구 화면 출력

    const container = $('outdoorAdvice');

    container.replaceChildren();

    messages.forEach(message => {

        const paragraph = document.createElement('p');

        paragraph.textContent = message;

        container.appendChild(paragraph);

    });

}


// 20. 날씨 코드 분류

function getWeatherType(code) {

    if (code == null) return null;

    if (code === 0) return 'clear';

    if ([1, 2].includes(code)) return 'partly-cloudy';

    if (code === 3) return 'cloud';

    if ([45, 48].includes(code)) return 'fog';

    if ([71, 73, 75, 77, 85, 86].includes(code)) {

        return 'snow';

    }

    if ([95, 96, 99].includes(code)) {

        return 'thunder';

    }

    if ([

        51, 53, 55, 56, 57,

        61, 63, 65, 66, 67,

        80, 81, 82

    ].includes(code)) {

        return 'rain';

    }

    return null;

}


// 21. 날씨와 낮·밤 디자인 변경

function updateWeatherTheme(code, isDay) {

    const type = getWeatherType(code);

    const isNight = isDay === 0;

    if (!type) {

        $('weatherState').textContent = '날씨 정보 없음';

        $('weatherMessage').textContent =
            '날씨 상태를 확인하지 못했어요. 잠시 후 다시 확인해 주세요.';

        $('weatherIcon').innerHTML = '';

        return;

    }

    const theme = weatherThemes[type];

    $('weatherApp').dataset.weather = type;

    $('weatherApp').dataset.night = String(isNight);

    $('weatherState').textContent = theme.name;

    $('weatherMessage').textContent = isNight

        ? nightMessages[type]

        : theme.message;

    $('weatherIcon').innerHTML =
        createWeatherIcon(type, isNight);

}


// 22. 기존 폭신폭신한 날씨 일러스트

function createWeatherIcon(type, isNight) {

    let artwork = '';

    const defs = `

        <defs>

            <radialGradient id="whiteCloud"
                cx=".35" cy=".2" r=".95">

                <stop stop-color="#FFFEFA"/>

                <stop offset=".6" stop-color="#F7F8FA"/>

                <stop offset="1" stop-color="#D1DCE8"/>

            </radialGradient>

            <radialGradient id="grayCloud"
                cx=".35" cy=".2" r=".95">

                <stop stop-color="#EDF2F8"/>

                <stop offset=".65" stop-color="#D7E0EC"/>

                <stop offset="1" stop-color="#A5B8D0"/>

            </radialGradient>

            <radialGradient id="sunGradient"
                cx=".35" cy=".25" r=".85">

                <stop stop-color="#FFEBAC"/>

                <stop offset="1" stop-color="#EFBE68"/>

            </radialGradient>

            <linearGradient id="moonGradient"
                x1="0" y1="0" x2=".8" y2="1">

                <stop stop-color="#FFF4CE"/>

                <stop offset="1" stop-color="#E8C88E"/>

            </linearGradient>

            <filter id="softShadow"
                x="-30%" y="-40%"
                width="160%" height="190%">

                <feDropShadow
                    dx="0"
                    dy="7"
                    stdDeviation="6"
                    flood-color="#61768F"
                    flood-opacity=".15"
                />

            </filter>

        </defs>

    `;


    // 기존 구름 모양

    function cloud(color = 'whiteCloud') {

        return `

            <g filter="url(#softShadow)"
               fill="url(#${color})">

                <path d="
                    M82 133
                    C58 133 45 117 48 97
                    C50 77 65 66 83 67
                    C83 45 100 30 121 32
                    C134 12 166 10 183 30
                    C208 25 231 43 232 67
                    C254 68 270 86 266 108
                    C263 124 250 135 229 135
                    Z
                "/>

                <ellipse
                    cx="111" cy="103"
                    rx="53" ry="34"
                />

                <ellipse
                    cx="180" cy="102"
                    rx="64" ry="37"
                />

                <ellipse
                    cx="221" cy="109"
                    rx="40" ry="26"
                />

            </g>

        `;

    }


    // 작은 별

    function star(x, y, size = 1) {

        return `

            <g transform="translate(${x} ${y}) scale(${size})">

                <path
                    d="M0 -9
                       Q2 -2 9 0
                       Q2 2 0 9
                       Q-2 2 -9 0
                       Q-2 -2 0 -9Z"
                    fill="#FFF1BF"
                />

            </g>

        `;

    }


    // 햇살

    const sunRays = Array.from(

        { length: 8 },

        (_, i) => `

            <rect
                x="132"
                y="4"
                width="13"
                height="22"
                rx="6.5"
                fill="#F3CE82"
                transform="rotate(${i * 45} 138.5 78)"
            />

        `

    ).join('');


    // 해의 움직임

    const sun = `

        <g class="weather-float"
           filter="url(#softShadow)">

            <g class="weather-sun-spin">

                ${sunRays}

            </g>

            <circle
                cx="138.5"
                cy="78"
                r="46"
                fill="url(#sunGradient)"
            />

        </g>

    `;


    // 초승달

    const moon = `

        <g class="weather-float"
           filter="url(#softShadow)">

            <path
                d="M158 15
                   A61 61 0 1 0 203 110
                   A56 56 0 0 1 158 15Z"
                fill="url(#moonGradient)"
            />

        </g>

    `;


    // 별 반짝임

    const stars = [

        [63, 35],

        [239, 26],

        [270, 93],

        [48, 112],

        [220, 156]

    ].map(([x, y], i) => `

        <g class="weather-star"
           style="animation-delay: ${i * .4}s">

            ${star(x, y, i % 2 ? .6 : 1)}

        </g>

    `).join('');


    // 움직이는 작은 구름

    const smallCloud = `

        <g class="weather-drift">

            <g transform="translate(90 72) scale(.65)">

                ${cloud()}

            </g>

        </g>

    `;


    // 추가 구름

    const extraCloud = `

        <g class="weather-drift"
           style="
                animation-duration: 8s;
                animation-delay: -3s;
           ">

            <g transform="translate(8 98) scale(.43)">

                ${cloud()}

            </g>

        </g>

    `;


    // 큰 구름

    function largeCloud(color = 'whiteCloud') {

        return `

            <g class="weather-drift">

                <g transform="translate(10 2) scale(.92)">

                    ${cloud(color)}

                </g>

            </g>

        `;

    }


    // 맑음 및 구름 조금

    if (type === 'clear' || type === 'partly-cloudy') {

        if (isNight) {

            artwork = `

                ${stars}

                ${moon}

                <g class="weather-drift">

                    <g transform="translate(104 89) scale(.6)"
                       opacity=".92">

                        ${cloud()}

                    </g>

                </g>

            `;

        } else {

            artwork = `

                ${sun}

                ${smallCloud}

                ${star(43, 48, .6)}

                ${star(265, 49, .65)}

            `;

        }

        if (type === 'partly-cloudy') {

            artwork += extraCloud;

        }

    }


    // 흐림

    else if (type === 'cloud') {

        artwork = `

            ${largeCloud()}

            ${extraCloud}

        `;

    }


    // 비 애니메이션

    else if (type === 'rain') {

        const raindrops = Array.from(

            { length: 7 },

            (_, i) => `

                <g class="weather-rain"
                   style="
                        animation-delay: ${-i * .23}s;
                        animation-duration: ${1.1 + i % 3 * .17}s;
                   ">

                    <path
                        d="M${85 + i * 23} ${125 + i % 2 * 8}
                           q-12 15 -5 21
                           q10 6 13 -5
                           q1 -5 -8 -16Z"
                        fill="#89B4DC"
                    />

                </g>

            `

        ).join('');

        artwork = `

            ${raindrops}

            ${largeCloud('grayCloud')}

        `;

    }


    // 눈 애니메이션

    else if (type === 'snow') {

        const snowflakes = Array.from(

            { length: 10 },

            (_, i) => `

                <g class="weather-snow"
                   style="
                        animation-delay: ${-i * .31}s;
                        animation-duration: ${2.8 + i % 3 * .4}s;
                   ">

                    <circle
                        cx="${72 + i * 19}"
                        cy="${123 + i % 3 * 8}"
                        r="${3 + i % 3}"
                        fill="#FFFFFF"
                    />

                </g>

            `

        ).join('');

        artwork = `

            ${snowflakes}

            ${largeCloud()}

        `;

    }


    // 안개 애니메이션

    else if (type === 'fog') {

        artwork = `

            ${largeCloud()}

            <g class="weather-fog"
               stroke="#FFFFFF"
               stroke-width="9"
               stroke-linecap="round">

                <path d="M65 137 H245"/>

                <path d="M95 154 H220"/>

                <path d="M120 171 H195"/>

            </g>

        `;

    }


    // 천둥과 번개 애니메이션

    else if (type === 'thunder') {

        artwork = `

            ${largeCloud('grayCloud')}

            <path
                class="weather-lightning"
                d="M155 108
                   L132 143
                   H153
                   L140 178
                   L185 133
                   H164
                   L178 108Z"
                fill="#FFD477"
                filter="url(#softShadow)"
            />

        `;

    }


    // 최종 SVG 이미지

    return `

        <svg
            viewBox="0 0 320 190"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >

            ${defs}

            <ellipse
                cx="160"
                cy="178"
                rx="70"
                ry="5"
                fill="#647F9E"
                opacity=".1"
            />

            ${artwork}

        </svg>

    `;

}


// 23. 지역 검색어 정리

function normalizeCityName(query) {

    const name = query.trim().replace(/\s+/g, '');

    return name.replace(

        /(특별자치시|특별자치도|특별시|광역시|시)$/,

        ''

    );

}


// 24. 대한민국 지역 검색

async function searchCity(query, version) {

    if (version !== searchVersion) return;

    if (!query.trim()) {

        closeSearch();

        return;

    }

    searchController?.abort();

    const controller = new AbortController();

    searchController = controller;

    $('searchResults').hidden = false;

    showSearchNotice('지역을 검색하고 있어요.');

    try {

        const normalizedName = normalizeCityName(query);

        const englishName = koreanCities[normalizedName];

        const searchTerms = [...new Set([

            englishName,

            query.trim(),

            normalizedName

        ].filter(Boolean))];

        const responses = await Promise.allSettled(

            searchTerms.map(async (term) => {

                const url =
                    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(term)}&count=20&language=ko&countryCode=KR&format=json`;

                const data = await requestData(url, {

                    signal: controller.signal

                });

                return data.results || [];

            })

        );

        if (

            version !== searchVersion ||

            controller.signal.aborted

        ) return;

        if (responses.every(

            result => result.status === 'rejected'

        )) {

            throw new Error('지역 검색 API 요청 실패');

        }

        let results = responses.flatMap(result => {

            return result.status === 'fulfilled'

                ? result.value

                : [];

        });


        // 대한민국 지역만 표시

        results = results.filter(city => {

            return (

                city.country_code === 'KR' &&

                Number.isFinite(city.latitude) &&

                Number.isFinite(city.longitude)

            );

        });


        // 중복 제거

        results = [

            ...new Map(

                results.map(city => [city.id, city])

            ).values()

        ];


        // 검색어와 일치하는 지역 우선 표시

        function getCityScore(city) {

            const name = normalizeCityName(city.name || '');

            const exactMatch =

                name === normalizedName ||

                city.name?.toLowerCase() ===
                    englishName?.toLowerCase();

            const populatedPlace =
                city.feature_code?.startsWith('PPL');

            return (

                (exactMatch ? 1000000000 : 0) +

                (populatedPlace ? 100000000 : 0) +

                (city.population || 0)

            );

        }

        results.sort((a, b) => {

            return getCityScore(b) - getCityScore(a);

        });

        results = results.slice(0, 8);

        console.log('대한민국 지역 검색 결과:', results);

        if (results.length === 0) {

            showSearchNotice(
                '검색 결과가 없어요. 지역 이름을 다시 확인해 주세요.'
            );

            return;

        }

        $('searchResults').replaceChildren();

        results.forEach(city => {

            const button = document.createElement('button');

            button.type = 'button';

            button.className = 'search-item';

            const icon = document.createElement('i');

            icon.setAttribute('data-lucide', 'map-pin');

            const textBox = document.createElement('div');

            const name = document.createElement('strong');

            name.textContent = city.name;

            const description = document.createElement('small');

            description.textContent = [

                city.admin1,

                city.admin2,

                '대한민국'

            ].filter(Boolean)

             .filter((value, index, array) => {

                 return array.indexOf(value) === index;

             })

             .join(' · ');

            textBox.append(name, description);

            button.append(icon, textBox);

            button.addEventListener('click', () => {

                selectCity(city);

            });

            $('searchResults').appendChild(button);

        });

        if (window.lucide) {

            lucide.createIcons();

        }

    } catch (error) {

        if (

            error.name === 'AbortError' ||

            version !== searchVersion ||

            controller.signal.aborted

        ) return;

        showSearchNotice('검색 중 오류가 발생했어요.');

        console.error('지역 검색 실패:', error);

    }

}


// 25. 검색 안내 문구

function showSearchNotice(message) {

    const notice = document.createElement('p');

    notice.className = 'search-notice';

    notice.textContent = message;

    $('searchResults').replaceChildren(notice);

}


function closeSearch() {

    clearTimeout(searchTimer);

    searchVersion++;

    searchController?.abort();

    $('searchResults').hidden = true;

}


// 26. 검색한 지역 선택

function selectCity(city) {

    const version = ++requestVersion;

    selectedLocation = {

        lat: city.latitude,

        lng: city.longitude,

        name: city.name,

        isCurrent: false

    };

    $('locationName').textContent = city.name;

    $('searchInput').value = '';

    closeSearch();

    getWeather(

        selectedLocation.lat,

        selectedLocation.lng,

        version

    );

}


// 27. 검색창 입력 이벤트

$('searchInput').addEventListener('input', (event) => {

    clearTimeout(searchTimer);

    searchController?.abort();

    const version = ++searchVersion;

    const query = event.target.value.trim();

    $('searchResults').hidden = true;

    if (query.length < 2) return;

    searchTimer = setTimeout(() => {

        searchCity(query, version);

    }, 400);

});


// 28. 엔터 키 검색

$('searchForm').addEventListener('submit', (event) => {

    event.preventDefault();

    clearTimeout(searchTimer);

    searchController?.abort();

    const version = ++searchVersion;

    const query = $('searchInput').value.trim();

    if (query.length < 2) {

        $('searchResults').hidden = false;

        showSearchNotice('두 글자 이상 입력해 주세요.');

        return;

    }

    searchCity(query, version);

});


// 29. 검색창 외부 클릭

document.addEventListener('click', (event) => {

    if (!event.target.closest('.search-area')) {

        closeSearch();

    }

});


// 30. 현재 위치 버튼

$('locationBtn').addEventListener('click', () => {

    getLocation();

});


// 31. 새로고침 버튼

$('refreshBtn').addEventListener('click', () => {

    if (!selectedLocation || selectedLocation.isCurrent) {

        getLocation();

    } else {

        const version = ++requestVersion;

        getWeather(

            selectedLocation.lat,

            selectedLocation.lng,

            version

        );

    }

});


// 32. 프로그램 실행

addWeatherAnimationStyles();

updateDate();

getLocation();