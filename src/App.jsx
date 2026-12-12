import React, { useState } from 'react';
import {
  AccessTimeRounded,
  ArrowForwardRounded,
  ArrowOutwardRounded,
  CheckCircleOutlineRounded,
  CloseRounded,
  ExpandMoreRounded,
  GridViewRounded,
  HandshakeRounded,
  Inventory2Outlined,
  LocationOnRounded,
  MenuRounded,
  QrCode2Rounded,
  ShieldOutlined,
  SmartphoneRounded,
  StorefrontRounded,
  TrendingUpRounded,
} from '@mui/icons-material';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Chip,
  Container,
  Divider,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';

const navItems = [
  ['Dịch vụ', '#services'],
  ['Cách hoạt động', '#how-it-works'],
  ['Mạng lưới', '#locations'],
  ['Đối tác', '#partners'],
];

const benefits = [
  {
    icon: AccessTimeRounded,
    title: 'Sẵn sàng 24/7',
    description: 'Gửi và nhận hàng theo lịch trình của bạn, kể cả ngoài giờ hành chính.',
  },
  {
    icon: QrCode2Rounded,
    title: 'Mở tủ bằng QR / OTP',
    description: 'Thao tác nhanh trên điện thoại, không cần chờ shipper hay nhân viên.',
  },
  {
    icon: ShieldOutlined,
    title: 'An toàn, bảo mật',
    description: 'Mỗi ngăn tủ được khóa riêng, thông báo tức thì sau mỗi giao dịch.',
  },
];

const services = [
  {
    icon: Inventory2Outlined,
    number: '01',
    title: 'Nhận hàng',
    description: 'Nhận bưu kiện bất cứ lúc nào bằng mã QR hoặc OTP cá nhân.',
    color: 'coral',
  },
  {
    icon: ArrowOutwardRounded,
    number: '02',
    title: 'Gửi hàng',
    description: 'Gửi hàng nhanh gọn tại tủ gần bạn, không cần canh giờ lấy hàng.',
    color: 'lime',
  },
  {
    icon: StorefrontRounded,
    number: '03',
    title: 'Thuê tủ cá nhân',
    description: 'Không gian lưu trữ an toàn, linh hoạt theo giờ, ngày hoặc tháng.',
    color: 'blue',
  },
];

const cities = [
  { name: 'Toàn quốc', count: '2.200+', locations: 'điểm đặt tủ trên toàn quốc' },
  { name: 'Hà Nội', count: '850+', locations: 'điểm đặt tủ tại Hà Nội' },
  { name: 'Đà Nẵng', count: '160+', locations: 'điểm đặt tủ tại Đà Nẵng' },
  { name: 'TP. Hồ Chí Minh', count: '920+', locations: 'điểm đặt tủ tại TP. Hồ Chí Minh' },
];

const faqs = [
  {
    question: 'Tôi cần chuẩn bị gì để nhận hàng tại SmartBox?',
    answer:
      'Khi đơn hàng được giao đến tủ, bạn sẽ nhận thông báo kèm mã QR hoặc OTP. Mở ứng dụng, quét mã hoặc nhập OTP trên màn hình tủ để lấy hàng.',
  },
  {
    question: 'Tủ SmartBox có hoạt động ngoài giờ không?',
    answer:
      'Có. Hệ thống SmartBox hoạt động 24/7. Bạn có thể gửi hoặc nhận hàng bất cứ lúc nào thuận tiện, tùy theo giờ mở cửa của địa điểm đặt tủ.',
  },
  {
    question: 'Tôi có thể tìm tủ gần mình ở đâu?',
    answer:
      'Chọn thành phố trong mục Mạng lưới trên trang này hoặc mở ứng dụng Viettel SmartBox để xem vị trí tủ và hướng dẫn đường đi.',
  },
];

function Logo() {
  return (
    <a className="brand" href="#home" aria-label="Viettel SmartBox — Trang chủ">
      <span className="brand-mark">
        <GridViewRounded fontSize="small" />
      </span>
      <span className="brand-copy">
        <strong>viettel</strong>
        <span>SMARTBOX</span>
      </span>
    </a>
  );
}

function LockerIllustration() {
  return (
    <div className="hero-art" aria-label="Minh họa hệ thống tủ SmartBox" role="img">
      <div className="art-glow" />
      <div className="art-label">
        <span className="status-dot" />
        SMARTBOX NETWORK
      </div>
      <div className="locker-scene">
        <div className="locker-top">
          <div className="locker-brand">
            <span className="mini-brand-mark"><GridViewRounded /></span>
            <span>smartbox</span>
          </div>
          <div className="screen">
            <div className="screen-camera" />
            <div className="screen-logo"><GridViewRounded /></div>
            <span>Xin chào!</span>
            <small>Quét mã QR để bắt đầu</small>
            <div className="qr-pattern"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
          </div>
        </div>
        <div className="locker-doors">
          {Array.from({ length: 12 }, (_, index) => (
            <div className={`locker-door door-${index + 1}`} key={index}>
              <span className="door-number">{String(index + 1).padStart(2, '0')}</span>
              <span className="door-slot" />
            </div>
          ))}
        </div>
        <div className="locker-base" />
      </div>
      <div className="floating-note note-top">
        <span className="note-icon"><CheckCircleOutlineRounded /></span>
        <span><strong>Giao hàng thành công</strong><small>Ngăn tủ #08 · vừa xong</small></span>
      </div>
      <div className="floating-note note-bottom">
        <span className="note-icon note-icon-green"><AccessTimeRounded /></span>
        <span><strong>Mở cửa 24/7</strong><small>Lấy hàng bất cứ lúc nào</small></span>
      </div>
      <div className="art-spark spark-one">✳</div>
      <div className="art-spark spark-two">✳</div>
    </div>
  );
}

function App() {
  const [activeCity, setActiveCity] = useState(cities[0]);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <Container maxWidth="lg">
          <div className="header-inner">
            <Logo />
            <nav className="desktop-nav" aria-label="Điều hướng chính">
              {navItems.map(([label, href]) => (
                <a href={href} key={href}>{label}</a>
              ))}
            </nav>
            <div className="header-actions">
              <Button className="header-cta" variant="contained" href="#contact" endIcon={<ArrowForwardRounded />}>
                Liên hệ hợp tác
              </Button>
              <IconButton
                className="mobile-menu-button"
                aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'}
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {menuOpen ? <CloseRounded /> : <MenuRounded />}
              </IconButton>
            </div>
          </div>
          {menuOpen && (
            <nav className="mobile-nav" aria-label="Điều hướng di động">
              {navItems.map(([label, href]) => (
                <a href={href} key={href} onClick={closeMenu}>{label}</a>
              ))}
              <Button variant="contained" href="#contact" onClick={closeMenu}>Liên hệ hợp tác</Button>
            </nav>
          )}
        </Container>
      </header>

      <main>
        <section className="hero-section" id="home">
          <Container maxWidth="lg">
            <div className="hero-grid">
              <div className="hero-copy">
                <Chip
                  className="hero-kicker"
                  icon={<span className="kicker-dot" />}
                  label="GIẢI PHÁP GIAO NHẬN THẾ HỆ MỚI"
                  variant="outlined"
                />
                <Typography component="h1" variant="h1">
                  Nhận hàng theo <span>cách của bạn.</span>
                </Typography>
                <Typography className="hero-description">
                  Tự do gửi và nhận bưu kiện 24/7 tại hệ thống tủ thông minh Viettel SmartBox — tiện lợi ngay gần nhà bạn.
                </Typography>
                <Stack className="hero-buttons" direction="row" spacing={1.5}>
                  <Button variant="contained" size="large" href="#how-it-works" endIcon={<ArrowForwardRounded />}>
                    Khám phá SmartBox
                  </Button>
                  <Button className="text-button" size="large" href="#locations" startIcon={<LocationOnRounded />}>
                    Tìm tủ gần bạn
                  </Button>
                </Stack>
                <div className="hero-proof">
                  <div className="avatar-stack" aria-hidden="true">
                    <span>H</span><span>M</span><span>A</span><span>+</span>
                  </div>
                  <div>
                    <div className="proof-stars">★★★★★</div>
                    <p>Được tin dùng bởi <strong>hàng nghìn</strong> khách hàng</p>
                  </div>
                </div>
              </div>
              <LockerIllustration />
            </div>
            <div className="partner-strip" id="partners">
              <span className="partner-intro">Đồng hành cùng những đơn vị hàng đầu</span>
              <div className="partner-logos" aria-label="Đối tác vận chuyển">
                <span className="partner-viettel"><i />VIETTEL<span>POST</span></span>
                <span className="partner-word">J&amp;T <b>EXPRESS</b></span>
                <span className="partner-shopee">Shopee<span>Express</span></span>
                <span className="partner-be">be<span> delivery</span></span>
                <span className="partner-grab">Grab<span>Express</span></span>
              </div>
            </div>
          </Container>
        </section>

        <section className="benefit-section section-pad">
          <Container maxWidth="lg">
            <div className="section-heading centered">
              <span className="eyebrow">MỌI ĐIỀU ĐỀU DỄ DÀNG</span>
              <Typography variant="h2">Một chiếc tủ. Thật nhiều tiện ích.</Typography>
              <p>Những điều nhỏ tạo nên trải nghiệm giao nhận nhẹ nhàng hơn mỗi ngày.</p>
            </div>
            <div className="benefit-grid">
              {benefits.map(({ icon: Icon, title, description }, index) => (
                <article className="benefit-card" key={title}>
                  <div className={`benefit-icon benefit-icon-${index}`}><Icon /></div>
                  <Typography component="h3" variant="h6">{title}</Typography>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="services-section section-pad" id="services">
          <Container maxWidth="lg">
            <div className="services-heading">
              <div className="section-heading">
                <span className="eyebrow">MỘT ĐIỂM CHẠM, NHIỀU GIẢI PHÁP</span>
                <Typography variant="h2">SmartBox giúp bạn<br />làm được nhiều hơn.</Typography>
              </div>
              <p>Từ nhận bưu kiện đến cất giữ đồ dùng — mọi thứ đều gọn gàng trong một trải nghiệm liền mạch.</p>
            </div>
            <div className="service-grid">
              {services.map(({ icon: Icon, number, title, description, color }) => (
                <article className={`service-card service-${color}`} key={number}>
                  <div className="service-topline"><span>{number} / DỊCH VỤ</span><ArrowOutwardRounded /></div>
                  <div className="service-icon"><Icon /></div>
                  <Typography component="h3" variant="h5">{title}</Typography>
                  <p>{description}</p>
                  <a href="#how-it-works" aria-label={`Tìm hiểu ${title}`}>Tìm hiểu thêm <ArrowForwardRounded /></a>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="how-section section-pad" id="how-it-works">
          <Container maxWidth="lg">
            <div className="how-panel">
              <div className="how-intro">
                <span className="eyebrow">NHANH CHÓNG, KHÔNG CHỜ ĐỢI</span>
                <Typography variant="h2">Nhận hàng chỉ<br />trong 3 bước.</Typography>
                <p>Chủ động thời gian của bạn, SmartBox lo phần còn lại.</p>
                <Button variant="contained" href="#locations" endIcon={<ArrowForwardRounded />}>Tìm tủ gần nhất</Button>
                <div className="how-decoration"><QrCode2Rounded /></div>
              </div>
              <div className="steps-list">
                {[
                  ['01', SmartphoneRounded, 'Nhận thông báo', 'Đơn hàng đã đến tủ? Mã nhận hàng được gửi ngay đến điện thoại của bạn.'],
                  ['02', QrCode2Rounded, 'Quét mã QR hoặc nhập OTP', 'Đến tủ SmartBox thuận tiện nhất và xác thực đơn hàng nhanh chóng.'],
                  ['03', CheckCircleOutlineRounded, 'Mở ngăn, lấy hàng', 'Ngăn tủ mở tự động. Lấy hàng xong là bạn có thể tiếp tục ngày của mình.'],
                ].map(([number, Icon, title, description]) => (
                  <div className="step-row" key={number}>
                    <div className="step-marker"><span>{number}</span><Icon /></div>
                    <div><Typography component="h3" variant="h6">{title}</Typography><p>{description}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        <section className="numbers-section">
          <Container maxWidth="lg">
            <div className="numbers-heading">
              <span className="eyebrow">PHỦ SÓNG RỘNG KHẮP</span>
              <Typography variant="h2">Kết nối mọi hành trình.</Typography>
              <p>Mạng lưới đang lớn lên mỗi ngày, để một chiếc tủ luôn ở gần bạn hơn.</p>
            </div>
            <div className="numbers-grid">
              <div><strong>2.200<span>+</span></strong><p>điểm đặt tủ</p></div>
              <div><strong>330.000<span>+</span></strong><p>khách hàng tin dùng</p></div>
              <div><strong>24<span>/7</span></strong><p>luôn sẵn sàng</p></div>
              <div><strong>98<span>%</span></strong><p>đơn hàng nhận trong 24h</p></div>
            </div>
          </Container>
        </section>

        <section className="locations-section section-pad" id="locations">
          <Container maxWidth="lg">
            <div className="locations-header">
              <div className="section-heading">
                <span className="eyebrow">LUÔN Ở GẦN BẠN</span>
                <Typography variant="h2">Tìm SmartBox<br />trên hành trình của bạn.</Typography>
              </div>
              <p>Chọn khu vực để khám phá mạng lưới tủ SmartBox.<br />Một điểm nhận hàng tiện lợi có thể ở ngay góc phố.</p>
            </div>
            <div className="city-tabs" role="tablist" aria-label="Chọn thành phố">
              {cities.map((city) => (
                <button
                  className={activeCity.name === city.name ? 'city-tab active' : 'city-tab'}
                  key={city.name}
                  onClick={() => setActiveCity(city)}
                  role="tab"
                  aria-selected={activeCity.name === city.name}
                >
                  {city.name}
                </button>
              ))}
            </div>
            <div className="map-card">
              <div className="map-art" role="img" aria-label={`Bản đồ minh họa ${activeCity.name}`}>
                <div className="map-water water-one" />
                <div className="map-water water-two" />
                <div className="map-road road-one" />
                <div className="map-road road-two" />
                <div className="map-road road-three" />
                <div className="map-river" />
                {[
                  ['pin-a', 'Hồ Tây'], ['pin-b', 'SmartBox'], ['pin-c', 'Trung tâm'],
                  ['pin-d', 'SmartBox'], ['pin-e', 'Bưu cục'], ['pin-f', 'SmartBox'],
                ].map(([className, label], index) => (
                  <span className={`map-pin ${className}`} key={className} title={label}>
                    <LocationOnRounded />
                    {index === 1 && <span className="pin-tooltip">{activeCity.name === 'Toàn quốc' ? 'SmartBox gần bạn' : `SmartBox ${activeCity.name}`}</span>}
                  </span>
                ))}
                <div className="map-compass">N<span>↑</span></div>
              </div>
              <div className="map-info">
                <span className="map-info-icon"><LocationOnRounded /></span>
                <span className="eyebrow">MẠNG LƯỚI SMARTBOX</span>
                <strong>{activeCity.count}</strong>
                <p>{activeCity.locations}</p>
                <Divider />
                <Button variant="outlined" href="#contact" endIcon={<ArrowForwardRounded />}>
                  Xem vị trí tủ
                </Button>
                <small>* Số liệu mang tính minh họa cho giao diện.</small>
              </div>
            </div>
          </Container>
        </section>

        <section className="partner-cta" id="contact">
          <Container maxWidth="lg">
            <div className="cta-panel">
              <div className="cta-orb orb-one" />
              <div className="cta-orb orb-two" />
              <div className="cta-content">
                <span className="eyebrow">CÙNG KIẾN TẠO TIỆN ÍCH</span>
                <Typography variant="h2">Đưa SmartBox<br />đến gần hơn với mọi người.</Typography>
                <p>Hợp tác cùng Viettel SmartBox để mở rộng mạng lưới giao nhận thông minh tại Việt Nam.</p>
                <Button variant="contained" href="mailto:smartbox@viettelpost.com.vn" endIcon={<ArrowForwardRounded />}>
                  Trở thành đối tác
                </Button>
              </div>
              <div className="cta-visual">
                <div className="cta-circle"><HandshakeRounded /></div>
                <div className="cta-caption"><TrendingUpRounded /><span><b>Cùng phát triển</b><small>Mạng lưới giao nhận thông minh</small></span></div>
              </div>
            </div>
          </Container>
        </section>

        <section className="faq-section section-pad">
          <Container maxWidth="md">
            <div className="faq-heading">
              <span className="eyebrow">BẠN CÓ THỂ QUAN TÂM</span>
              <Typography variant="h2">Câu hỏi thường gặp</Typography>
            </div>
            {faqs.map(({ question, answer }) => (
              <Accordion key={question} className="faq-item">
                <AccordionSummary expandIcon={<ExpandMoreRounded />}>
                  <Typography component="h3">{question}</Typography>
                </AccordionSummary>
                <AccordionDetails><Typography>{answer}</Typography></AccordionDetails>
              </Accordion>
            ))}
          </Container>
        </section>
      </main>

      <footer className="site-footer">
        <Container maxWidth="lg">
          <div className="footer-main">
            <div className="footer-about">
              <Logo />
              <p>Giao nhận thông minh.<br />Cuộc sống nhẹ nhàng hơn.</p>
            </div>
            <div className="footer-links">
              <div><strong>Khám phá</strong><a href="#services">Dịch vụ</a><a href="#how-it-works">Cách hoạt động</a><a href="#locations">Mạng lưới</a></div>
              <div><strong>Kết nối</strong><a href="#partners">Đối tác</a><a href="#contact">Hợp tác cùng SmartBox</a><a href="mailto:smartbox@viettelpost.com.vn">Liên hệ</a></div>
              <div className="app-download"><strong>Tải ứng dụng</strong><a href="https://apps.apple.com/us/app/viettelsmartbox/id6753664887" target="_blank" rel="noreferrer">App Store <ArrowOutwardRounded /></a><a href="https://play.google.com/store/apps/details?id=com.viettelpost.smartbox" target="_blank" rel="noreferrer">Google Play <ArrowOutwardRounded /></a></div>
            </div>
          </div>
          <Divider />
          <div className="footer-bottom">
            <span>© 2025 Viettel SmartBox. All rights reserved.</span>
            <span>Vận hành và phát triển bởi <b>Viettel Post</b></span>
          </div>
        </Container>
      </footer>
    </>
  );
}

export default App;
