import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  Phone,
  Check,
  ChevronLeft,
} from "lucide-react";

import BrandLogo from "../components/BrandLogo.jsx";
import "./register.css";

export default function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [acceptedTerms, setAcceptedTerms] = useState(false);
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

  const passwordChecks = {
    length: formData.password.length >= 8,
    number: /\d/.test(formData.password),
    letters:
      /[A-Z]/.test(formData.password) &&
      /[a-z]/.test(formData.password),
  };

  const passwordStrength = Object.values(passwordChecks).filter(Boolean).length;

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "يرجى إدخال الاسم بالكامل";
    }

    if (!formData.email.trim()) {
      newErrors.email = "يرجى إدخال البريد الإلكتروني";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "يرجى إدخال رقم الهاتف";
    }

    if (!passwordChecks.length || !passwordChecks.number || !passwordChecks.letters) {
      newErrors.password = "كلمة المرور لا تحقق شروط الأمان";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "كلمتا المرور غير متطابقتين";
    }

    if (!acceptedTerms) {
      newErrors.terms = "يجب الموافقة على الشروط والأحكام";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    navigate("/business-info", {
      state: { accountData: formData },
    });
  };

  return (
    <div className="register-page">

      {/* Header */}
   <header className="register-header">

  <BrandLogo subtitle="بوابة أصحاب العلامات التجارية" />

  <Link to="/login" className="register-login-link">
    لديك حساب بالفعل؟ <strong>تسجيل الدخول</strong>
  </Link>

</header>

      <main className="register-main">

        {/* Steps */}
        <div className="register-steps">

          <div className="register-step active">
            <div className="step-circle">1</div>
            <span>بيانات الحساب</span>
          </div>

          <div className="register-step">
            <div className="step-circle">2</div>
            <span>بيانات العلامة</span>
          </div>

          <div className="register-step">
            <div className="step-circle">3</div>
            <span>مراجعة وإرسال</span>
          </div>

        </div>

        {/* Registration Card */}
        <section className="register-card">

          <div className="register-card-heading">

            <span className="register-badge">
              مالك علامة تجارية
            </span>

            <h1>إنشاء حساب</h1>

            <p>
              أنشئ حسابك لتبدأ في عرض منتجات علامتك التجارية وإدارة طلباتك من مكان واحد.
            </p>

          </div>

          <form onSubmit={handleSubmit}>

            {/* Name */}
            <div className="register-field full-field">

              <label>
                الاسم بالكامل <span>*</span>
              </label>

              <div className="register-input">
                <input
                  type="text"
                  name="name"
                  placeholder="مثال: أحمد محمود عبد الله"
                  value={formData.name}
                  onChange={handleChange}
                />

                <User size={17} />
              </div>

              {errors.name && (
                <small className="register-error">{errors.name}</small>
              )}

            </div>

            {/* Email and Phone */}
            <div className="register-grid">

              <div className="register-field">

                <label>
                  البريد الإلكتروني <span>*</span>
                </label>

                <div className="register-input">
                  <input
                    type="email"
                    name="email"
                    placeholder="name@brand.com"
                    value={formData.email}
                    onChange={handleChange}
                    dir="ltr"
                  />

                  <Mail size={17} />
                </div>

                <small className="register-hint">
                  سنرسل إليك إشعارات الحساب على هذا البريد
                </small>

                {errors.email && (
                  <small className="register-error">{errors.email}</small>
                )}

              </div>

              <div className="register-field">

                <label>
                  رقم الهاتف <span>*</span>
                </label>

                <div className="register-input phone-input">

                  <span className="country-code">+20</span>

                  <input
                    type="tel"
                    name="phone"
                    placeholder="01012345678"
                    value={formData.phone}
                    onChange={handleChange}
                    dir="ltr"
                  />

                  <Phone size={17} />

                </div>

                <small className="register-hint">
                  رقم هاتف محمول مكون من 11 رقمًا
                </small>

                {errors.phone && (
                  <small className="register-error">{errors.phone}</small>
                )}

              </div>

            </div>

            {/* Passwords */}
            <div className="register-grid password-grid">

              <div className="register-field">

                <label>
                  كلمة المرور <span>*</span>
                </label>

                <div className="register-input">

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="أنشئ كلمة مرور قوية"
                    value={formData.password}
                    onChange={handleChange}
                  />

                  <Lock size={17} />

                  <button
                    type="button"
                    className="register-eye"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>

                </div>

                <div className="password-strength">
                  {[1, 2, 3].map((item) => (
                    <span
                      key={item}
                      className={passwordStrength >= item ? "filled" : ""}
                    />
                  ))}
                </div>

                <div className="password-rules">

                  <div className={passwordChecks.length ? "rule-valid" : ""}>
                    <span className="rule-dot">
                      {passwordChecks.length && <Check size={10} />}
                    </span>
                    8 أحرف على الأقل
                  </div>

                  <div className={passwordChecks.number ? "rule-valid" : ""}>
                    <span className="rule-dot">
                      {passwordChecks.number && <Check size={10} />}
                    </span>
                    رقم واحد على الأقل
                  </div>

                  <div className={passwordChecks.letters ? "rule-valid" : ""}>
                    <span className="rule-dot">
                      {passwordChecks.letters && <Check size={10} />}
                    </span>
                    حرف كبير وحرف صغير (A-z)
                  </div>

                </div>

                {errors.password && (
                  <small className="register-error">{errors.password}</small>
                )}

              </div>

              <div className="register-field">

                <label>
                  تأكيد كلمة المرور <span>*</span>
                </label>

                <div className="register-input">

                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="أعد كتابة كلمة المرور"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                  />

                  <Lock size={17} />

                  <button
                    type="button"
                    className="register-eye"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={17} />
                    ) : (
                      <Eye size={17} />
                    )}
                  </button>

                </div>

                {errors.confirmPassword && (
                  <small className="register-error">
                    {errors.confirmPassword}
                  </small>
                )}

              </div>

            </div>

            {/* Terms */}
            <div className="register-terms">

              <label className="terms-checkbox">

                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                />

                <span className="custom-checkbox">
                  {acceptedTerms && <Check size={13} />}
                </span>

                <span>
                  أوافق على
                  <a href="#terms"> الشروط والأحكام </a>
                  و
                  <a href="#privacy"> سياسة الخصوصية </a>
                  الخاصة بالمنصة
                </span>

              </label>

              {errors.terms && (
                <small className="register-error">{errors.terms}</small>
              )}

            </div>

            {/* Submit */}
            <button type="submit" className="register-submit">
              متابعة إنشاء الحساب
              <ChevronLeft size={17} />
            </button>

          </form>

          <div className="register-bottom">
            لديك حساب بالفعل؟
            <Link to="/login">تسجيل الدخول</Link>
          </div>

        </section>

      </main>

    </div>
  );
}