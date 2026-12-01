import { useLocation, Link } from "react-router-dom";
import { Check, Clock3 } from "lucide-react";

import BrandLogo from "../components/BrandLogo.jsx";
import "./success.css";

export default function Success() {
  const location = useLocation();

  const accountData = location.state?.accountData || {};
  const businessData = location.state?.businessData || {};

  const applicationNumber = "BR-2026-04217";

  const today = new Intl.DateTimeFormat("ar-EG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  return (
    <div className="success-page">

      {/* Header */}

      <header className="success-header">
        <BrandLogo subtitle="بوابة أصحاب العلامات التجارية" />
      </header>

      {/* Main */}

      <main className="success-main">

        <section className="success-card">

          {/* Success Icon */}

          <div className="success-icon">
            <div className="success-icon-inner">
              <Check size={32} strokeWidth={2.5} />
            </div>
          </div>

          {/* Heading */}

          <div className="success-heading">
            <h1>تم إرسال طلب التسجيل</h1>

            <p>
              تم إرسال طلبك بنجاح. سيقوم فريق المنصة بمراجعة بياناتك
              والتواصل معك بعد اعتماد الحساب.
            </p>
          </div>

          {/* Application Information */}

          <div className="success-info">

            <div className="success-info-item">
              <span>رقم طلب التسجيل</span>
              <strong>{applicationNumber}</strong>
            </div>

            <div className="success-info-item">
              <span>حالة الطلب</span>
              <strong className="success-status">
                <span className="status-dot"></span>
                قيد المراجعة
              </strong>
            </div>

          </div>

          {/* Progress */}

          <div className="success-progress">

            <div className="success-progress-item completed">
              <div className="progress-circle">
                <Check size={13} />
              </div>

              <div className="progress-text">
                <strong>تم إرسال الطلب</strong>
                <span>{today}</span>
              </div>
            </div>

            <div className="success-progress-item active">
              <div className="progress-circle">2</div>

              <div className="progress-text">
                <strong>مراجعة البيانات من فريق المنصة</strong>
              </div>
            </div>

            <div className="success-progress-item">
              <div className="progress-circle">3</div>

              <div className="progress-text">
                <strong>اعتماد الحساب وإتاحة تسجيل الدخول</strong>
              </div>
            </div>

          </div>

          {/* Button */}

          <Link to="/login" className="success-button">
            العودة إلى تسجيل الدخول
          </Link>

        </section>

      </main>

    </div>
  );
}