import { useNavigate, useLocation, Link } from "react-router-dom";
import { Check, Info, ChevronLeft, Edit3 } from "lucide-react";

import BrandLogo from "../components/BrandLogo.jsx";
import "./review.css";

export default function Review() {
  const navigate = useNavigate();
  const location = useLocation();

  const accountData = location.state?.accountData || {};
  const businessData = location.state?.businessData || {};

  const accountFields = [
    ["الاسم", accountData.name],
    ["البريد الإلكتروني", accountData.email],
    ["رقم الهاتف", accountData.phone],
  ];

  const businessFields = [
    ["اسم العلامة", businessData.brandName],
    ["التصنيف", businessData.activityType],
    ["المدينة", `${businessData.governorate || ""} - ${businessData.city || ""}`],
    ["وصف العلامة", businessData.description],
  ];

  const handleEditAccount = () => {
    navigate("/register", {
      state: { accountData },
    });
  };

  const handleEditBusiness = () => {
    navigate("/business-info", {
      state: {
        accountData,
        businessData,
      },
    });
  };

  const handleSubmit = () => {
    navigate("/success", {
      state: {
        accountData,
        businessData,
      },
    });
  };

  return (
    <div className="review-page">

      {/* Header */}

      <header className="register-header">
        <BrandLogo subtitle="بوابة أصحاب العلامات التجارية" />

        <Link to="/login" className="register-login-link">
          لديك حساب بالفعل؟ <strong>تسجيل الدخول</strong>
        </Link>
      </header>

      <main className="review-main">

        {/* Steps */}

        <div className="register-steps">

          <div className="register-step">
            <div className="step-circle">
              <Check size={13} />
            </div>
            <span>بيانات الحساب</span>
          </div>

          <div className="register-step">
            <div className="step-circle">
              <Check size={13} />
            </div>
            <span>بيانات العلامة</span>
          </div>

          <div className="register-step active">
            <div className="step-circle">3</div>
            <span>مراجعة وإرسال</span>
          </div>

        </div>

        {/* Review Card */}

        <section className="review-card">

          <div className="review-heading">
            <h1>مراجعة بيانات التسجيل</h1>
            <p>تأكد من صحة بياناتك قبل إرسال الطلب.</p>
          </div>

          {/* Information */}

          <div className="review-notice">
            <Info size={16} />

            <div>
              <strong>سيتم مراجعة بياناتك من فريق المنصة</strong>
              <p>
                بعد الإرسال، سيتم مراجعة الطلب خلال 1 إلى 3 أيام عمل،
                وسيتم إخطارك عبر البريد الإلكتروني.
              </p>
            </div>
          </div>

          {/* Account Data */}

          <div className="review-section">

            <div className="review-section-title">
              <div>
                <span className="review-number">1</span>
                <strong>بيانات الحساب</strong>
              </div>

              <button
                type="button"
                className="review-edit"
                onClick={handleEditAccount}
              >
                تعديل
              </button>
            </div>

            <div className="review-details">

              {accountFields.map(([label, value]) => (
                <div className="review-row" key={label}>
                  <span>{label}</span>
                  <strong>{value || "غير محدد"}</strong>
                </div>
              ))}

            </div>

          </div>

          {/* Business Data */}

          <div className="review-section">

            <div className="review-section-title">
              <div>
                <span className="review-brand-number">س</span>
                <strong>بيانات العلامة التجارية</strong>
              </div>

              <button
                type="button"
                className="review-edit"
                onClick={handleEditBusiness}
              >
                تعديل
              </button>
            </div>

            <div className="review-details">

              {businessFields.map(([label, value]) => (
                <div className="review-row" key={label}>
                  <span>{label}</span>
                  <strong>{value || "غير محدد"}</strong>
                </div>
              ))}

            </div>

          </div>

          {/* Actions */}

          <div className="review-actions">

            <button
              type="button"
              className="review-submit"
              onClick={handleSubmit}
            >
              إرسال طلب التسجيل
            </button>

            <button
              type="button"
              className="review-back"
              onClick={handleEditBusiness}
            >
              تعديل البيانات
            </button>

          </div>

        </section>

      </main>

    </div>
  );
}