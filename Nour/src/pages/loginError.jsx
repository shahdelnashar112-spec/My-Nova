import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Send,
  Package,
  Layers,
  Trophy,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";

import BrandLogo from "../components/BrandLogo.jsx";
import "./login.css";
import "./loginError.css";

export default function LoginError() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [hasError, setHasError] = useState(true);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // إخفاء رسالة الخطأ عند بدء الكتابة
  const handleTyping = () => {
    setHasError(false);
  };

  // التحقق من بيانات تسجيل الدخول
  const handleSubmit = (e) => {
    e.preventDefault();

    const enteredEmail = email.trim().toLowerCase();

    const validEmail =
      enteredEmail === "pending@localbrands.eg" ||
      enteredEmail === "warehouse@localbrands.eg";

    if (validEmail && password === "Demo@2026") {
      // البيانات صحيحة: الانتقال مباشرة للخطوة التالية
      navigate("/pending");
    } else {
      // البيانات غير صحيحة
      setHasError(true);

      // تفريغ الخانات تلقائيًا
      setEmail("");
      setPassword("");
      setShowPassword(false);
    }
  };

  return (
    <div className="login-page login-error-page">

      {/* الجزء الكحلي - الشمال */}
      <section className="login-left">

        <div className="login-left-top">
          <span>نظام إدارة المخزن</span>
          <ShieldCheck size={16} />
        </div>

        <div className="login-marketing">
          <h2>
            كل طلب يصل <span>كاملاً</span> إلى عميله
            <br />
            من أكثر من علامة تجارية.
          </h2>

          <p>
            استلام المنتجات، تغليفها والتحقق منها، تجميع الطلبات وتسليمها للمندوب
            <br />
            من مكان واحد.
          </p>
        </div>

        <div className="login-features">

          <div className="login-feature">
            <Send size={19} />
            <span>شحن</span>
          </div>

          <div className="login-feature">
            <Package size={19} />
            <span>تغليف</span>
          </div>

          <div className="login-feature">
            <Layers size={19} />
            <span>تجميع</span>
          </div>

          <div className="login-feature">
            <Trophy size={19} />
            <span>استلام</span>
          </div>

        </div>

      </section>

      {/* تسجيل الدخول - اليمين */}
      <section className="login-right">

        <header className="login-header">
          <BrandLogo subtitle="إدارة المخزن" />
        </header>

        <div className="login-content">

          <div className={`login-card ${hasError ? "login-error-card" : ""}`}>

            <span className="login-badge">
              بوابة موظفي المخزن
            </span>

            <h1>تسجيل الدخول</h1>

            <p className="login-description">
              سجّل الدخول إلى حسابك للوصول إلى لوحة تحكم المخزن
            </p>

            {/* رسالة الخطأ */}
            {hasError && (
              <div className="login-error-alert">

                <AlertCircle size={17} />

                <div>
                  <strong>
                    البريد الإلكتروني أو كلمة المرور غير صحيحة
                  </strong>

                  <p>
                    تحقق من البيانات وحاول مرة أخرى. تأكد أيضًا من كتابة
                    كلمة المرور بشكل صحيح.
                  </p>
                </div>

              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>

              {/* البريد الإلكتروني */}
              <div className="login-field">

                <label>البريد الإلكتروني</label>

                <div className={`login-input ${hasError ? "login-input--error" : ""}`}>

                  <Mail size={17} />

                  <input
                    type="email"
                    name="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      handleTyping();
                    }}
                  />

                </div>

                {hasError && (
                  <span className="login-field-error">
                    <AlertCircle size={12} />
                    تحقق من البريد الإلكتروني
                  </span>
                )}

              </div>

              {/* كلمة المرور */}
              <div className="login-field">

                <label>كلمة المرور</label>

                <div className={`login-input ${hasError ? "login-input--error" : ""}`}>

                  <Lock size={17} />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="أدخل كلمة المرور"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      handleTyping();
                    }}
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff size={17} />
                    ) : (
                      <Eye size={17} />
                    )}
                  </button>

                </div>

                {hasError && (
                  <span className="login-field-error">
                    <AlertCircle size={12} />
                    تحقق من كلمة المرور
                  </span>
                )}

              </div>

              <div className="login-options">

                <label className="remember-option">
                  <input type="checkbox" />
                  <span>تذكرني</span>
                </label>

                <button
                  type="button"
                  className="forgot-password"
                >
                  نسيت كلمة المرور؟
                </button>

              </div>

              <button
                type="submit"
                className="login-submit"
              >
                تسجيل الدخول
              </button>

            </form>

            <div className="login-register-link">
              ليس لديك حساب؟
              <Link to="/register">أنشئ حساب الآن</Link>
            </div>

            <div className="demo-accounts">

              <strong>حسابات تجريبية للمعاينة:</strong>

              <p>warehouse@localbrands.eg - لوحة المخزن</p>
              <p>pending@localbrands.eg – حساب تحت المراجعة</p>
              <p>كلمة المرور: Demo@2026</p>

            </div>

          </div>

        </div>

        <footer className="login-footer">

          <a href="#" className="login-help">
            المساعدة والدعم
          </a>

          <span className="login-copyright">
            © 2026 سوق العلامات المحلية
          </span>

        </footer>

      </section>

    </div>
  );
}