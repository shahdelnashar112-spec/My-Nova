import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  Upload,
  Mail,
  Phone,
  MapPin,
  Link2,
  Check,
} from "lucide-react";

import BrandLogo from "../components/BrandLogo.jsx";
import "./businessInfo.css";

export default function BusinessInfo() {
  const navigate = useNavigate();
  const location = useLocation();

  const accountData = location.state?.accountData || {};

  const [formData, setFormData] = useState({
    brandName: "",
    activityType: "",
    description: "",
    logo: null,
    contactEmail: "",
    contactPhone: "",
    governorate: "",
    city: "",
    address: "",
    instagram: "",
    facebook: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleLogoChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setFormData((prev) => ({
        ...prev,
        logo: file,
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!formData.brandName.trim()) {
      newErrors.brandName = "يرجى إدخال اسم العلامة التجارية";
    }

    if (!formData.activityType) {
      newErrors.activityType = "يرجى اختيار نوع النشاط";
    }

    if (!formData.description.trim()) {
      newErrors.description = "يرجى كتابة وصف العلامة التجارية";
    }

    if (!formData.contactEmail.trim()) {
      newErrors.contactEmail = "يرجى إدخال البريد الإلكتروني";
    }

    if (!formData.contactPhone.trim()) {
      newErrors.contactPhone = "يرجى إدخال رقم الهاتف";
    }

    if (!formData.governorate) {
      newErrors.governorate = "يرجى اختيار المحافظة";
    }

    if (!formData.city.trim()) {
      newErrors.city = "يرجى إدخال المدينة";
    }

    if (!formData.address.trim()) {
      newErrors.address = "يرجى إدخال عنوان العلامة التجارية";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    navigate("/review", {
      state: {
        accountData,
        businessData: formData,
      },
    });
  };

  return (
    <div className="business-page">

      {/* Header */}

      <header className="register-header">

        <BrandLogo subtitle="بوابة أصحاب العلامات التجارية" />

        <Link to="/login" className="register-login-link">
          لديك حساب بالفعل؟ <strong>تسجيل الدخول</strong>
        </Link>

      </header>

      <main className="business-main">

        {/* Steps */}

        <div className="register-steps">

  <div className="register-step completed">
    <div className="step-circle">
      <Check size={13} />
    </div>
    <span>بيانات الحساب</span>
  </div>

  <div className="register-step active">
    <div className="step-circle">2</div>
    <span>بيانات العلامة</span>
  </div>

  <div className="register-step">
    <div className="step-circle">3</div>
    <span>مراجعة وإرسال</span>
  </div>

</div>

        <section className="business-card">

          <div className="business-heading">
            <h1>بيانات العلامة التجارية</h1>
            <p>
              عرفنا بعلامتك التجارية لنتمكن من مراجعة طلبك وعرض متجرك بشكل مميز على المنصة.
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            {/* Brand Identity */}

            <div className="business-section">

              <div className="business-section-title">
                <span className="business-number">1</span>
                <strong>هوية العلامة</strong>
              </div>

              <div className="business-grid">

                <div className="business-field">
                  <label>اسم العلامة التجارية <span>*</span></label>

                  <input
                    name="brandName"
                    value={formData.brandName}
                    onChange={handleChange}
                    placeholder="مثال: علامة تجارية"
                  />

                  {errors.brandName && (
                    <small className="business-error">
                      {errors.brandName}
                    </small>
                  )}
                </div>

                <div className="business-field">
                  <label>نوع النشاط / التصنيف <span>*</span></label>

                  <select
                    name="activityType"
                    value={formData.activityType}
                    onChange={handleChange}
                  >
                    <option value="">اختر التصنيف</option>
                    <option value="ملابس وأزياء">ملابس وأزياء</option>
                    <option value="مستحضرات تجميل">مستحضرات تجميل</option>
                    <option value="أطعمة ومشروبات">أطعمة ومشروبات</option>
                    <option value="إكسسوارات">إكسسوارات</option>
                    <option value="منتجات منزلية">منتجات منزلية</option>
                    <option value="منتجات يدوية">منتجات يدوية</option>
                    <option value="أخرى">أخرى</option>
                  </select>

                  {errors.activityType && (
                    <small className="business-error">
                      {errors.activityType}
                    </small>
                  )}
                </div>

              </div>

              <div className="business-field">
                <label>وصف مختصر للعلامة <span>*</span></label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="اكتب نبذة عن علامتك، منتجاتها وما يميزها..."
                  maxLength={300}
                />

                <small className="business-counter">
                  {formData.description.length}/300
                </small>

                {errors.description && (
                  <small className="business-error">
                    {errors.description}
                  </small>
                )}
              </div>

              <div className="business-field">
                <label>شعار العلامة التجارية (اختياري)</label>

                <label className="business-upload">
                  <input
                    type="file"
                    accept="image/png,image/jpeg"
                    onChange={handleLogoChange}
                    hidden
                  />

                  <span className="upload-icon">
                    <Upload size={18} />
                  </span>

                  <span className="upload-text">
                    <strong>
                      {formData.logo
                        ? formData.logo.name
                        : "ارفع شعار علامتك"}
                    </strong>
                    <small>PNG أو JPG بحجم مناسب</small>
                      <small className="optional-label">(حتى 2 ميجابايت)</small>
                  </span>
                </label>
              </div>

            </div>

            {/* Contact Details */}

            <div className="business-section">

              <div className="business-section-title">
                <span className="business-number">2</span>
                <strong>بيانات التواصل</strong>
              </div>

              <div className="business-grid">

                <div className="business-field">
                  <label>البريد الإلكتروني الخاص بالعلامة <span>*</span></label>

                  <div className="business-input-icon">
                    <input
                      type="email"
                      name="contactEmail"
                      value={formData.contactEmail}
                      onChange={handleChange}
                      placeholder="hello@brand.com"
                      dir="ltr"
                    />
                    <Mail size={16} />
                  </div>

                  {errors.contactEmail && (
                    <small className="business-error">
                      {errors.contactEmail}
                    </small>
                  )}
                </div>

                <div className="business-field">
                  <label>رقم الهاتف الخاص بالعلامة <span>*</span></label>

                  <div className="business-input-icon">
                    <input
                      type="tel"
                      name="contactPhone"
                      value={formData.contactPhone}
                      onChange={handleChange}
                      placeholder="01012345678"
                      dir="ltr"
                    />
                    <Phone size={16} />
                  </div>

                  {errors.contactPhone && (
                    <small className="business-error">
                      {errors.contactPhone}
                    </small>
                  )}
                </div>

              </div>

            </div>

            {/* Location */}

            <div className="business-section">

              <div className="business-section-title">
                <span className="business-number">3</span>
                <strong>الموقع</strong>
              </div>

              <div className="business-grid">

                <div className="business-field">
                  <label>المحافظة <span>*</span></label>

                  <select
                    name="governorate"
                    value={formData.governorate}
                    onChange={handleChange}
                  >
                    <option value="">اختر المحافظة</option>
                    <option value="القاهرة">القاهرة</option>
                    <option value="الجيزة">الجيزة</option>
                    <option value="الإسكندرية">الإسكندرية</option>
                    <option value="الدقهلية">الدقهلية</option>
                    <option value="الشرقية">الشرقية</option>
                    <option value="الغربية">الغربية</option>
                    <option value="المنوفية">المنوفية</option>
                    <option value="البحيرة">البحيرة</option>
                    <option value="القليوبية">القليوبية</option>
                    <option value="أخرى">أخرى</option>
                  </select>

                  {errors.governorate && (
                    <small className="business-error">
                      {errors.governorate}
                    </small>
                  )}
                </div>

                <div className="business-field">
                  <label>المدينة / المنطقة <span>*</span></label>

                  <input
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="مثال: المنصورة"
                  />

                  {errors.city && (
                    <small className="business-error">
                      {errors.city}
                    </small>
                  )}
                </div>

              </div>

              <div className="business-field">
                <label>عنوان العلامة التجارية <span>*</span></label>

                <div className="business-input-icon">
                  <input
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="الشارع، رقم المبنى، المنطقة"
                  />
                  <MapPin size={16} />
                </div>

                {errors.address && (
                  <small className="business-error">
                    {errors.address}
                  </small>
                )}
              </div>

            </div>

            {/* Social Media */}

            <div className="business-section">

              <div className="business-section-title">
                <span className="business-number">4</span>
                <strong>حسابات التواصل الاجتماعي</strong>
              </div>

              <div className="business-grid">

                <div className="business-field">
                  <label>
                    رابط Instagram <Link2 size={13} />
 <small className="optional-label">(اختياري)</small>
                  </label>

                  <input
                    name="instagram"
                    value={formData.instagram}
                    onChange={handleChange}
                    placeholder="https://instagram.com/yourbrand"
                    dir="ltr"
                  />
                </div>

                <div className="business-field">
  <label>
    رابط Facebook <Link2 size={13} />
      <small className="optional-label">(اختياري)</small>
  </label>

  <input
    name="facebook"
    value={formData.facebook}
    onChange={handleChange}
    placeholder="https://facebook.com/yourbrand"
    dir="ltr"
  />
</div>

              </div>

            </div>

            {/* Buttons */}

            <div className="business-actions">

              <button type="submit" className="business-continue">
                متابعة
                <ChevronLeft size={17} />
              </button>

              <button
                type="button"
                className="business-back"
                onClick={() =>
                  navigate("/register", {
                    state: { accountData },
                  })
                }
              >
                <ChevronRight size={16} />
                رجوع
              </button>

            </div>

          </form>

        </section>

      </main>

    </div>
  );
}